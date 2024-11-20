import { consentStringTypeSchema } from '../src/validation/consent-string-schema';

describe('consentStringTypeSchema', () => {
  it('should validate consent string types', () => {
    expect(consentStringTypeSchema.parse('didomi_consent_string')).toEqual('didomi_consent_string');
    expect(consentStringTypeSchema.parse('iab_tcf_string')).toEqual('iab_tcf_string');
    expect(consentStringTypeSchema.parse('gpp_string')).toEqual('gpp_string');
  });
  it('should throw an error for the invalid type', () => {
    const result = () => {
      consentStringTypeSchema.parse('invalid_string_type');
    }
    expect(result).toThrow("Invalid enum value. Expected 'didomi_consent_string' | 'iab_tcf_string' | 'gpp_string', received 'invalid_string_type'")
  });
});
