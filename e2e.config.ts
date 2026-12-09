import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

// The page under test is one static file (also served by GitHub Pages from /docs), so no server is needed.
export default {
  targets: [{ engine: web(), app: { url: new URL('./docs/index.html', import.meta.url).href } }],
} satisfies E2EConfig;
