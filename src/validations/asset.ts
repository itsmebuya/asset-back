import { z } from 'zod';

export const assetCreateSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.enum([
    'HARDWARE',
    'SOFTWARE',
    'FURNITURE',
    'VEHICLES',
    'INFRASTRUCTURE',
  ]),
  serialNumber: z.string().min(1, 'Serial number is required'),
  status: z
    .enum(['AVAILABLE', 'ASSIGNED', 'MAINTENANCE', 'RETIRED'])
    .optional(),
  purchaseDate: z.string().or(z.date()),
  assignedToId: z.string().uuid().nullable().optional(),
});

export const assetUpdateSchema = assetCreateSchema.partial();
