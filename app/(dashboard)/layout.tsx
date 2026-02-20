import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session?.user?.email) {
        redirect('/login');
    }

    const headersList = await headers();
    const pathname = headersList.get('x-url') || '/';
    const segment = pathname === '/' ? 'dashboard' : pathname.split('/')[1];

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: {
            role: {
                include: {
                    permissionGroup: {
                        include: {
                            permissions: true
                        }
                    }
                }
            }
        },
    });

    if (!user) {
        redirect('/login');
    }

    // Role-based Access Control
    // Allow profile and logout always
    const isPublicDashboardPath = segment === 'profil' || segment === 'logout' || segment === 'api';

    if (!isPublicDashboardPath && user.role?.name !== 'Admin') {
        const permissions = user.role?.permissionGroup?.permissions || [];
        const hasAccess = permissions.some(p => p.page === segment);

        if (!hasAccess) {
            // If they are on the root dashboard but don't have dashboard permission
            // Or if they are on a specific page they don't have access to
            if (pathname !== '/') {
                redirect('/');
            } else if (permissions.length > 0) {
                // If they don't even have dashboard access, find the first page they HAVE access to
                const firstAllowedPage = permissions[0].page;
                if (firstAllowedPage && firstAllowedPage !== 'dashboard') {
                    redirect(`/${firstAllowedPage}`);
                }
            }
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
            <Sidebar user={user as any} />
            <Header user={user as any} />
            <main className="pl-64 pt-16 min-h-screen">
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
