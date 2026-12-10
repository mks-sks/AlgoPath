import { auth } from '@/auth';
import { ApiError } from './http';
export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id)
    throw new ApiError(
      401,
      'UNAUTHENTICATED',
      'Sign in to save your progress across devices and submit code.',
    );
  return session.user;
}
export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== 'ADMIN')
    throw new ApiError(403, 'FORBIDDEN', 'This action requires an administrator account.');
  return user;
}
