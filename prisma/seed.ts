import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = "demo@soflow.app";
  const password = "password123";
  const passwordHash = await hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
      nickname: "SoFlow",
      motto: "keep flowing",
      timezone: "Asia/Shanghai",
      targetDailyMinutes: 120,
    },
    create: {
      email,
      passwordHash,
      nickname: "SoFlow",
      motto: "keep flowing",
      timezone: "Asia/Shanghai",
      targetDailyMinutes: 120,
    },
    select: {
      id: true,
      email: true,
      nickname: true,
    },
  });

  console.log("Seeded test user:", user);
  console.log("Login email:", email);
  console.log("Login password:", password);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
