import type { ConsentString, Fields } from './consent-string-schema';

/**
 * Updates the key usage count for the given fields.
 * This function iterates over the provided fields and increments the count for each field key in the `keyUsageCount` record.
 *
 * @param keyUsageCount - An object that maintains the count of how many times each key has been encountered.
 * @param fields - An array of field objects, each containing a key. The function updates keyUsageCount based on the keys in this fields array.
 */
export const recordKeyUsage = (keyUsageCount: Record<string, number>, fields: Fields) => {
  for (const field of fields) {
    keyUsageCount[field.key] = (keyUsageCount[field.key] || 0) + 1;
  }
}

/**
 * Checks if the keys in the provided record are unique by analyzing their usage counts.
 * Throws an error if any key is found to be used more than once.
 *
 * @param  keyUsageCount - An object where keys are the names of keys being tracked
 *  and values are the counts of how many times each key is used.
 *
 * @throws {Error} If any key is used more than once. The error message will include a list of non-unique keys.
 */
export const checkKeyUsage = (keyUsageCount: Record<string, number>) => {
  const notUniqueKeys = Object.keys(keyUsageCount).filter(type => keyUsageCount[type] > 1);
  if (notUniqueKeys.length > 0) {
    throw new Error(`All keys must be unique. There is the list of not unique keys: ${notUniqueKeys.join(', ')}`);
  }
}

/**
 * Function that validates the usage of keys within a given consent string schema. It ensures that keys are unique.
 *
 * @param schema - The consent string schema that contains either fields directly or segments with fields.
 * @returns  - The validated consent string schema.
 *
 * @throws {Error} If any key used several times in the schema
 */
export const keyValidator = (schema: ConsentString): ConsentString => {
  const keyUsageCount: Record<string, number> = {};

  if ('fields' in schema) {
    /**
     * Process Schema with fields on the root level
     */
    recordKeyUsage(keyUsageCount, schema.fields);
  } else {
    /**
     * Process segmented schema
     */
    for (const segment of schema.segments) {
      recordKeyUsage(keyUsageCount, segment.fields);
    }
  }

  checkKeyUsage(keyUsageCount);

  return schema;
};
