import { z } from 'zod';

export const EquipmentCategorySchema = z.enum([
  'camera',
  'audio',
  'lighting',
  'computer',
  'projector',
  'other',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

const EquipmentBaseSchema = z.object({
  name: z.string().trim().min(1).max(120),
  category: EquipmentCategorySchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

const hasRepairPriceRule = (data: {
  status?: 'available' | 'borrowed' | 'repair';
  pricePerDay?: number;
}) =>
  !(
    data.status === 'repair' &&
    data.pricePerDay !== undefined &&
    data.pricePerDay !== 0
  );

export const CreateEquipmentSchema = EquipmentBaseSchema.refine(
  hasRepairPriceRule,
  {
    message: 'repair status requires pricePerDay to be 0',
    path: ['pricePerDay'],
  },
);

export const UpdateEquipmentSchema = EquipmentBaseSchema.partial()
  .strict()
  .refine(hasRepairPriceRule, {
    message: 'repair status requires pricePerDay to be 0',
    path: ['pricePerDay'],
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'at least one field is required',
  });

export const QueryEquipmentsSchema = z.object({
  category: EquipmentCategorySchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchEquipmentsSchema = z.object({
  q: z.string().trim().min(1),
});
