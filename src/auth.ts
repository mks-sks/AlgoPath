import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';
import { z } from 'zod';
import { db } from '@/lib/server/db';
import { rateLimit, requestKey } from '@/lib/server/rate-limit';
const credentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .max(254)
    .transform((value) => value.toLowerCase().trim()),
  password: z.string().min(1).max(200),
});
export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: 'jwt', maxAge: 60 * 60 * 24 * 14 },
  pages: { signIn: '/auth/signin' },
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials, request) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;
        try {
          await rateLimit(`login:${requestKey(request)}:${parsed.data.email}`, 10, 15 * 60000);
        } catch {
          return null;
        }
        const user = await db.user.findUnique({ where: { email: parsed.data.email } });
        // Run a bcrypt check even for unknown addresses to reduce timing disclosure.
        const valid = await compare(
          parsed.data.password,
          user?.passwordHash ?? '$2b$12$SvYpHt7lQa3ts2EKQX3zlu.Hgg4MpeRGPQVJEq0rGajde5p.BdXiC',
        );
        if (!user || !valid) return null;
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          sessionVersion: user.sessionVersion,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.sessionVersion = user.sessionVersion;
      }
      if (token.id) {
        const current = await db.user.findUnique({
          where: { id: token.id as string },
          select: { sessionVersion: true, role: true, name: true },
        });
        if (!current || current.sessionVersion !== token.sessionVersion) return null;
        token.role = current.role;
        token.name = current.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
});
declare module 'next-auth' {
  interface User {
    role?: string;
    sessionVersion?: number;
  }
  interface Session {
    user: {
      id: string;
      role: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}
