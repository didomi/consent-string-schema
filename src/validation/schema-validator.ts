import type { ConsentString } from './consent-string-schema';
import { consentStringSchema } from './consent-string-schema';

/**
 * Validates a given schema and ensures it conforms to the expected structure.
 *
 * @param schema - The schema object to be validated.
 * @returns {ConsentString} - The validated schema object.
 * @throws {Error} Throws an error if the validation fails.
 */
export const schemaValidator = (schema: ConsentString): ConsentString =>
  consentStringSchema.parse(schema);
