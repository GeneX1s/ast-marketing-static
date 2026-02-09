import { prisma } from "@/lib/prisma";
import SettingsClient from "./SettingsClient";

export default async function PengaturanSistemPage() {
    const users = await prisma.user.findMany({
        include: { role: true },
        orderBy: { id: 'desc' }
    });

    const roles = await prisma.role.findMany({
        orderBy: { level: 'desc' }
    });

    const activities = await prisma.activity.findMany({
        orderBy: { createdAt: 'desc' },
        take: 50 // Limit to 50 for now
    });

    // Map activities to LogEntry format
    const logs = activities.map(act => ({
        id: act.id,
        timestamp: act.createdAt.toLocaleString('id-ID'),
        user: act.user || "System",
        role: "-", // Role isn't stored in Activity model
        module: act.module || "General",
        action: act.action || "Action",
        object: act.description || "-",
        ip: act.ip_address || "0.0.0.0",
        result: (act.result === "SUCCESS" || act.result === "Sukses") ? "Sukses" : "Gagal"
    }));

    return (
        <SettingsClient
            initialUsers={users as any}
            roles={roles as any}
            initialLogs={logs as any}
        />
    );
}
