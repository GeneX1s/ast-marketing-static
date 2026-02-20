const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function test() {
    try {
        const data = await prisma.pengajuan.findMany({
            include: {
                business: true,
            }
        });
        console.log('Success:', data.length, 'records found');
    } catch (e) {
        console.error('Error:', e.message);
    } finally {
        await prisma.$disconnect();
    }
}

test();
