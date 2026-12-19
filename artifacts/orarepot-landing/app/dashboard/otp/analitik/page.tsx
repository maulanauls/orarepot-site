import { redirect } from 'next/navigation';

export default function Page() {
  redirect('/dashboard/analytics?bisnis=otp');
}
