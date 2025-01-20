import { validator } from '../src/validation';
import { dcsV1Schema, dcsV2Schema, tcfV2Schema} from '../src/schemas';

describe('schemas', () => {
  it('should validate Didomi Consent String V1', () => {
    expect(validator(dcsV1Schema as never)).toEqual(dcsV1Schema);
  });
  it('should validate Didomi Consent String V2', () => {
    expect(validator(dcsV2Schema as never)).toEqual(dcsV2Schema);
  });
  it('should validate IAB TCF Consent String V2', () => {
    expect(validator(tcfV2Schema as never)).toEqual(tcfV2Schema);
  });
});
