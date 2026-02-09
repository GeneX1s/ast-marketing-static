const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  /**
   * ======================
   * PERMISSION GROUPS
   * ======================
   */
  const permissionGroups = [
    { name: "Admin Group" },
    { name: "Sales Group" },
  ];

  for (const group of permissionGroups) {
    await prisma.permissionGroup.upsert({
      where: { name: group.name },
      update: {},
      create: group,
    });
  }

  const adminGroup = await prisma.permissionGroup.findUnique({
    where: { name: "Admin Group" },
  });

  const salesGroup = await prisma.permissionGroup.findUnique({
    where: { name: "Sales Group" },
  });

  /**
   * ======================
   * PERMISSIONS
   * ======================
   */
  const permissions = [
    { name: "View Dashboard", page: "dashboard", action: "read" },
    { name: "Manage Users", page: "users", action: "manage" },
    { name: "Create Kampanye", page: "kampanye", action: "create" },
    { name: "View Prospek", page: "prospek", action: "read" },
  ];

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { name: permission.name },
      update: {},
      create: permission,
    });
  }

  /**
   * ======================
   * ROLES
   * ======================
   */
  const roles = [
    {
      name: "Admin",
      level: 100,
      permission_group_id: adminGroup?.id,
    },
    {
      name: "Supervisor",
      level: 50,
      permission_group_id: salesGroup?.id,
    },
    {
      name: "Staff Sales",
      level: 10,
      permission_group_id: salesGroup?.id,
    },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }

  /**
   * ======================
   * USERS
   * ======================
   */
  const adminPassword = await bcrypt.hash("admin123", 10);
  const staffPassword = await bcrypt.hash("staff123", 10);

  const adminRole = await prisma.role.findFirst({ where: { name: 'Admin' } });
  const staffRole = await prisma.role.findFirst({ where: { name: 'Staff Sales' } });

  await prisma.user.upsert({
    where: { email: "admin@asitatech.com" },
    update: {
      role_id: adminRole?.id,
    },
    create: {
      name: "Budi Santoso",
      email: "admin@asitatech.com",
      password: adminPassword,
      phone_number: "081234567890",
      address: "Jakarta Pusat",
      role_id: adminRole?.id,
      status: true,
      has2FA: false,
      createdAt: new Date("2023-01-15"), // Match user request "Bergabung Sejak 15 Jan 2023"
    },
  });

  await prisma.user.upsert({
    where: { email: "staff@asitatech.com" },
    update: {
      role_id: staffRole?.id,
    },
    create: {
      name: "Staff Sales",
      email: "staff@asitatech.com",
      password: staffPassword,
      role_id: staffRole?.id,
      status: true,
      has2FA: false,
    },
  });

  /**
   * ======================
   * BUSINESS
   * ======================
   */
  const business = await prisma.business.create({
    data: {
      name: "Asita Tech",
      address: "Jakarta",
      phone_number: "08123456789",
      email: "contact@asitatech.com",
      status: "active",
    },
  });

  /**
   * ======================
   * KAMPANYE
   * ======================
   */
  await prisma.kampanye.create({
    data: {
      name: "Campaign Q1",
      channel: "Instagram",
      type: "Marketing",
      schedule: new Date(),
      status: "active",
      notes: "Initial campaign",
    },
  });

  /**
   * ======================
   * PROSPEK
   * ======================
   */
  const prospek = await prisma.prospek.create({
    data: {
      name: "John Doe",
      phone_number: "08129876543",
      business_name: "Doe Store",
      address: "Bandung",
      status: "new",
      schedule: new Date(),
      notes: "First contact",
    },
  });

  /**
   * ======================
   * PROSPEK TIMELINE
   * ======================
   */
  await prisma.prospekTimeline.create({
    data: {
      prospek_id: prospek.id,
      message: "Called customer, interested",
      schedule: new Date(),
    },
  });

  /**
   * ======================
   * ACTIVITY LOG
   * ======================
   */
  await prisma.activity.create({
    data: {
      user: "admin@asitatech.com",
      module: "Seeder",
      action: "CREATE",
      description: "Initial database seed",
      ip_address: "127.0.0.1",
      result: "SUCCESS",
    },
  });

  /**
   * ======================
   * REFERRAL
   * ======================
   */
  await prisma.referral.create({
    data: {
      recruiter_name: "Partner A",
      referral_code: "REF123",
      commission_value: "10%",
      commission_type: "percentage",
      participant: 20,
      active_participant: 10,
      total_commission: "2000000",
      status: "active",
    },
  });

  /**
   * ======================
   * PENGAJUAN
   * ======================
   */
  await prisma.pengajuan.create({
    data: {
      name: "Jane Doe",
      phone_number: "08987654321",
      email: "jane@example.com",
      address: "Surabaya",
      status: "pending",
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

  console.log("✅🌱 Seed completed successfully");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
