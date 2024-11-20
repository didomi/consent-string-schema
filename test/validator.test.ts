import { validator } from '../src/validation';
import { didomiConsentStringSchemaMock, iabTcfConsentStringMock } from './consent-string-schema-mocks';

describe('validator', () => {
  it('should validate Didomi Consent String', () => {
    expect(validator(didomiConsentStringSchemaMock as never)).toEqual(didomiConsentStringSchemaMock);
  });
  it('should validate IAB TCF Consent String', () => {
    expect(validator(iabTcfConsentStringMock as never)).toEqual(iabTcfConsentStringMock);
  });
});
