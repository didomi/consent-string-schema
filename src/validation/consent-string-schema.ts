import { z } from 'zod';
import { SchemaTypes } from '../constants/schema-types';
import { uniqueNotEmptyArray } from '../utils/unique-not-empty-array';

export const availableTypesSchema = z.nativeEnum(SchemaTypes);

export const typesSchema = uniqueNotEmptyArray(availableTypesSchema);

export const consentStringTypeSchema = z.enum([
  'didomi_consent_string',
  'iab_tcf_string',
  'gpp_string',
]);

export const variantsTypes = z.enum([SchemaTypes.bit_field_2_bits, SchemaTypes.ranges_fibonacci, SchemaTypes.ranges_u16]);

export const variantsSchema = uniqueNotEmptyArray(variantsTypes);

export const fieldSchema = z.object({
  type: availableTypesSchema,
  description: z.string(),
  key: z.string(),
  optional: z.boolean().optional(),
  size: z.number().or(z.string()).optional(),
  value: z.number().optional(),
  variants: variantsSchema.optional()
});

export const fieldsSchema = z.array(fieldSchema).nonempty();

export const headerSchema = z.object({
  consent_string_type: consentStringTypeSchema,
  specification_version: z.number(),
});

export const segmentSchema = z.object({
  name: z.string(),
  key: z.string(),
  fields: z.array(fieldSchema).nonempty(),
  optional: z.boolean().optional()
});

export const consentStringBaseSchema = headerSchema.merge(z.object({
  tests: z.array(z.object({
    description: z.string(),
    encoded: z.string(),
    decoded: z.object({
      consent_string_type: z.string(),
      specification_version: z.number(),
    }).merge(z.object({}).passthrough()).or(z.object({
      consent_string_type: z.string(),
      specification_version: z.number(),
    }).merge(z.object({
      segments: z.object({}).passthrough()
    }).passthrough())),
  })).nonempty(),
  types: typesSchema,
}));

export const consentStringFieldsSchema = consentStringBaseSchema.merge(z.object({
  fields: fieldsSchema
}));

export const consentStringSegmentsSchema = consentStringBaseSchema.merge(z.object({
  segments: z.array(segmentSchema).nonempty()
}));

export const consentStringSchema = consentStringFieldsSchema.or(consentStringSegmentsSchema);

export type ConsentString = z.infer<typeof consentStringSchema>;
export type Fields = z.infer<typeof fieldsSchema>;
export type EncodingAlgorithm = z.infer<typeof variantsTypes>
export type SchemaField = z.infer<typeof fieldSchema>;
