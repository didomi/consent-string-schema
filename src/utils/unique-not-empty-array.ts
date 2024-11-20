import { z, ZodType } from 'zod';

export const uniqueNotEmptyArray = (schema: ZodType)=> {
  return z
    .array(schema)
    .refine((items) => new Set(items).size === items.length, {
      message: 'All items must be unique, no duplicate values allowed',
    })
    .refine((items) => items.length > 0, {
      message: 'Array must contain at least 1 element(s)',
    });
}
