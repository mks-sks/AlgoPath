import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { AdminPage } from '@/components/admin';
export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect('/auth/signin');
  if (session.user.role !== 'ADMIN') redirect('/home');
  return <AdminPage />;
}
