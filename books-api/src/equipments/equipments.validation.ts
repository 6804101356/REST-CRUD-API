import { BadRequestException } from '@nestjs/common';

export const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
export const STATUSES = ['available', 'borrowed', 'repair'];

const isInt = (v: unknown, min: number, max: number) =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;

export function validateEquipment(body: any, partial: boolean) {
  const errors: string[] = [];
  const has = (k: string) => body?.[k] !== undefined;
  const check = (k: string) => !partial || has(k);

  if (check('name') &&
      !(typeof body?.name === 'string' && body.name.length >= 1 && body.name.length <= 120))
    errors.push('name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ');
  if (check('type') && !TYPES.includes(body?.type))
    errors.push(`type ต้องเป็นหนึ่งใน ${TYPES.join(', ')}`);
  if (check('status') && !STATUSES.includes(body?.status))
    errors.push(`status ต้องเป็นหนึ่งใน ${STATUSES.join(', ')}`);
  if (check('pricePerDay') && !isInt(body?.pricePerDay, 0, 5000))
    errors.push('pricePerDay ต้องเป็นจำนวนเต็ม 0 ถึง 5000');
  if (check('year') && !isInt(body?.year, 2550, 2569))
    errors.push('year ต้องเป็นจำนวนเต็ม 2550 ถึง 2569');

  const result: Record<string, unknown> = {};
  for (const k of ['name', 'type', 'status', 'pricePerDay', 'year'])
    if (has(k)) result[k] = body[k];

  if (partial && Object.keys(result).length === 0)
    errors.push('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้');

  if (errors.length) throw new BadRequestException(errors.join(' | '));
  return result;
}