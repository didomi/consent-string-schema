import { fieldSchema, fieldsSchema } from '../src/validation/consent-string-schema';
import { describe } from 'vitest';

describe('fieldSchema',  () => {
  it('should validate the field schema without optional fields', () => {
    expect(fieldSchema.parse({
      type: 'version',
      description: 'String Version',
      key: 'version',
    })).toEqual({
      type: 'version',
      description: 'String Version',
      key: 'version',
    })
  });
  it('should validate the field schema with one optional fields', () => {
    expect(fieldSchema.parse({
      type: 'date',
      key: 'sync',
      description: 'Last sync date',
    })).toEqual({
      type: 'date',
      key: 'sync',
      description: 'Last sync date',
    })
  });
  it('should validate the field schema with some optional fields', () => {
    expect(fieldSchema.parse({
      type: 'date',
      key: 'sync',
      description: 'Last sync date',
      optional: true
    })).toEqual({
      type: 'date',
      key: 'sync',
      description: 'Last sync date',
      optional: true
    })
  });
  it('should validate the field schema with most of optional fields', () => {
    expect(fieldSchema.parse({
      type: 'enabled_disabled_ids',
      key: 'vendors',
      description: 'User Status for vendors opt-in',
      optional: true,
      variants: [
        'bit_field_2_bits',
        'ranges_u16',
        'ranges_fibonacci'
      ]
    })).toEqual({
      type: 'enabled_disabled_ids',
      key: 'vendors',
      description: 'User Status for vendors opt-in',
      optional: true,
      variants: [
        'bit_field_2_bits',
        'ranges_u16',
        'ranges_fibonacci'
      ]
    })
  });
  it('should validate the field schema with optional value field', () => {
    expect(fieldSchema.parse({
      type: 'version',
      description: 'String Version',
      key: 'version',
      value: 2
    })).toEqual({
      type: 'version',
      description: 'String Version',
      key: 'version',
      value: 2
    })
  });
  it('should throw an error for missing fields', () => {
    const result = () => {
      fieldSchema.parse({
        type: 'version',
      });
    }
    expect(result).toThrow('Required')
  });
  it('should throw an error for invalid type', () => {
    const result = () => {
      fieldSchema.parse({
        type: 'invalid_type',
      });
    }
    expect(result).toThrow("Invalid enum value. Expected 'u1' | 'u2' | 'u3' | 'u4' | 'u6' | 'u12' | 'u16' | 'u24' | 'u32' | 'date' | 'uuid' | 'fibonacci' | 'fibonacci_range' | 'u16_range' | 'bit_field' | 'fixed_bit_field' | 'bit_field_2_bits' | 'ranges_u16' | 'ranges_fibonacci' | 'string' | 'optimized_range' | 'optimized_u16_range' | 'array_of_optimized_u16_ranges' | 'n_array_of_ranges_x_y' | 'optimized_array_of_u16_ranges' | 'array_of_u16_ranges' | 'segment_type' | 'enabled_disabled_ids' | 'array_of_attributed_u16_ranges' | 'version', received 'invalid_type'")
  });
  it('should throw an error for the incorrect type in variants' , () => {
    const result = () => {
      fieldSchema.parse({
        type: 'enabled_disabled_ids',
        key: 'vendors',
        description: 'User Status for vendors opt-in',
        optional: true,
        variants: [
          'bit_field_2_bits',
          'ranges_u16',
          'incorrect type'
        ]
      });
    }
    expect(result).toThrow('Invalid enum value. Expected \'bit_field_2_bits\' | \'ranges_fibonacci\' | \'ranges_u16\', received \'incorrect type\'')
  });
  it('should throw an error for the empty variants array', () => {
    const result = () => {
      fieldSchema.parse({
        type: 'enabled_disabled_ids',
        key: 'vendors',
        description: 'User Status for vendors opt-in',
        optional: true,
        variants: []
      });
    }
    expect(result).toThrow('Array must contain at least 1 element(s)')
  });
  it('should throw an error for duplicate elements in the variants array', () => {
    const result = () => {
      fieldSchema.parse({
        type: 'enabled_disabled_ids',
        key: 'vendors',
        description: 'User Status for vendors opt-in',
        optional: true,
        variants: [
          'bit_field_2_bits',
          'bit_field_2_bits',
        ]
      });
    }
    expect(result).toThrow('All items must be unique, no duplicate values allowed')
  });
});

describe('fieldsSchema', () => {
  it('should validate schema with one field', () => {
    expect(fieldsSchema.parse([
      {
        type: 'date',
        key: 'sync',
        description: 'Last sync date',
      }
    ])).toEqual([
      {
        type: 'date',
        key: 'sync',
        description: 'Last sync date',
      }
    ])
  })
  it('should validate schema with several fields', () => {
    expect(fieldsSchema.parse([
      {
        type: 'enabled_disabled_ids',
        key: 'vendors',
        description: 'User Status for vendors opt-in',
        optional: true,
        variants: [
          'bit_field_2_bits',
          'ranges_u16',
          'ranges_fibonacci'
        ]
      },
      {
        type: 'date',
        key: 'sync',
        description: 'Last sync date',
      }
    ])).toEqual([
      {
        type: 'enabled_disabled_ids',
        key: 'vendors',
        description: 'User Status for vendors opt-in',
        optional: true,
        variants: [
          'bit_field_2_bits',
          'ranges_u16',
          'ranges_fibonacci'
        ]
      },
      {
        type: 'date',
        key: 'sync',
        description: 'Last sync date',
      }
    ])
  });
  it('should throw an error for the empty fields array', () => {
    const result = () => {
      fieldsSchema.parse([]);
    }
    expect(result).toThrow('Array must contain at least 1 element(s)')
  });
});
