import "dotenv/config";

import { PrismaClient } from "../generated/prisma/client";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL missing");
}

export const prisma = new PrismaClient({
  accelerateUrl: databaseUrl,
});
