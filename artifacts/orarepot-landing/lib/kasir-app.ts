/** Kasir landing and backoffice. Separate Next.js project, later kasir.orarepot.com. */
export const KASIR_APP_URL = (
  process.env.NEXT_PUBLIC_KASIR_URL ?? 'http://127.0.0.1:5177'
).replace(/\/$/, '');
