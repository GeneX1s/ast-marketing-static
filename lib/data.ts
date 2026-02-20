import { prisma } from '@/lib/prisma';
import { unstable_noStore as noStore } from 'next/cache';

export async function fetchPengajuan() {
    noStore();
    try {
        const data = await prisma.pengajuan.findMany({
            include: {
                business: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
        return data;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch pengajuan data.');
    }
}

export async function fetchStaff() {
    noStore();
    try {
        const data = await prisma.user.findMany({
            where: {
                role: {
                    name: {
                        in: ['Staff Sales', 'Supervisor', 'Admin'],
                    },
                },
            },
            select: {
                id: true,
                name: true,
                email: true,
            },
        });
        return data;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch staff data.');
    }
}
