import { prisma } from "@/lib/prisma";
import SettingsClient from "./SettingsClient";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function PengaturanSistemPage() {
    const session = await auth();

    if (!session?.user?.email) {
        redirect('/login');
    }

    const currentUser = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { role: true }
    });

    if (!currentUser || currentUser.role?.name !== 'Admin') {
        redirect('/');
    }

    const users = await prisma.user.findMany({
        include: { role: true },
        orderBy: { createdAt: 'desc' }
    });

    const roles = await prisma.role.findMany({
        include: {
            permissionGroup: {
                include: {
                    permissions: true
                }
            }
        },
        orderBy: { level: 'desc' }
    });

    const allPermissions = await prisma.permission.findMany({
        orderBy: { name: 'asc' }
    });

    const logs = await prisma.activity.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100
    });

    return (
        <SettingsClient
            initialUsers={users as any}
            roles={roles as any}
            allPermissions={allPermissions}
            initialLogs={logs as any}
            currentUser={{
                id: currentUser.id,
                name: currentUser.name,
                email: currentUser.email,
                role: currentUser.role?.name,
                level: currentUser.role?.level || 0
            }}
        />
    );
}
