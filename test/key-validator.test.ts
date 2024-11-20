import { keyValidator, recordKeyUsage, checkKeyUsage } from '../src/validation/key-validator';
import { didomiConsentStringSchemaMock, iabTcfConsentStringMock } from './consent-string-schema-mocks';
import { Fields } from '../src/validation/consent-string-schema';

describe('recordKeyUsage', () => {
  it('should record key usage correctly', () => {
    const keyUsageCount: Record<string, number> = {};

    recordKeyUsage(keyUsageCount, didomiConsentStringSchemaMock.fields as Fields);
    expect(keyUsageCount['version']).toEqual(1);
    expect(keyUsageCount['user_id']).toEqual(1);
    expect(keyUsageCount['created']).toEqual(1);
    expect(keyUsageCount['updated']).toEqual(1);
    expect(keyUsageCount['regulation_id']).toEqual(1);
    expect(keyUsageCount['sync']).toEqual(1);
    expect(keyUsageCount['purposes']).toEqual(1);
    expect(keyUsageCount['purposes_li']).toEqual(1);
    expect(keyUsageCount['vendors']).toEqual(1);
    expect(keyUsageCount['vendors_li']).toEqual(1);
  });

  it('should record key usage correctly if some key is not unique', () => {
    const keyUsageCount: Record<string, number> = {};
    const invalidFields = [
      ...didomiConsentStringSchemaMock.fields as Fields,
      {
        key: 'version',
      },
    ];
    recordKeyUsage(keyUsageCount, invalidFields as Fields);
    expect(keyUsageCount['version']).toEqual(2);
    expect(keyUsageCount['user_id']).toEqual(1);
    expect(keyUsageCount['created']).toEqual(1);
    expect(keyUsageCount['updated']).toEqual(1);
    expect(keyUsageCount['regulation_id']).toEqual(1);
    expect(keyUsageCount['sync']).toEqual(1);
    expect(keyUsageCount['purposes']).toEqual(1);
    expect(keyUsageCount['purposes_li']).toEqual(1);
    expect(keyUsageCount['vendors']).toEqual(1);
    expect(keyUsageCount['vendors_li']).toEqual(1);
  });
});

describe('checkKeyUsage', () => {
  it('should throw an error if a key is used more than once', () => {
    const keyUsageCount: Record<string, number> = {};
    const invalidFields = [
      ...didomiConsentStringSchemaMock.fields as Fields,
      {
        key: 'version',
      },
    ];
    recordKeyUsage(keyUsageCount, invalidFields as Fields);
    expect(() => checkKeyUsage(keyUsageCount))
      .toThrowError('All keys must be unique. There is the list of not unique keys: version');
  });
});

describe('KeyValidator', () => {
  it('should validate Didomi Consent String', () => {
    expect(keyValidator(didomiConsentStringSchemaMock as never)).toEqual(didomiConsentStringSchemaMock);
  });
  it('should validate IAB TCF Consent String', () => {
    expect(keyValidator(iabTcfConsentStringMock as never)).toEqual(iabTcfConsentStringMock);
  });
});
