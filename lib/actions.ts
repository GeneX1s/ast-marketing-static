'use server';

import { signIn, signOut } from '@/auth';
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

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Create user error:", error);
        return { success: false, error: "Failed to create user" };
    }
}

export async function updateUser(id: number, data: { name: string; email: string; role: string }) {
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

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Update user error:", error);
        return { success: false, error: "Failed to update user" };
    }
}

export async function toggleUserStatus(id: number, currentStatus: boolean) {
    try {
        await prisma.user.update({
            where: { id },
            data: {
                status: !currentStatus
            }
        });

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Toggle user status error:", error);
        return { success: false, error: "Failed to toggle user status" };
    }
}

export async function deleteUser(id: number) {
    try {
        await prisma.user.delete({
            where: { id }
        });

        revalidatePath('/pengaturan-sistem');
        return { success: true };
    } catch (error) {
        console.error("Delete user error:", error);
        return { success: false, error: "Failed to delete user" };
    }
}
