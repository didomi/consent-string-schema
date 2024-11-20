export const fieldsSchemaMock = [
  {
    type: 'version',
    description: 'Didomi Consent String Specification Version, 6 bits number - 000010 or \'C\' in Base64 for v2',
    key: 'version',
    value: 2,
  },
  {
    type: 'uuid',
    description: 'User ID (UUID)',
    key: 'user_id',
  },
  {
    type: 'date',
    description: 'UTC epoch time format when the Consent String was initially created',
    key: 'created',
  },
  {
    type: 'date',
    description: 'UTC epoch time format when the Consent String was last time updated',
    key: 'updated',
  },
  {
    type: 'u16',
    description: 'Regulation ID that was used to encode user status',
    key: 'regulation_id',
  },
  {
    type: 'date',
    description: 'Last sync date',
    key: 'sync',
    optional: true,
  },
  {
    type: 'enabled_disabled_ids',
    description: 'User Status for purposes opt-in',
    key: 'purposes',
    variants: [
      'bit_field_2_bits',
      'ranges_u16',
      'ranges_fibonacci',
    ],
  },
  {
    type: 'enabled_disabled_ids',
    description: 'User Status for purposes opt-out',
    key: 'purposes_li',
    variants: [
      'bit_field_2_bits',
      'ranges_u16',
      'ranges_fibonacci',
    ],
  },
  {
    type: 'enabled_disabled_ids',
    description: 'User Status for vendors opt-in',
    key: 'vendors',
    variants: [
      'bit_field_2_bits',
      'ranges_u16',
      'ranges_fibonacci',
    ],
  },
  {
    type: 'enabled_disabled_ids',
    description: 'User Status for vendors opt-out',
    key: 'vendors_li',
    variants: [
      'bit_field_2_bits',
      'ranges_u16',
      'ranges_fibonacci',
    ],
  },
];

export const didomiConsentStringTestsMock = [
  {
    description: 'Didomi Consent String V2',
    encoded: 'CGHWv4UYba5-dZnABdKu__D6iWHsD6iWHsAAKn2J57YEACKUqIAEUpVAAAIixwAACIsY',
    decoded: {
      consent_string_type: 'didomi_consent_string',
      specification_version: 2,
      user_id: '1875afe1-461b-6b9f-9d66-700174abbffc',
      created: '2023-04-12T18:10:00.000Z',
      updated: '2023-04-12T18:10:00.000Z',
      regulation_id: 10,
      sync: '2023-05-24T18:10:00.000Z',
      vendors: {
        enabled: [
          128,
          129,
          130,
          131,
          132,
        ],
        disabled: [],
      },
      purposes: {
        enabled: [
          1,
          2,
          6,
          7,
          8,
        ],
        disabled: [
          3,
          4,
        ],
      },
      vendors_li: {
        enabled: [
          128,
          129,
          130,
          131,
          132,
        ],
        disabled: [],
      },
      purposes_li: {
        enabled: [
          1,
          2,
          6,
          7,
          8,
        ],
        disabled: [
          3,
          4,
        ],
      },
    },
  },
];

export const didomiConsentStringSchemaMock = {
  consent_string_type: 'didomi_consent_string',
  specification_version: 2,
  tests: didomiConsentStringTestsMock,
  types: [
    'uuid',
    'date',
    'u16',
    'enabled_disabled_ids',
    'bit_field_2_bits',
    'ranges_u16',
    'ranges_fibonacci',
    'version',
  ],
  fields: fieldsSchemaMock,
};

export const segmentsSchemaMock = [
  {
    name: 'Core',
    key: 'core',
    fields: [
      {
        type: 'version',
        description: 'IAB TCF String Specification Version, 6 bits number - 000010 or \'C\' in Base64 for v2',
        key: 'version',
        value: 2,
      },
      {
        type: 'date',
        description: 'Epoch time format when TC String was last updated (must be updated any time a value is changed',
        key: 'created',
      },
      {
        type: 'date',
        description: 'Epoch time format when TC String was last updated (must be updated any time a value is changed',
        key: 'last_updated',
      },
      {
        type: 'u12',
        description: 'Consent Management Platform ID that last updated the TC String',
        key: 'cmp_id',
      },
      {
        type: 'u12',
        description: 'Consent Management Platform version of the CMP that last updated this TC String',
        key: 'cmp_version',
      },
      {
        type: 'u6',
        description: 'CMP Screen number at which consent was given for a user with the CMP that last updated this TC String',
        key: 'consent_screen',
      },
      {
        type: 'string',
        description: 'Two-letter ISO 639-1 language code in which the CMP UI was presented',
        key: 'consent_language',
        size: 12,
      },
      {
        type: 'u12',
        description: 'Number corresponds to GVL vendorListVersion',
        key: 'vendor_list_version',
      },
      {
        type: 'u6',
        description: 'Version of policy used within GVL',
        key: 'tcf_policy_version',
      },
      {
        type: 'u1',
        description: 'This field must always have the value of 1. When a Vendor encounters a TC String with IsServiceSpecific=0 then it is considered invalid.',
        key: 'is_service_specific',
      },
      {
        type: 'u1',
        description: 'Setting this to 1 signals to Vendors that a private CMP has modified standard Stack descriptions and/or their translations and/or that a CMP has modified or supplemented standard Illustrations and/or their translations as allowed by the policy.',
        key: 'use_non_standard_texts',
      },
      {
        type: 'fixed_bit_field',
        description: 'One bit for each Special Feature:1 Opted in and 0 Not opted in',
        key: 'special_feature_opt_ins',
        size: 12,
      },
      {
        type: 'fixed_bit_field',
        description: 'One bit for each Purpose:1 Consent in and 0 No Consent',
        key: 'purposes_consent',
        size: 24,
      },
      {
        type: 'fixed_bit_field',
        description: 'One bit for each Purpose:1 legitimate interest established, and 0 legitimate interest was NOT established or it was established but user exercised their “Right to Object” to the Purpose',
        key: 'purposes_il_transparency',
        size: 24,
      },
      {
        type: 'u1',
        description: '1 - Purpose 1 was NOT disclosed at all. 0 - Purpose 1 was disclosed commonly as consent as expected by the Policies.',
        key: 'purpose_one_treatment',
      },
      {
        type: 'string',
        description: 'The country code of the country that determines legislation of reference. Commonly, this corresponds to the country in which the publisher’s business entity is established. Each letter is encoded as 6 bits, a=0..z=25.',
        key: 'publisher_cc',
        size: 12,
      },
      {
        type: 'optimized_array_of_u16_ranges',
        description: 'Vendors user status for consent legal basis',
        key: 'vendors_consent',
      },
      {
        type: 'optimized_array_of_u16_ranges',
        description: 'Vendors user status for consent LI basis',
        key: 'vendors_li',
      },
      {
        type: 'array_of_attributed_u16_ranges',
        description: 'Publisher Restrictions',
        key: 'publisher_restrictions',
      },
    ],
  },
  {
    name: 'Disclosed Vendors',
    key: 'disclosed_vendors',
    optional: true,
    fields: [
      {
        type: 'segment_type',
        description: 'DisclosedVendors segment is 1 which is 001 in binary.',
        key: 'disclosed_vendors_segment_type',
        value: 1,
      },
      {
        type: 'optimized_array_of_u16_ranges',
        description: 'Vendors Disclosure',
        key: 'disclosed_vendors',
      },
    ],
  },
  {
    name: 'Vendors Allowed',
    key: 'vendors_allowed',
    optional: true,
    fields: [
      {
        type: 'segment_type',
        description: 'Vendors Allowed segment is 2 which is 010 in binary.',
        key: 'vendors_allowed_segment_type',
        value: 2,
      },
      {
        type: 'optimized_array_of_u16_ranges',
        description: 'Vendors Allowed',
        key: 'vendors_allowed',
      },
    ],
  },
  {
    name: 'Publisher Purposes Transparency and Consent',
    key: 'publisher',
    optional: true,
    fields: [
      {
        type: 'segment_type',
        description: 'PublisherTC segment is 3 which is 011 in binary.',
        key: 'publisher_segment_type',
        value: 3,
      },
      {
        type: 'fixed_bit_field',
        description: 'One bit for each Purpose',
        key: 'pub_purposes_consent',
        size: 24,
      },
      {
        type: 'fixed_bit_field',
        description: 'One bit for each Purpose',
        key: 'pub_purposes_li_transparency',
        size: 24,
      },
      {
        type: 'u6',
        description: 'The number of Custom Purposes.',
        key: 'num_custom_purposes',
      },
      {
        type: 'fixed_bit_field',
        description: 'The consent value for each CustomPurposeId from 1 to NumberCustomPurposes',
        key: 'custom_purposes_consent',
        size: '$num_custom_purposes',
      },
      {
        type: 'fixed_bit_field',
        description: 'The legitimate Interest disclosure establishment value for each CustomPurposeId from 1 to NumberCustomPurposes',
        key: 'custom_purposes_li_transparency',
        size: '$num_custom_purposes',
      },
    ],
  },
];

export const iabTcfConsentStringTestsMock = [
  {
    description: 'TCF String V2 - agreed to all with Google vendor',
    encoded: 'CQH-gkAQH-gkAAHABBENBOFgAPAAAELAAAAAF5wAQF5gXnABAXmAAAAA.YAAAAAAAAAAA',
    decoded: {
      consent_string_type: 'iab_tcf_string',
      specification_version: 2,
      segments: {
        core: {
          version: 2,
          created: '2024-11-12T00:10:00.000Z',
          last_updated: '2024-11-12T00:10:00.000Z',
          cmp_id: 7,
          cmp_version: 1,
          consent_screen: 1,
          consent_language: 'EN',
          vendor_list_version: 78,
          tcf_policy_version: 5,
          is_service_specific: 1,
          use_non_standard_texts: 0,
          special_feature_opt_ins: [],
          purposes_consent: [
            1,
            2,
            3,
            4,
          ],
          purposes_il_transparency: [
            2,
            7,
            9,
            10,
          ],
          purpose_one_treatment: 0,
          publisher_cc: 'AA',
          vendors_consent: [
            755,
          ],
          vendors_li: [
            755,
          ],
          publisher_restrictions: [],
        },
        publisher: {
          pub_purposes_consent: [],
          pub_purposes_li_transparency: [],
          num_custom_purposes: 0,
          custom_purposes_consent: [],
          custom_purposes_li_transparency: [],
        },
      },
    },
  },
];

export const iabTcfConsentStringMock = {
  consent_string_type: 'iab_tcf_string',
  specification_version: 2,
  tests: iabTcfConsentStringTestsMock,
  types: [
    'u1',
    'u6',
    'u12',
    'date',
    'string',
    'fixed_bit_field',
    'optimized_array_of_u16_ranges',
    'array_of_attributed_u16_ranges',
    'segment_type',
    'version',
  ],
  segments: segmentsSchemaMock,
};

