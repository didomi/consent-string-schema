import { checkUnusedTypes, typeValidator, validateFields, validateTypeUsage } from '../src/validation/type-validator';
import { didomiConsentStringSchemaMock, iabTcfConsentStringMock } from './consent-string-schema-mocks';
import { Fields } from '../src/validation/consent-string-schema';

describe('validateTypeUsage', () => {
  it('should calculate correct usage of the type', () => {
    const typesUsageCount: Record<string, number> = didomiConsentStringSchemaMock.types.reduce(
      (acc: Record<string, number>, typeId: string) => ({
        ...acc,
        [typeId]: 0,
      }),
      {},
    );
    expect(typesUsageCount['version']).toEqual(0);
    expect(typesUsageCount['uuid']).toEqual(0);
    expect(typesUsageCount['date']).toEqual(0);
    expect(typesUsageCount['u16']).toEqual(0);
    expect(typesUsageCount['enabled_disabled_ids']).toEqual(0);
    expect(typesUsageCount['bit_field_2_bits']).toEqual(0);
    expect(typesUsageCount['ranges_u16']).toEqual(0);
    expect(typesUsageCount['ranges_fibonacci']).toEqual(0);

    validateTypeUsage(typesUsageCount, 'version', 'version', '');
    validateTypeUsage(typesUsageCount, 'uuid', 'uuid', '');
    validateTypeUsage(typesUsageCount, 'date', 'date', '');
    validateTypeUsage(typesUsageCount, 'u16', 'u16', '');
    validateTypeUsage(typesUsageCount, 'enabled_disabled_ids', 'enabled_disabled_ids', '');
    validateTypeUsage(typesUsageCount, 'bit_field_2_bits', 'bit_field_2_bits', '');
    validateTypeUsage(typesUsageCount, 'ranges_u16', 'ranges_u16', '');
    validateTypeUsage(typesUsageCount, 'ranges_fibonacci', 'ranges_fibonacci', '');

    expect(typesUsageCount['version']).toEqual(1);
    expect(typesUsageCount['uuid']).toEqual(1);
    expect(typesUsageCount['date']).toEqual(1);
    expect(typesUsageCount['u16']).toEqual(1);
    expect(typesUsageCount['enabled_disabled_ids']).toEqual(1);
    expect(typesUsageCount['bit_field_2_bits']).toEqual(1);
    expect(typesUsageCount['ranges_u16']).toEqual(1);
    expect(typesUsageCount['ranges_fibonacci']).toEqual(1);

    validateTypeUsage(typesUsageCount, 'bit_field_2_bits', 'bit_field_2_bits', '');
    expect(typesUsageCount['bit_field_2_bits']).toEqual(2);
  });


  it('should throw an error if the type is not listed in the types array', () => {
    const typesUsageCount: Record<string, number> = didomiConsentStringSchemaMock.types.reduce(
      (acc: Record<string, number>, typeId: string) => ({
        ...acc,
        [typeId]: 0,
      }),
      {},
    );

    expect(() => validateTypeUsage(typesUsageCount, 'non_existent_type', 'non_existent_type', 'core'))
      .toThrowError('Type "non_existent_type" must be listed in the types array of the schema. Path: [core.non_existent_type]');
  });
});

describe('validateFields', () => {
  it('should validate the fields of a segment', () => {
    const typesUsageCount: Record<string, number> = didomiConsentStringSchemaMock.types.reduce(
      (acc: Record<string, number>, typeId: string) => ({
        ...acc,
        [typeId]: 0,
      }),
      {},
    );
    validateFields(typesUsageCount, didomiConsentStringSchemaMock.fields as Fields, 'core');

    expect(typesUsageCount['version']).toEqual(1);
    expect(typesUsageCount['uuid']).toEqual(1);
    expect(typesUsageCount['date']).toEqual(3);
    expect(typesUsageCount['u16']).toEqual(1);
    expect(typesUsageCount['enabled_disabled_ids']).toEqual(4);
    expect(typesUsageCount['bit_field_2_bits']).toEqual(4);
    expect(typesUsageCount['ranges_u16']).toEqual(4);
    expect(typesUsageCount['ranges_fibonacci']).toEqual(4);

  });

  it('should throw an error if the type is not listed in the types array', () => {
    const typesUsageCount: Record<string, number> = didomiConsentStringSchemaMock.types.reduce(
      (acc: Record<string, number>, typeId: string) => ({
        ...acc,
        [typeId]: 0,
      }),
      {},
    );

    const incorrectFields = [
      ...didomiConsentStringSchemaMock.fields as Fields,
      {
        type: 'non_existent_type',
        key: 'non_existent_type',
        description: 'non_existent_type description',
      }
    ];

    expect(() => validateFields(typesUsageCount, incorrectFields as Fields, 'core'))
      .toThrowError('Type "non_existent_type" must be listed in the types array of the schema. Path: [core.non_existent_type]');
  });
});

describe('checkUnusedTypes', () => {
  it('should throw an error if a type is used more than once', () => {
    const typesUsageCount: Record<string, number> = didomiConsentStringSchemaMock.types.reduce(
      (acc: Record<string, number>, typeId: string) => ({
        ...acc,
        [typeId]: 0,
      }),
      {},
    );
    validateTypeUsage(typesUsageCount, 'date', 'date', '');
    validateTypeUsage(typesUsageCount, 'u16', 'u16', '');
    validateTypeUsage(typesUsageCount, 'enabled_disabled_ids', 'enabled_disabled_ids', '');
    validateTypeUsage(typesUsageCount, 'bit_field_2_bits', 'bit_field_2_bits', '');
    validateTypeUsage(typesUsageCount, 'ranges_u16', 'ranges_u16', '');
    validateTypeUsage(typesUsageCount, 'ranges_fibonacci', 'ranges_fibonacci', '');

    expect(() => checkUnusedTypes(typesUsageCount))
      .toThrowError('All types from types object must be used in fields. There is list of unused types: uuid, version');

  });
});

describe('typeValidator', () => {
  it('should validate Didomi Consent String', () => {
    expect(typeValidator(didomiConsentStringSchemaMock as never)).toEqual(didomiConsentStringSchemaMock);
  });
  it('should validate IAB TCF Consent String', () => {
    expect(typeValidator(iabTcfConsentStringMock as never)).toEqual(iabTcfConsentStringMock);
  });
});
