import { validator } from '../src/validation';

import didomiConsentStringV1 from '../schemas/didomi-consent-string/didomi-consent-string-schema-v1.json';
import didomiConsentStringV2 from '../schemas/didomi-consent-string/didomi-consent-string-schema-v2.json';
import iabTcfConsentStringV2 from '../schemas/iab-tcf-consent-string/iab-tcf-consent-string-schema-v2.json';
import { expect } from 'vitest';

describe('schemas', () => {
  it('should validate Didomi Consent String V1', () => {
    expect(validator(didomiConsentStringV1)).toEqual(didomiConsentStringV1);
  });
  it('should validate Didomi Consent String V2', () => {
    expect(validator(didomiConsentStringV2)).toEqual(didomiConsentStringV2);
  });
  it('should validate IAB TCF Consent String V2', () => {
    expect(validator(iabTcfConsentStringV2)).toEqual(iabTcfConsentStringV2);
  });
});
