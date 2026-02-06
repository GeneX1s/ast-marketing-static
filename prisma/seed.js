const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  /**
   * ROLES
   */
  const roles = [
    { name: "Admin", level: 100 },
    { name: "Supervisor", level: 50 },
    { name: "Staff Sales", level: 10 },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }

  /**
   * PASSWORDS
   */
  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  /**
   * USERS
   */
  await prisma.user.upsert({
    where: { email: "admin@asitatech.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@asitatech.com",
      password: adminPassword,
    },
  });

  await prisma.user.upsert({
    where: { email: "user@asitatech.com" },
    update: {},
    create: {
      name: "Staff User",
      email: "user@asitatech.com",
      password: userPassword,
    },
  });

  // await prisma.user.createMany({
  //   data: [
  //     { email: "admin@asitatech.com", name: "Admin" },
  //     { email: "user@asitatech.com", name: "User" },
  //   ],
  // });

  // await prisma.role.createMany({
  //   data: [
  //     { name: "admin" },
  //     { name: "Supervisor" },
  //     { name: "Staff Sales" },
  //   ],
  // });
  console.log("🌱 Prisma seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
