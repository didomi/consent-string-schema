import { segmentSchema } from '../src/validation/consent-string-schema';

describe('segmentSchema', () => {
  it('should validate a valid segment schema', () => {
    expect(segmentSchema.parse({
      name: 'Core',
      key: 'core',
      fields: [
        {
          type: 'version',
          description: 'IAB TCF String Specification Version, 6 bits number - 000010 or \'C\' in Base64 for v2',
          key: 'version',
          value: 2
        },
        {
          type: 'date',
          description: 'Epoch time format when TC String was last updated (must be updated any time a value is changed',
          key: 'created'
        }
      ]
    })).toEqual({
      name: 'Core',
      key: 'core',
      fields: [
        {
          type: 'version',
          description: 'IAB TCF String Specification Version, 6 bits number - 000010 or \'C\' in Base64 for v2',
          key: 'version',
          value: 2
        },
        {
          type: 'date',
          description: 'Epoch time format when TC String was last updated (must be updated any time a value is changed',
          key: 'created'
        }
      ]
    });
  });
  it('should validate a valid segment schema with optional field', () => {
    expect(segmentSchema.parse({
      name: 'Vendors Allowed',
      key: 'vendors_allowed',
      optional: true,
      fields: [
        {
          type: 'segment_type',
          description: 'Vendors Allowed segment is 2 which is 010 in binary.',
          key: 'vendors_allowed_segment_type',
          value: 2
        },
        {
          type: 'optimized_array_of_u16_ranges',
          description: 'Vendors Allowed',
          key: 'vendors_allowed'
        }
      ]
    })).toEqual({
      name: 'Vendors Allowed',
      key: 'vendors_allowed',
      optional: true,
      fields: [
        {
          type: 'segment_type',
          description: 'Vendors Allowed segment is 2 which is 010 in binary.',
          key: 'vendors_allowed_segment_type',
          value: 2
        },
        {
          type: 'optimized_array_of_u16_ranges',
          description: 'Vendors Allowed',
          key: 'vendors_allowed'
        }
      ]
    });
  });
  it('should throw an error for missing header fields', () => {
    const result = () => {
      segmentSchema.parse({
        name: 'Core',
        fields: [
          {
            type: 'version',
            description: 'IAB TCF String Specification Version, 6 bits number - 000010 or \'C\' in Base64 for v2',
            key: 'version',
            value: 2
          },
          {
            type: 'date',
            description: 'Epoch time format when TC String was last updated (must be updated any time a value is changed',
            key: 'created'
          }
        ]
      });
    }
    expect(result).toThrow('Required')
  });
  it('should throw an error for the empty fields array', () => {
    const result = () => {
      segmentSchema.parse({
        name: 'Core',
        key: 'core',
        fields: []
      });
    }
    expect(result).toThrow('Array must contain at least 1 element(s)')
  });
});
