import LetterStatus from '@db/models/LetterStatus.ts';

describe('LetterStatus Model', () => {
    test('should create a new LetterStatus', async () => {
        const letterStatus = await LetterStatus.create({ status: 'SENT' });
        expect(letterStatus.id).toBeDefined();
        expect(letterStatus.status).toBe('SENT');
    });

    test('should find a LetterStatus by ID', async () => {
        const letterStatus = await LetterStatus.create({ status: 'UNSENT' });
        const found = await LetterStatus.findByPk(letterStatus.id);
        expect(found).toBeDefined();
        expect(found?.status).toBe('UNSENT');
    });

    test('should update a LetterStatus', async () => {
        const letterStatus = await LetterStatus.create({ status: 'UNDELIVERABLE' });
        await letterStatus.update({ status: 'SENT' });
        const updated = await LetterStatus.findByPk(letterStatus.id);
        expect(updated?.status).toBe('SENT');
    });

    test('should delete a LetterStatus', async () => {
        const letterStatus = await LetterStatus.create({ status: 'SENT' });
        await letterStatus.destroy();
        const found = await LetterStatus.findByPk(letterStatus.id);
        expect(found).toBeNull();
    });

    test('should not allow invalid status', async () => {
        await expect(LetterStatus.create({ status: 'INVALID_STATUS' })).rejects.toThrow();
    });
});
