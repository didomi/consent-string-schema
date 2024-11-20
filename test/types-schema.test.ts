import { typesSchema } from '../src/validation/consent-string-schema';

describe('typeSchema', () => {
  it('should validate the array with one element', () => {
    expect(typesSchema.parse(['version'])).toEqual(['version']);
    expect(typesSchema.parse(['u1'])).toEqual(['u1']);
  });
  it('should validate the array with two elements', () => {
    expect(typesSchema.parse(['version', 'u4'])).toEqual(['version', 'u4']);
  });
  it('should validate the array with several elements', () => {
    expect(typesSchema.parse(['version', 'u4', 'u6'])).toEqual(['version', 'u4', 'u6']);
  });
  it('should validate the array with several elements', () => {
    expect(typesSchema.parse(['version', 'u4', 'u12', 'fibonacci_range', 'ranges_u16'])).toEqual(['version', 'u4', 'u12', 'fibonacci_range', 'ranges_u16']);
  });
  it('should throw an error for the incorrect type' , () => {
    const result = () => {
      typesSchema.parse(['incorrect type']);
    }
    expect(result).toThrow("Invalid enum value. Expected 'u1' | 'u2' | 'u3' | 'u4' | 'u6' | 'u12' | 'u16' | 'u24' | 'u32' | 'date' | 'uuid' | 'fibonacci' | 'fibonacci_range' | 'u16_range' | 'bit_field' | 'fixed_bit_field' | 'bit_field_2_bits' | 'ranges_u16' | 'ranges_fibonacci' | 'string' | 'optimized_range' | 'optimized_u16_range' | 'array_of_optimized_u16_ranges' | 'n_array_of_ranges_x_y' | 'optimized_array_of_u16_ranges' | 'array_of_u16_ranges' | 'segment_type' | 'enabled_disabled_ids' | 'array_of_attributed_u16_ranges' | 'version', received 'incorrect type'")
  });
  it('should throw an error for the empty array' , () => {
    const result = () => {
      typesSchema.parse([]);
    }
    expect(result).toThrow("Array must contain at least 1 element(s)")
  });
  it('should throw an error for duplicate elements in the array', () => {
    const result = () => {
      typesSchema.parse(['u1', 'u1']);
    }
    expect(result).toThrow('All items must be unique, no duplicate values allowed')
  });
});
