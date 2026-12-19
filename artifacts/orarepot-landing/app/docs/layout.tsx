import type { Metadata } from 'next';
import { MetronicAppLayout } from '@/components/layouts/metronic-app-layout';

export const metadata: Metadata = {
  title: {
    default: 'DOCS',
    template: '%s | ORAREPOT DOCS',
  },
  description: 'OTP WhatsApp API — api.orarepot.com',
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <MetronicAppLayout>{children}</MetronicAppLayout>;
}
