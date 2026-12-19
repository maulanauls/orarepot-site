import { Archivo } from 'next/font/google';

/** Display face for the home hero title. */
export const displayArchivo = Archivo({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-archivo',
  display: 'swap',
});
