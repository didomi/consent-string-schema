import { availableTypesSchema } from '../src/validation/consent-string-schema';

describe('availableTypesSchema', () => {
  it('should validate all available types', () => {
    expect(availableTypesSchema.parse('u1')).toEqual('u1');
    expect(availableTypesSchema.parse('u2')).toEqual('u2');
    expect(availableTypesSchema.parse('u3')).toEqual('u3');
    expect(availableTypesSchema.parse('u4')).toEqual('u4');
    expect(availableTypesSchema.parse('u6')).toEqual('u6');
    expect(availableTypesSchema.parse('u12')).toEqual('u12');
    expect(availableTypesSchema.parse('u16')).toEqual('u16');
    expect(availableTypesSchema.parse('u24')).toEqual('u24');
    expect(availableTypesSchema.parse('u32')).toEqual('u32');
    expect(availableTypesSchema.parse('date')).toEqual('date');
    expect(availableTypesSchema.parse('uuid')).toEqual('uuid');
    expect(availableTypesSchema.parse('fibonacci')).toEqual('fibonacci');
    expect(availableTypesSchema.parse('fibonacci_range')).toEqual('fibonacci_range');
    expect(availableTypesSchema.parse('u16_range')).toEqual('u16_range');
    expect(availableTypesSchema.parse('bit_field')).toEqual('bit_field');
    expect(availableTypesSchema.parse('fixed_bit_field')).toEqual('fixed_bit_field');
    expect(availableTypesSchema.parse('bit_field_2_bits')).toEqual('bit_field_2_bits');
    expect(availableTypesSchema.parse('ranges_u16')).toEqual('ranges_u16');
    expect(availableTypesSchema.parse('ranges_fibonacci')).toEqual('ranges_fibonacci');
    expect(availableTypesSchema.parse('string')).toEqual('string');
    expect(availableTypesSchema.parse('optimized_range')).toEqual('optimized_range');
    expect(availableTypesSchema.parse('optimized_u16_range')).toEqual('optimized_u16_range');
    expect(availableTypesSchema.parse('array_of_optimized_u16_ranges')).toEqual('array_of_optimized_u16_ranges');
    expect(availableTypesSchema.parse('n_array_of_ranges_x_y')).toEqual('n_array_of_ranges_x_y');
    expect(availableTypesSchema.parse('optimized_array_of_u16_ranges')).toEqual('optimized_array_of_u16_ranges');
    expect(availableTypesSchema.parse('array_of_u16_ranges')).toEqual('array_of_u16_ranges');
    expect(availableTypesSchema.parse('segment_type')).toEqual('segment_type');
    expect(availableTypesSchema.parse('enabled_disabled_ids')).toEqual('enabled_disabled_ids');
    expect(availableTypesSchema.parse('array_of_attributed_u16_ranges')).toEqual('array_of_attributed_u16_ranges');
    expect(availableTypesSchema.parse('version')).toEqual('version');
  });
  it('should throw an error for the invalid type', () => {
    const result = () => {
      availableTypesSchema.parse('u5');
    }
    expect(result).toThrow("Invalid enum value. Expected 'u1' | 'u2' | 'u3' | 'u4' | 'u6' | 'u12' | 'u16' | 'u24' | 'u32' | 'date' | 'uuid' | 'fibonacci' | 'fibonacci_range' | 'u16_range' | 'bit_field' | 'fixed_bit_field' | 'bit_field_2_bits' | 'ranges_u16' | 'ranges_fibonacci' | 'string' | 'optimized_range' | 'optimized_u16_range' | 'array_of_optimized_u16_ranges' | 'n_array_of_ranges_x_y' | 'optimized_array_of_u16_ranges' | 'array_of_u16_ranges' | 'segment_type' | 'enabled_disabled_ids' | 'array_of_attributed_u16_ranges' | 'version', received 'u5'")
  });
});
