import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session?.user?.email) {
        return null;
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { role: true },
    });

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
            {/* pass user data */}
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
