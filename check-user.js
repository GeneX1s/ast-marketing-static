const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.findUnique({
        where: { email: 'admin@asitatech.com' },
    });
    console.log('User found:', user ? 'Yes' : 'No');
    if (user) {
        console.log('User details:', { ...user, password: '[REDACTED]' });
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
