// Bundles src/scripts/analytics.ts into /guess/analytics.js so the plain-JS game pages (public/guess) share the same
// cookie-free PostHog setup. The key is inlined at build time and no script loads if it is absent.
import { build } from 'vite';
import { resolve } from 'node:path';

export async function GET() {
  const res: any = await build({
    configFile: false, logLevel: 'silent',
    define: {
      'import.meta.env.PUBLIC_POSTHOG_KEY': JSON.stringify(import.meta.env.PUBLIC_POSTHOG_KEY ?? ''),
      'import.meta.env.PUBLIC_POSTHOG_HOST': JSON.stringify(import.meta.env.PUBLIC_POSTHOG_HOST ?? ''),
    },
    build: {
      write: false, minify: true, target: 'es2020',
      lib: { entry: resolve(process.cwd(), 'src/scripts/analytics.ts'), formats: ['es'], fileName: 'analytics' },
      rollupOptions: { output: { codeSplitting: false } },
    },
  });
  const outs = (Array.isArray(res) ? res : [res]).flatMap((r) => r.output).filter((o: any) => o.type === 'chunk');
  return new Response(outs.map((o: any) => o.code).join('\n'), { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } });
}
