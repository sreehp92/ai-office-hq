export const REPO_URL = 'https://github.com/sreehp92/ai-office-hq';

/** Backend server URL exposed via Cloudflare Tunnel. */
export const SERVER_URL =
  (import.meta.env.VITE_AGENT_FLOOR_URL as string | undefined)?.trim().replace(/\/$/, '') ||
  'https://office.corepulse.in';

/** Built for GitHub Pages: no server exists, so run the demo straight away. */
export const DEMO_ONLY = import.meta.env.MODE === 'pages';
