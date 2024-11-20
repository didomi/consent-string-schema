import type { ConsentString, Fields } from './consent-string-schema';

/**
 * Validates the usage of a specific type by incrementing its count if it exists in the usage count record.
 * Throws an error if the type is not listed in the types array of the schema.
 *
 * @param typesUsageCount - A record keeping track of the usage count of various types.
 * @param typeName - The name of the type to validate.
 * @param fieldId - The identifier of the field being validated.
 * @param segmentName - The name of the segment where the field is located, empty for flat schema.
 *
 * @throws {Error} If the specified type is not listed in the types array of the schema.
 */
export const validateTypeUsage = (
  typesUsageCount: Record<string, number>,
  typeName: string,
  fieldId: string,
  segmentName: string
) => {
  if (typesUsageCount[typeName] !== undefined) {
    typesUsageCount[typeName]++;
  } else {
    throw new Error(
      `Type "${typeName}" must be listed in the types array of the schema. Path: [${segmentName}.${fieldId}]`,
    );
  }
};

/**
 * Validates the usage of field types within a given list of fields and a specified segment name.
 *
 * @param typesUsageCount A record keeping track of the usage count of various types.
 * @param  fields - The list of fields to be validated.
 * @param  [segmentName=''] - (Optional) The name of the segment where the fields belong. Defaults to an empty string.
 */
export const validateFields = (
  typesUsageCount: Record<string, number>,
  fields: Fields,
  segmentName = ''
) => {
  for (const field of fields) {
    validateTypeUsage(typesUsageCount, field.type, field.key, segmentName);

    if (Array.isArray(field.variants)) {
      for (const typeId of field.variants) {
        validateTypeUsage(typesUsageCount, typeId, field.key, segmentName);
      }
    }
  }
}

/**
 * Validates that all types within the given typesUsageCount object have been used.
 *  We need to make sure that all types listed in the schema `types` array appeared at lest ones in the fields.
 *    The `typesUsageCount` map of type and number of times (count) that this type has been used in the schema.
 *    This function will check if for all keys in the typesUsageCount` the could value > 0 and if not then throw the error
 *      listed all types that has could of usage equal to 0.
 *
 * @param typesUsageCount - An object where the keys represent type names and the values represent the count of their usage.
 * @throws {Error} Throws an error if there are any types with a usage count of 0, listing the unused types.
 */
export const checkUnusedTypes = (typesUsageCount: Record<string, number>) => {
  const notUsedTypes = Object.keys(typesUsageCount).filter(type => typesUsageCount[type] === 0);
  if (notUsedTypes.length > 0) {
    throw new Error(
      `All types from types object must be used in fields. There is list of unused types: ${notUsedTypes.join(', ')}`,
    );
  }
};

/**
 * Function to validate the types used in a schema.
 *
 * This function takes a schema of type ConsentString and returns a validated schema
 * of the same type. We needed to make sure that all types in the `types` array of the schema only types used in fields.
 * If type listed in `types` array then it should appear at list ones in some field definition.
 *
 * The schema can either have fields directly at the root level or within segments.
 * If `segments` present, the fields within each segment will be validated.
 *
 * @param {ConsentString} schema - The schema object to be validated.
 * @returns {ConsentString} - The validated schema object.
 */
export const typeValidator = (schema: ConsentString): ConsentString => {
  const typesUsageCount: Record<string, number> = schema.types.reduce(
    (acc : Record<string, number>, typeId : string) => ({
      ...acc,
      [typeId]: 0,
    }),
    {},
  );

  if ('fields' in schema) {
    /**
     * Process Schema with fields on the root level
     */
    validateFields(typesUsageCount, schema.fields);
  } else {
    /**
     * Process segmented schema
     */
    for (const segment of schema.segments) {
      validateFields(typesUsageCount, segment.fields, segment.name);
    }
  }

  checkUnusedTypes(typesUsageCount);

  return schema;
};
