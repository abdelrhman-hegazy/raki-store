import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as typeof globalThis & { prisma?: PrismaClient };

function getDatasourceUrl() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return undefined;

  const url = new URL(connectionString);
  if (!url.searchParams.has("connection_limit")) url.searchParams.set("connection_limit", "1");
  if (!url.searchParams.has("pool_timeout")) url.searchParams.set("pool_timeout", "20");
  return url.toString();
}

const datasourceUrl = getDatasourceUrl();
const prismaOptions = datasourceUrl ? { datasources: { db: { url: datasourceUrl } } } : undefined;

export const db = globalForPrisma.prisma ?? new PrismaClient(prismaOptions);
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
