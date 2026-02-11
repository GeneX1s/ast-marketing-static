import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcrypt';

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                const email = credentials?.email as string;
                const password = credentials?.password as string;

                if (email && password) {
                    const user = await prisma.user.findUnique({
                        where: { email },
                        include: { role: true }
                    });

                    if (!user) return null;

                    // Prevent deactivated users from logging in
                    if (!user.status) {
                        console.log('User is deactivated');
                        return null;
                    }

                    const passwordsMatch = await bcrypt.compare(password, user.password);
                    if (passwordsMatch) return {
                        id: user.id.toString(),
                        name: user.name,
                        email: user.email,
                        role: user.role?.name,
                        level: user.role?.level
                    } as any;
                }

                console.log('Invalid credentials');
                return null;
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role;
                token.level = (user as any).level;
                token.id = (user as any).id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role;
                (session.user as any).level = token.level;
                (session.user as any).id = token.id;
            }
            return session;
        }
    }
});
