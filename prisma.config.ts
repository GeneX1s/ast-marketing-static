import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    // seed: "ts-node prisma/seed.ts",
    // seed: "ts-node --esm prisma/seed.ts",
    seed: "node prisma/seed.js",


  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
