/** Guest menu app. Separate Next.js project, later a subdomain. */
export const ORDER_APP_URL = (
  process.env.NEXT_PUBLIC_ORDER_URL ?? 'http://127.0.0.1:5176'
).replace(/\/$/, '');
