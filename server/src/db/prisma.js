import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.ts';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Check the server/.env file.');
}

const adapter = new PrismaPg({ connectionString });

// Keep one Prisma Client instance for the whole server process.
export const prisma = new PrismaClient({ adapter });
