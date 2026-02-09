import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import ProfileClient from "./ProfileClient";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const session = await auth();

    if (!session?.user?.email) {
        redirect("/login");
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { role: true },
    });

    if (!user) {
        redirect("/login");
    }

    return <ProfileClient user={user} />;
}
