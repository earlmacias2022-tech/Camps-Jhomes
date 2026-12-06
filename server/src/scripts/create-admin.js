import 'dotenv/config';
import process from 'node:process';
import argon2 from 'argon2';
import { prisma } from '../db/prisma.js';
import { isValidEmail, normalizeEmail, toPublicUser } from '../services/auth.service.js';

const fullName = process.env.BOOTSTRAP_ADMIN_FULL_NAME?.trim() || '';
const emailInput = process.env.BOOTSTRAP_ADMIN_EMAIL || '';
const password = process.env.BOOTSTRAP_ADMIN_PASSWORD || '';
const email = normalizeEmail(emailInput);

try {
  if (!fullName || fullName.length > 100 || !isValidEmail(email) || password.length < 8 || password.length > 128) {
    throw new Error('Set a valid admin name, email, and password (8–128 characters) in server/.env.');
  }

  const existingAdmin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });

  if (existingAdmin) {
    throw new Error('An admin account already exists. This setup command can only create the first one.');
  }

  const existingEmail = await prisma.user.findUnique({ where: { email } });

  if (existingEmail) {
    throw new Error('That email is already registered. Choose another email for the first admin account.');
  }

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  const admin = await prisma.user.create({
    data: { fullName, email, passwordHash, role: 'ADMIN' },
  });

  console.log(`Created the first admin account for ${toPublicUser(admin).email}.`);
  console.log('Remove the BOOTSTRAP_ADMIN_* values from server/.env now.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
