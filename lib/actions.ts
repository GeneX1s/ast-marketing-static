'use server';

import { auth, signIn, signOut } from '@/auth';
import { logActivity } from './logger';
import { AuthError } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcrypt';

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.';
                default:
                    return 'Something went wrong.';
            }
        }
        console.error("Sign in error:", error);
        throw error;
    }
}

export async function logout() {
    await signOut({ redirectTo: '/login' });
}

export async function createUser(data: { name: string; email: string; role: string }) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const hashedPassword = await bcrypt.hash('password123', 10);

        const role = await prisma.role.findFirst({
            where: { name: data.role }
        });

        await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role: role ? { connect: { id: role.id } } : undefined,
                status: true, // Default to active
            }
        });

        await logActivity({
            module: "Manajemen User",
            action: "CREATE",
            description: `Created new user: ${data.email} with role ${data.role}`,
        });

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Create user error:", error);

        await logActivity({
            module: "Manajemen User",
            action: "CREATE",
            description: `Failed to create user: ${data.email}`,
            result: "FAILED"
        });

        return { success: false, error: "Failed to create user" };
    }
}

export async function updateUser(id: number, data: { name: string; email: string; role: string }) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const role = await prisma.role.findFirst({
            where: { name: data.role }
        });

        await prisma.user.update({
            where: { id },
            data: {
                name: data.name,
                email: data.email,
                role: role ? { connect: { id: role.id } } : { disconnect: true },
            }
        });

        await logActivity({
            module: "Manajemen User",
            action: "UPDATE",
            description: `Updated user ID: ${id} (${data.email})`,
        });

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Update user error:", error);

        await logActivity({
            module: "Manajemen User",
            action: "UPDATE",
            description: `Failed to update user ID: ${id}`,
            result: "FAILED"
        });

        return { success: false, error: "Failed to update user" };
    }
}

export async function toggleUserStatus(id: number, currentStatus: boolean) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        await prisma.user.update({
            where: { id },
            data: {
                status: !currentStatus
            }
        });

        await logActivity({
            module: "Manajemen User",
            action: "UPDATE",
            description: `${!currentStatus ? 'Activated' : 'Deactivated'} user ID: ${id}`,
        });

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Toggle user status error:", error);

        await logActivity({
            module: "Manajemen User",
            action: "UPDATE",
            description: `Failed to toggle status for user ID: ${id}`,
            result: "FAILED"
        });

        return { success: false, error: "Failed to toggle user status" };
    }
}

export async function deleteUser(id: number) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const user = await prisma.user.findUnique({ where: { id } });

        await prisma.user.delete({
            where: { id }
        });

        await logActivity({
            module: "Manajemen User",
            action: "DELETE",
            description: `Deleted user: ${user?.email || id}`,
        });

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Delete user error:", error);

        await logActivity({
            module: "Manajemen User",
            action: "DELETE",
            description: `Failed to delete user ID: ${id}`,
            result: "FAILED"
        });

        return { success: false, error: "Failed to delete user" };
    }
}

export async function createKampanye(data: {
    name: string;
    channel: string;
    type: string;
    pic_id: number;
    schedule: Date;
    content_url: string;
    notes?: string;
}) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const kampanye = await prisma.kampanye.create({
            data: {
                ...data,
                status: "Terjadwal"
            }
        });

        await logActivity({
            module: "Kampanye",
            action: "CREATE",
            description: `Created new campaign: ${data.name}`,
        });

        revalidatePath('/kampanye');
        return { success: true, data: kampanye };
    } catch (error) {
        console.error("Create kampanye error:", error);

        await logActivity({
            module: "Kampanye",
            action: "CREATE",
            description: `Failed to create campaign: ${data.name}`,
            result: "FAILED"
        });

        return { success: false, error: "Failed to create kampanye" };
    }
}

export async function updateKampanye(id: number, data: {
    name: string;
    channel: string;
    type: string;
    pic_id: number;
    schedule: Date;
    content_url: string;
    notes?: string;
    status?: string;
}) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        await prisma.kampanye.update({
            where: { id },
            data
        });

        await logActivity({
            module: "Kampanye",
            action: "UPDATE",
            description: `Updated campaign ID: ${id} (${data.name})`,
        });

        revalidatePath('/kampanye');
        return { success: true };
    } catch (error) {
        console.error("Update kampanye error:", error);

        await logActivity({
            module: "Kampanye",
            action: "UPDATE",
            description: `Failed to update campaign ID: ${id}`,
            result: "FAILED"
        });

        return { success: false, error: "Failed to update kampanye" };
    }
}

export async function deleteKampanye(id: number) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const kampanye = await prisma.kampanye.findUnique({ where: { id } });

        await prisma.kampanye.delete({
            where: { id }
        });

        await logActivity({
            module: "Kampanye",
            action: "DELETE",
            description: `Deleted campaign: ${kampanye?.name || id}`,
        });

        revalidatePath('/kampanye');
        return { success: true };
    } catch (error) {
        console.error("Delete kampanye error:", error);

        await logActivity({
            module: "Kampanye",
            action: "DELETE",
            description: `Failed to delete campaign ID: ${id}`,
            result: "FAILED"
        });

        return { success: false, error: "Failed to delete kampanye" };
    }
}

export async function updatePermissionGroup(groupId: number, permissionIds: number[]) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        await prisma.permissionGroup.update({
            where: { id: groupId },
            data: {
                permissions: {
                    set: permissionIds.map(id => ({ id }))
                }
            }
        });

        await logActivity({
            module: "Pengaturan Sistem",
            action: "UPDATE",
            description: `Updated permissions for group ID: ${groupId}`,
        });

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Update permission group error:", error);
        return { success: false, error: "Failed to update permissions" };
    }
}

/**
 * ======================
 * FORM PENGAJUAN
 * ======================
 */
export async function createPengajuan(data: {
    nik: string;
    name: string;
    phone_number: string;
    email: string;
    address: string;
    business_id?: number;
    pic_id?: number;
}) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const pengajuan = await prisma.pengajuan.create({
            data: {
                ...data,
                status: "Pending"
            }
        });

        await logActivity({
            module: "Form Pengajuan",
            action: "CREATE",
            description: `Created new application (Pengajuan) for: ${data.name}`,
        });

        revalidatePath('/form-pengajuan');
        return { success: true, data: pengajuan };
    } catch (error) {
        console.error("Create pengajuan error:", error);
        return { success: false, error: "Failed to create application" };
    }
}

export async function updatePengajuanStatus(id: number, status: string) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        await prisma.pengajuan.update({
            where: { id },
            data: { status }
        });

        await logActivity({
            module: "Form Pengajuan",
            action: "UPDATE",
            description: `Updated status for Pengajuan ID: ${id} to ${status}`,
        });

        revalidatePath('/form-pengajuan');
        return { success: true };
    } catch (error) {
        console.error("Update pengajuan error:", error);
        return { success: false, error: "Failed to update application" };
    }
}

export async function assignPengajuanStaff(id: number, staffId: number) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const staff = await prisma.user.findUnique({ where: { id: staffId } });

        await prisma.pengajuan.update({
            where: { id },
            data: { pic_id: staffId }
        });

        await logActivity({
            module: "Form Pengajuan",
            action: "UPDATE",
            description: `Assigned Pengajuan ID: ${id} to staff: ${staff?.name || staffId}`,
        });

        revalidatePath('/form-pengajuan');
        return { success: true };
    } catch (error) {
        console.error("Assign pengajuan staff error:", error);
        return { success: false, error: "Failed to assign staff" };
    }
}

export async function deletePengajuan(id: number) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const pengajuan = await prisma.pengajuan.findUnique({ where: { id } });

        await prisma.pengajuan.delete({
            where: { id }
        });

        await logActivity({
            module: "Form Pengajuan",
            action: "DELETE",
            description: `Deleted Pengajuan for: ${pengajuan?.name || id}`,
        });

        revalidatePath('/form-pengajuan');
        return { success: true };
    } catch (error) {
        console.error("Delete pengajuan error:", error);
        return { success: false, error: "Failed to delete application" };
    }
}

/**
 * ======================
 * LAPORAN SALES
 * ======================
 */
export async function createSale(data: {
    business_id: number;
    amount: number;
    description: string;
}) {
    const session = await auth();
    if (!session) return { success: false, error: "Unauthorized" };

    try {
        const sale = await prisma.sale.create({
            data
        });

        await logActivity({
            module: "Laporan Sales",
            action: "CREATE",
            description: `Created new sale record for Business ID: ${data.business_id} - Rp ${data.amount}`,
        });

        revalidatePath('/laporan-sales');
        return { success: true, data: sale };
    } catch (error) {
        console.error("Create sale error:", error);
        return { success: false, error: "Failed to create sale record" };
    }
}
