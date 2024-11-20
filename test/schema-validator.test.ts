import { schemaValidator } from '../src/validation/schema-validator';
import { didomiConsentStringSchemaMock, iabTcfConsentStringMock } from './consent-string-schema-mocks';

describe('validator', () => {
  it('should validate Didomi Consent String', () => {
    expect(schemaValidator(didomiConsentStringSchemaMock as never)).toEqual(didomiConsentStringSchemaMock);
  });
  it('should validate IAB TCF Consent String', () => {
    expect(schemaValidator(iabTcfConsentStringMock as never)).toEqual(iabTcfConsentStringMock);
  });
});
