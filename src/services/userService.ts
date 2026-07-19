import { Role as PrismaRole } from '@prisma/client';
import prisma from '../config/prisma';
import { HttpError } from '../middlewares/errorHandler';
import type { Role } from '../types';

export interface UpdateUserRoleInput {
  role: Role;
}

export const listUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const updateUserRole = async (
  id: string,
  input: UpdateUserRoleInput,
) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  return prisma.user.update({
    where: { id },
    data: { role: input.role as PrismaRole },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const deleteUser = async (id: string) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  await prisma.user.delete({ where: { id } });
  return { message: 'User deleted successfully' };
};
