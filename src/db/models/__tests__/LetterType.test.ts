import { LetterType, LetterTypeEnum } from '@db/models/LetterType.ts';

describe('LetterType Model', () => {
  test('should create a LetterType', async () => {
    const letterType = await LetterType.create({ type: LetterTypeEnum.EMAIL });
    expect(letterType).toBeDefined();
    expect(letterType.id).toBeDefined();
    expect(letterType.type).toBe('EMAIL');
  });

  test('should find a LetterType by ID', async () => {
    const letterType = await LetterType.create({
      type: LetterTypeEnum.SNAIL_MAIL,
    });
    const found = await LetterType.findByPk(letterType.id);
    expect(found).toBeDefined();
    expect(found?.type).toBe('SNAIL_MAIL');
  });

  test('should update a LetterType', async () => {
    const letterType = await LetterType.create({ type: LetterTypeEnum.EMAIL });
    expect(letterType.type).toBe('EMAIL');
    await letterType.update({ type: LetterTypeEnum.SNAIL_MAIL });
    const updated = await LetterType.findByPk(letterType.id);
    expect(updated?.type).toBe('SNAIL_MAIL');
  });

  test('should delete a LetterType', async () => {
    const letterType = await LetterType.create({
      type: LetterTypeEnum.SNAIL_MAIL,
    });
    await letterType.destroy();
    const found = await LetterType.findByPk(letterType.id);
    expect(found).toBeNull();
  });

  test('should not allow invalid status', async () => {
    await expect(LetterType.create({ type: 'INVALID_TYPE' })).rejects.toThrow();
  });
});
