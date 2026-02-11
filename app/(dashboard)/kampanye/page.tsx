import { prisma } from "@/lib/prisma";
import KampanyeClient from "./KampanyeClient";

export default async function KampanyePage() {
    const campaigns = await prisma.kampanye.findMany({
        orderBy: { schedule: 'desc' }
    });

    const users = await prisma.user.findMany({
        where: { status: true },
        select: { id: true, name: true }
    });

    return (
        <KampanyeClient
            initialCampaigns={campaigns as any}
            users={users}
        />
    );
}
