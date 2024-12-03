import { LetterStatus, LetterStatusEnum } from '@db/models/LetterStatus.ts';

describe('LetterStatus Model', () => {
  test('should create a new LetterStatus', async () => {
    const letterStatus = await LetterStatus.create({
      status: LetterStatusEnum.SENT,
    });
    expect(letterStatus.id).toBeDefined();
    expect(letterStatus.status).toBe('SENT');
  });

  test('should find a LetterStatus by ID', async () => {
    const letterStatus = await LetterStatus.create({
      status: LetterStatusEnum.UNSENT,
    });
    const found = await LetterStatus.findByPk(letterStatus.id);
    expect(found).toBeDefined();
    expect(found?.status).toBe('UNSENT');
  });

  test('should update a LetterStatus', async () => {
    const letterStatus = await LetterStatus.create({
      status: LetterStatusEnum.UNDELIVERABLE,
    });
    expect(letterStatus.status).toBe('UNDELIVERABLE');
    await letterStatus.update({ status: LetterStatusEnum.SENT });
    const updated = await LetterStatus.findByPk(letterStatus.id);
    expect(updated?.status).toBe('SENT');
  });

  test('should delete a LetterStatus', async () => {
    const letterStatus = await LetterStatus.create({
      status: LetterStatusEnum.UNDELIVERABLE,
    });
    await letterStatus.destroy();
    const found = await LetterStatus.findByPk(letterStatus.id);
    expect(found).toBeNull();
  });

  test('should not allow invalid status', async () => {
    await expect(
      LetterStatus.create({ status: 'INVALID_STATUS' }),
    ).rejects.toThrow();
  });
});
