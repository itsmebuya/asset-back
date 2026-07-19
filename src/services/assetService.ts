import { Category as PrismaCategory } from '@prisma/client';
import prisma from '../config/prisma';
import { HttpError } from '../middlewares/errorHandler';
import type { Role } from '../types';

export interface AssetInput {
  name: string;
  category: PrismaCategory;
  serialNumber: string;
  status?: 'AVAILABLE' | 'ASSIGNED' | 'MAINTENANCE' | 'RETIRED';
  purchaseDate: string | Date;
  assignedToId?: string | null;
}

export const listAssets = async () => {
  return prisma.asset.findMany({
    include: {
      assignedTo: {
        select: { id: true, name: true, email: true, role: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const getAssetById = async (id: string) => {
  const asset = await prisma.asset.findUnique({
    where: { id },
    include: {
      assignedTo: {
        select: { id: true, name: true, email: true, role: true },
      },
    },
  });

  if (!asset) {
    throw new HttpError(404, 'Asset not found');
  }

  return asset;
};

export const createAsset = async (input: AssetInput) => {
  if (input.assignedToId) {
    const user = await prisma.user.findUnique({
      where: { id: input.assignedToId },
    });
    if (!user) {
      throw new HttpError(400, 'Assigned user not found');
    }
  }

  return prisma.asset.create({
    data: {
      name: input.name,
      category: input.category,
      serialNumber: input.serialNumber,
      status: input.status ?? 'AVAILABLE',
      purchaseDate: new Date(input.purchaseDate),
      assignedToId: input.assignedToId ?? null,
    },
    include: {
      assignedTo: {
        select: { id: true, name: true, email: true, role: true },
      },
    },
  });
};

export const updateAsset = async (id: string, input: Partial<AssetInput>) => {
  const existing = await prisma.asset.findUnique({ where: { id } });
  if (!existing) {
    throw new HttpError(404, 'Asset not found');
  }

  if (input.assignedToId) {
    const user = await prisma.user.findUnique({
      where: { id: input.assignedToId },
    });
    if (!user) {
      throw new HttpError(400, 'Assigned user not found');
    }
  }

  return prisma.asset.update({
    where: { id },
    data: {
      ...(input.name ? { name: input.name } : {}),
      ...(input.category ? { category: input.category } : {}),
      ...(input.serialNumber ? { serialNumber: input.serialNumber } : {}),
      ...(input.status ? { status: input.status } : {}),
      ...(input.purchaseDate
        ? { purchaseDate: new Date(input.purchaseDate) }
        : {}),
      ...(input.assignedToId !== undefined
        ? { assignedToId: input.assignedToId ?? null }
        : {}),
    },
    include: {
      assignedTo: {
        select: { id: true, name: true, email: true, role: true },
      },
    },
  });
};

export const deleteAsset = async (id: string) => {
  const existing = await prisma.asset.findUnique({ where: { id } });
  if (!existing) {
    throw new HttpError(404, 'Asset not found');
  }

  await prisma.asset.delete({ where: { id } });
  return { message: 'Asset deleted successfully' };
};
