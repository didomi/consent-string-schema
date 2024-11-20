import { headerSchema } from '../src/validation/consent-string-schema';

describe('headerSchema', () => {
  it('should validate the header schema', async () => {
    expect(headerSchema.parse({
      consent_string_type: 'iab_tcf_string',
      specification_version: 2,
    })).toEqual({
      consent_string_type: 'iab_tcf_string',
      specification_version: 2,
    });
  });
  it('should throw an error for missing header fields', () => {
    const result = () => {
      headerSchema.parse({
        consent_string_type: 'didomi_consent_string',
      });
    }
    expect(result).toThrow('Required')
  });
  it('should throw an error for invalid consent string type', () => {
    const result = () => {
      headerSchema.parse({
        consent_string_type: 'invalid type',
        specification_version: 2,
      });
    }
    expect(result).toThrow("Invalid enum value. Expected 'didomi_consent_string' | 'iab_tcf_string' | 'gpp_string', received 'invalid type'")
  });
  it('should throw an error for invalid specification version', () => {
    const result = () => {
      headerSchema.parse({
        consent_string_type: 'didomi_consent_string',
        specification_version: '1.1.1',
      });
    }
    expect(result).toThrow("Expected number, received string")
  });
});
