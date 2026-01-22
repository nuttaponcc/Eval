import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import "dotenv/config";

// Create Prisma client
const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      email: "admin@example.com",
      password: adminPassword,
      role: "ADMIN",
      staff: {
        create: {
          firstNameTh: "ผู้ดูแล",
          lastNameTh: "ระบบ",
          department: "สำนักงานคณะ",
          faculty: "วิทยาศาสตร์",
        },
      },
    },
  });

  console.log("Created admin user:", admin.username);

  // Create a sample staff user
  const staffPassword = await hash("staff123", 12);

  const staff = await prisma.user.upsert({
    where: { username: "staff" },
    update: {},
    create: {
      username: "staff",
      email: "staff@example.com",
      password: staffPassword,
      role: "STAFF",
      staff: {
        create: {
          titleTh: "ผศ.ดร.",
          firstNameTh: "ทดสอบ",
          lastNameTh: "ระบบ",
          firstNameEn: "Test",
          lastNameEn: "User",
          department: "วิทยาการคอมพิวเตอร์",
          faculty: "วิทยาศาสตร์",
          position: "ASSISTANT_PROF",
          academicRank: "ASSISTANT_PROF",
        },
      },
    },
  });

  console.log("Created staff user:", staff.username);

  // Create default weight config
  const weightConfig = await prisma.weightConfig.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      name: "น้ำหนักมาตรฐาน",
      description: "น้ำหนักมาตรฐานสำหรับอาจารย์ทั่วไป",
      teachingWeight: 40,
      researchWeight: 30,
      academicServiceWeight: 10,
      administrationWeight: 10,
      developmentWeight: 10,
      isDefault: true,
      isActive: true,
    },
  });

  console.log("Created default weight config:", weightConfig.name);

  // Create current academic period
  const period = await prisma.academicPeriod.upsert({
    where: { year_semester: { year: 2567, semester: 1 } },
    update: {},
    create: {
      year: 2567,
      semester: 1,
      startDate: new Date("2024-06-01"),
      endDate: new Date("2024-10-31"),
      isActive: true,
      isLocked: false,
    },
  });

  console.log("Created academic period:", `${period.semester}/${period.year}`);

  console.log("\n✅ Database seeded successfully!");
  console.log("\n📋 Login credentials:");
  console.log("   Admin: username = admin, password = admin123");
  console.log("   Staff: username = staff, password = staff123");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
