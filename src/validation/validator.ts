import { schemaValidator } from './schema-validator';
import { typeValidator } from './type-validator';
import { keyValidator } from './key-validator';
import { ConsentString } from './consent-string-schema';

/**
 * Validates a given schema using a series of validators.
 *
 * The validator applies the following checks in sequence:
 *  1. `schemaValidator` to validate the schema structure (zod schema validation).
 *  2. `typeValidator` to ensure the listed types in the `types` array only
 *        types used in the schema `fields` and each type used at least ones.
 *  3. `keyValidator` to validate all keys used in the schema unique.
 *
 * @param schema - The schema to validate.
 * @returns {ConsentString} - The validated schema.
 */
export const validator = (schema: ConsentString): ConsentString =>
  keyValidator(typeValidator(schemaValidator(schema)));
