import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function logActivity({
    module,
    action,
    description,
    result = "SUCCESS",
}: {
    module: string;
    action: string;
    description: string;
    result?: "SUCCESS" | "FAILED";
}) {
    try {
        const session = await auth();
        const userEmail = session?.user?.email || "System";

        await prisma.activity.create({
            data: {
                user: userEmail,
                module,
                action,
                description,
                result,
                ip_address: "127.0.0.1", // In a real app, you'd extract this from headers
            }
        });
    } catch (error) {
        console.error("Failed to log activity:", error);
    }
}
