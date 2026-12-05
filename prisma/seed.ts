import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const day = (offset: number) => new Date(Date.now() + offset * 86400000);

async function main() {
  // Demo accounts. Passwords come from SEED_<ROLE>_PASSWORD env vars (see .env.example).
  // If a variable is not set, a random password is generated and printed once below.
  const generated: string[] = [];
  const pass = async (role: string) => {
    let p = process.env[`SEED_${role}_PASSWORD`];
    if (!p) { p = randomBytes(9).toString("base64url"); generated.push(`${role.toLowerCase()} / ${p}`); }
    return bcrypt.hash(p, 10);
  };
  const mk = async (name: string, username: string, role: string) =>
    db.user.upsert({ where: { username }, update: {}, create: { name, username, role, passwordHash: await pass(role) } });
  const admin = await mk("Test Admin", "admin", "ADMIN");
  const manager = await mk("Test Manager", "manager", "MANAGER");
  const worker = await mk("Test Worker", "worker", "WORKER");

  if ((await db.crop.count()) === 0) {
    await db.crop.createMany({ data: [
      { name: "Rice (Aman)", type: "Cereal", area: 12.5, quantity: 3000, plantationDate: day(-60), expectedHarvestDate: day(45), status: "Growing", managerId: manager.id },
      { name: "Potato", type: "Vegetable", area: 4, quantity: 1200, plantationDate: day(-90), expectedHarvestDate: day(-5), status: "Harvested", managerId: manager.id },
      { name: "Mustard", type: "Oilseed", area: 6, quantity: 500, plantationDate: day(10), expectedHarvestDate: day(100), status: "Planned", managerId: manager.id },
    ] });
    await db.livestock.createMany({ data: [
      { animalType: "Cow", breed: "Holstein", quantity: 14, healthStatus: "Healthy", lastCheckup: day(-12), managerId: manager.id },
      { animalType: "Goat", breed: "Black Bengal", quantity: 30, healthStatus: "Under Treatment", lastCheckup: day(-3), managerId: manager.id },
    ] });
    await db.employee.createMany({ data: [
      { firstName: "Rahim", lastName: "Uddin", email: "rahim@example.com", hireDate: day(-400), salary: 18000 },
      { firstName: "Karim", lastName: "Ali", email: "karim@example.com", hireDate: day(-150), salary: 15000 },
    ] });
    const t = await db.task.create({ data: { title: "Irrigate rice field", description: "Water the north rice field and check the pump.", dueDate: day(3), assignedById: manager.id, assignedToId: worker.id } });
    await db.notification.create({ data: { userId: worker.id, message: `New task assigned: ${t.title}`, link: `/tasks/${t.id}` } });
  }
  console.log("Seeded. Users:", admin.username, manager.username, worker.username);
  if (generated.length) console.log(["Generated passwords (shown once):", ...generated].join("\n  "));
}

main().finally(() => db.$disconnect());
