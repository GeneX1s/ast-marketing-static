import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.create({
    data: { email: "test@example.com", name: "Alice" },
  });
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());

//   run with
//   node prisma/seed.js
