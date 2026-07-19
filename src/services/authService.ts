import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Role as PrismaRole } from '@prisma/client';
import prisma from '../config/prisma';
import { HttpError } from '../middlewares/errorHandler';
import type { Role } from '../types';

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

export const loginUser = async (
  input: LoginInput,
): Promise<{ token: string }> => {
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const isValidPassword = await bcrypt.compare(input.password, user.password);
  if (!isValidPassword) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const secret = process.env['JWT_SECRET'];
  if (!secret) {
    throw new HttpError(500, 'JWT secret is not configured');
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    secret,
    { expiresIn: '8h' },
  );

  return { token };
};

export const createUser = async (input: RegisterInput): Promise<unknown> => {
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email },
  });
  if (existingUser) {
    throw new HttpError(400, 'User already exists');
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      password: hashedPassword,
      role: (input.role ?? 'USER') as PrismaRole,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
};
