import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnDashboard = nextUrl.pathname !== '/login' && nextUrl.pathname !== '/verify';

            console.log('Middleware check:', {
                pathname: nextUrl.pathname,
                isLoggedIn,
                isOnDashboard,
            });

            // Protect all routes except auth routes
            if (isOnDashboard) {
                if (isLoggedIn) return true;
                return false; // Redirect to login
            } else if (isLoggedIn) {
                // Redirect to dashboard if already logged in and visiting login page
                console.log('Redirecting to dashboard');
                return Response.redirect(new URL('/', nextUrl));
            }
            return true;
        },
    },
    providers: [], // Configured in auth.ts
} satisfies NextAuthConfig;
