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
  /**
   * ======================
   * PERMISSIONS
   * ======================
   */
  const moduleList = [
    "Dashboard", "Kampanye", "Laporan Sales", "Referral",
    "Form Pengajuan", "Pengaturan", "Manajemen User", "Activity Log"
  ];

  for (const moduleName of moduleList) {
    await prisma.permission.upsert({
      where: { name: moduleName },
      update: {},
      create: {
        name: moduleName,
        page: moduleName.toLowerCase().replace(/\s+/g, '-'),
        action: "access"
      },
    });
  }

  const allPermissions = await prisma.permission.findMany();

  /**
   * ======================
   * PERMISSION GROUPS
   * ======================
   */
  const allPermIds = allPermissions.map(p => ({ id: p.id }));
  const salesPermIds = allPermissions
    .filter(p => ["Dashboard", "Laporan Sales", "Form Pengajuan"].includes(p.name))
    .map(p => ({ id: p.id }));

  await prisma.permissionGroup.upsert({
    where: { name: "Admin Group" },
    update: { permissions: { set: allPermIds } },
    create: { name: "Admin Group", permissions: { connect: allPermIds } },
  });

  await prisma.permissionGroup.upsert({
    where: { name: "Supervisor Group" },
    update: { permissions: { set: allPermIds } },
    create: { name: "Supervisor Group", permissions: { connect: allPermIds } },
  });

  await prisma.permissionGroup.upsert({
    where: { name: "Sales Group" },
    update: { permissions: { set: salesPermIds } },
    create: { name: "Sales Group", permissions: { connect: salesPermIds } },
  });

  const adminGroup = await prisma.permissionGroup.findUnique({ where: { name: "Admin Group" } });
  const supervisorGroup = await prisma.permissionGroup.findUnique({ where: { name: "Supervisor Group" } });
  const salesGroup = await prisma.permissionGroup.findUnique({ where: { name: "Sales Group" } });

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
      permission_group_id: supervisorGroup?.id,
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
      update: {
        level: role.level,
        permission_group_id: role.permission_group_id
      },
      create: role,
    });
  }

  /**
   * ======================
   * USERS
   * ======================
   */
  const adminPassword = await bcrypt.hash("admin123", 10);
  const supervisorPassword = await bcrypt.hash("supervisor123", 10);
  const staffPassword = await bcrypt.hash("staff123", 10);

  const adminRole = await prisma.role.findFirst({ where: { name: 'Admin' } });
  const supervisorRole = await prisma.role.findFirst({ where: { name: 'Supervisor' } });
  const staffRole = await prisma.role.findFirst({ where: { name: 'Staff Sales' } });

  await prisma.user.upsert({
    where: { email: "admin@asitatech.com" },
    update: {
      role_id: adminRole?.id,
    },
    create: {
      name: "Administrator",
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
    where: { email: "supervisor@asitatech.com" },
    update: {
      role_id: supervisorRole?.id,
    },
    create: {
      name: "Budi Santoso",
      email: "supervisor@asitatech.com",
      password: supervisorPassword,
      phone_number: "081234567890",
      address: "Jakarta Pusat",
      role_id: supervisorRole?.id,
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
  await prisma.kampanye.createMany({
    data: [
      {
        name: "Campaign Q1",
        channel: "Instagram",
        type: "Video",
        schedule: new Date(),
        status: "active",
        notes: "Initial campaign",
      },
      {
        name: "Promo Lebaran 2024",
        channel: "Instagram",
        type: "Foto",
        schedule: new Date(),
        status: "Terjadwal",
        notes: "Posting di stories dan feed",
      },
      {
        name: "Email Blast - Fitur Baru",
        channel: "Email",
        type: "Web",
        schedule: new Date(),
        status: "Terjadwal",
        notes: "",
      },
      {
        name: "WhatsApp Follow Up Merchant",
        channel: "WhatsApp",
        type: "Artikel",
        schedule: new Date(),
        status: "draft",
        notes: "",
      },
    ],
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
