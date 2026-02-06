const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      { email: "admin@asitatech.com", name: "Admin" },
      { email: "user@asitatech.com", name: "User" },
    ],
  });

  console.log("🌱 Prisma seed completed");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
