import { variantsSchema } from '../src/validation/consent-string-schema';

describe('variants schema', () => {
  it('should validate correct schema with one element', () => {
    expect(variantsSchema.parse(['ranges_fibonacci'])).toEqual(['ranges_fibonacci']);
    expect(variantsSchema.parse(['bit_field_2_bits'])).toEqual(['bit_field_2_bits']);
    expect(variantsSchema.parse(['ranges_u16'])).toEqual(['ranges_u16']);
  });
  it('should validate correct schema with at least 2 elements', () => {
    expect(variantsSchema.parse(['ranges_fibonacci', 'bit_field_2_bits'])).toEqual(['ranges_fibonacci', 'bit_field_2_bits']);
    expect(variantsSchema.parse(['bit_field_2_bits', 'ranges_fibonacci'])).toEqual(['bit_field_2_bits', 'ranges_fibonacci']);
    expect(variantsSchema.parse(['ranges_u16', 'bit_field_2_bits'])).toEqual(['ranges_u16', 'bit_field_2_bits']);
    expect(variantsSchema.parse(['bit_field_2_bits', 'ranges_u16'])).toEqual(['bit_field_2_bits', 'ranges_u16']);
    expect(variantsSchema.parse(['ranges_fibonacci', 'ranges_u16'])).toEqual(['ranges_fibonacci', 'ranges_u16']);
    expect(variantsSchema.parse(['ranges_u16', 'ranges_fibonacci'])).toEqual(['ranges_u16', 'ranges_fibonacci']);
  });
  it('should validate correct schema with 3 elements', () => {
    expect(variantsSchema.parse(['ranges_fibonacci', 'bit_field_2_bits', 'ranges_u16'])).toEqual(['ranges_fibonacci', 'bit_field_2_bits', 'ranges_u16']);
  });
  it('should throw an error for the incorrect type' , () => {
    const result = () => {
      variantsSchema.parse(['incorrect type']);
    }
    expect(result).toThrow('Invalid enum value. Expected \'bit_field_2_bits\' | \'ranges_fibonacci\' | \'ranges_u16\', received \'incorrect type\'')
  });
  it('should throw an error for the empty array', () => {
    const result = () => {
      variantsSchema.parse([]);
    }
    expect(result).toThrow('Array must contain at least 1 element(s)')
  });
  it('should throw an error for duplicate elements in the array', () => {
    const result = () => {
      variantsSchema.parse(['bit_field_2_bits', 'bit_field_2_bits']);
    }
    expect(result).toThrow('All items must be unique, no duplicate values allowed')
  });
});
