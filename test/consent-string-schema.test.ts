import { consentStringFieldsSchema, consentStringSchema, consentStringSegmentsSchema } from '../src/validation/consent-string-schema';
import { didomiConsentStringSchemaMock, iabTcfConsentStringMock } from './consent-string-schema-mocks';

describe('consentStringFieldsSchema', () => {
  it('should validate a consent string schema with fields', () => {
    expect(consentStringFieldsSchema.parse(didomiConsentStringSchemaMock)).toEqual(didomiConsentStringSchemaMock);
  });
});

describe('consentStringSegmentedSchema', () => {
  it('should validate a consent string schema with segments', () => {
    expect(consentStringSegmentsSchema.parse(iabTcfConsentStringMock)).toEqual(iabTcfConsentStringMock);
  });
});

describe('consentStringSchema', () => {
  it('should validate a segmented consent string schema', () => {
    expect(consentStringSchema.parse(iabTcfConsentStringMock)).toEqual(iabTcfConsentStringMock);
  });
  it('should validate a flat consent string schema', () => {
    expect(consentStringSchema.parse(didomiConsentStringSchemaMock)).toEqual(didomiConsentStringSchemaMock);
  });
});
