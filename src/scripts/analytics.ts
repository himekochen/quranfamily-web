// PostHog: loaded only when PUBLIC_POSTHOG_KEY is set at build time.
// Cookie-free and minimal: no autocapture, no session replay, no person profiles, no storage.
const key = import.meta.env.PUBLIC_POSTHOG_KEY as string | undefined;
const host = (import.meta.env.PUBLIC_POSTHOG_HOST as string | undefined) || 'https://eu.i.posthog.com';

if (key) {
  import('posthog-js').then(({ default: posthog }) => {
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
    });
    const send = (name: string, props: Record<string, unknown> = {}) =>
      posthog.capture(name, { lang: document.documentElement.lang, path: location.pathname, ...props });

    // Delegated clicks: language_switch, report_click, print_click
    document.addEventListener('click', (e) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (el) send(el.dataset.track!, el.dataset.to ? { to: el.dataset.to } : {});
    });
    // Calculator: dispatched by the calculator script on a successful calculation
    document.addEventListener('qf:calculator_used', (e) => {
      const d = (e as CustomEvent).detail || {};
      send('calculator_used', { khatmahs: d.khatmahs, days: d.days });
    });
  });
}
