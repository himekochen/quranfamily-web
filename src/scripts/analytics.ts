// PostHog: loaded only when PUBLIC_POSTHOG_KEY is set at build time.
// Cookie-free and minimal: no autocapture, no session replay, no person profiles, no storage.
const key = import.meta.env.PUBLIC_POSTHOG_KEY as string | undefined;
const host = (import.meta.env.PUBLIC_POSTHOG_HOST as string | undefined) || 'https://us.i.posthog.com';

const CAMPAIGN_PARAMS = ['gclid','gad_source','gbraid','wbraid','fbclid','msclkid','ttclid','twclid','li_fat_id','mc_cid','igshid','dclid','epik','rdt_cid','irclid','_kx','$campaign','$gclid','$fbclid'];

if (key) {
  import('posthog-js').then(({ default: posthog }) => {
    // Source channel: only two allow-listed source fields are kept, anything else in the query string is ignored.
    const SOURCES = ['tiktok', 'instagram', 'whatsapp', 'youtube', 'x', 'direct_share'];
    const q = new URLSearchParams(location.search);
    const src = (q.get('utm_source') || '').toLowerCase();
    const content = (q.get('utm_content') || '').toLowerCase();
    const attrib: Record<string, string> = {};
    if (src) attrib.utm_source = SOURCES.includes(src) ? src : 'other';
    if (content) attrib.utm_content = /^t(0[1-9]|10)$/.test(content) ? content : 'other';
    posthog.init(key, {
      api_host: host,
      persistence: 'memory',          // nothing written to cookies / localStorage / sessionStorage
      disable_persistence: true,
      person_profiles: 'never',       // no person profiles
      autocapture: false,
      disable_session_recording: true,
      capture_pageview: false,        // only the custom events below are sent
      capture_pageleave: false,
      capture_heatmaps: false,
      capture_dead_clicks: false,
      capture_exceptions: false,
      disable_surveys: true,
      disable_web_experiments: true,
      advanced_disable_flags: true,
      save_referrer: false,
      save_campaign_params: false,
      // Privacy: the SDK adds URL/referrer/campaign fields on its own. Drop all of them, then re-add only our two allow-listed values.
      before_send: (ev) => {
        if (!ev) return ev;
        const p = (ev.properties || (ev.properties = {})) as Record<string, unknown>;
        for (const k of Object.keys(p)) {
          if (k.startsWith('$session_entry_') || k.startsWith('$initial_') || k.startsWith('utm_') || CAMPAIGN_PARAMS.includes(k)
            || k === '$referrer' || k === '$referring_domain' || k === '$set' || k === '$set_once' || k === '$unset') delete p[k];
        }
        p.$current_url = location.origin + location.pathname;
        Object.assign(p, attrib);
        return ev;
      },
    });
    const send = (name: string, props: Record<string, unknown> = {}) =>
      posthog.capture(name, { lang: document.documentElement.lang, path: location.pathname, ...props });

    send('$pageview', attrib);

    // Delegated clicks: language_switch, report_click, print_click, share_click
    document.addEventListener('click', (e) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (el) send(el.dataset.track!, { ...(el.dataset.to ? { to: el.dataset.to } : {}), ...(el.dataset.game ? { game: el.dataset.game } : {}) });
    });
    // Calculator: dispatched by the calculator script on a successful calculation
    document.addEventListener('qf:game_complete', (e) => send('game_complete', { game: (e as CustomEvent).detail?.game }));
    document.addEventListener('qf:calculator_used', () => send('calculator_used'));
  });
}
