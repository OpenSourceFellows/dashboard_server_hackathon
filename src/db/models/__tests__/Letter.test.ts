import Constituent from '@db/models/Constituent.ts';
import Transaction from '@db/models/Transaction.ts';
import LetterType from '@db/models/LetterType.ts';
import LetterStatus from '@db/models/LetterStatus.ts';
import Letter from '@db/models/Letter.ts';

describe('Letter Model', () => {
    let constituent: Constituent;
    let transaction: Transaction;

    let letterType: LetterType;
    let letterStatus: LetterStatus;

    beforeAll(async () => {
        constituent = await Constituent.create({
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            phone: '123-456-7890',
            addressLine1: '123 Main St',
            city: 'Somewhere',
            state: 'CA',
            zipCode: '95814',
            password: 'hashed_password_example'
        });

        transaction = await Transaction.create({
            stripeId: 'cus_1234567890abcdefg',
            amount: 100,
            statusId: 'SUCEEDED',
            constituentId: constituent.id
        });

        letterType = await LetterType.create({
            type: 'EMAIL'
        });

        letterStatus = await LetterStatus.create({
            status: 'SENT'
        });
    });

    afterAll(async () => {
        await Constituent.destroy({ where: { id: constituent.id } });
        await Transaction.destroy({ where: { id: transaction.id } });
        await LetterType.destroy({ where: { id: letterType.id } });
        await LetterStatus.destroy({ where: { id: letterStatus.id } });
    });

    const createLetter = async () => {
        return Letter.create({
            transactionId: transaction.id,
            letterTypeId: letterType.id,
            letterStatusId: letterStatus.id,
            constituentId: constituent.id,
            html: '<p>Hello, World!</ p >',
            mergeVariables: { firstName: 'John', lastName: 'Doe' }
        });
    };

    test('should create a new Letter', async () => {
        const letter = await createLetter();

        expect(letter.id).toBeDefined();
        expect(letter.transactionId).toBe(transaction.id);
        expect(letter.letterTypeId).toBe(letterType.id);
        expect(letter.letterStatusId).toBe(letterStatus.id);
        expect(letter.constituentId).toBe(constituent.id);
        expect(letter.html).toBe('<p>Hello, World!</ p >');
        expect(letter.mergeVariables).toEqual({
            firstName: 'John',
            lastName: 'Doe'
        });
    });

    test('should find a Letter by ID', async () => {
        const letter = await createLetter();
        const found = await Letter.findByPk(letter.id);

        expect(found).toBeDefined();
        expect(found?.html).toBe('<p>Hello, World!</ p >');
        expect(letter.mergeVariables).toEqual({
            firstName: 'John',
            lastName: 'Doe'
        });
    });

    test('should update a Letter', async () => {
        const letter = await createLetter();
        await letter.update({
            html: '<p>Goodbye World.</p>',
            mergeVariables: { firstName: 'Jane', lastName: 'Buck' }
        });
        const updated = await Letter.findByPk(letter.id);

        expect(updated?.html).toBe('<p>Goodbye World.</p>');
        expect(updated?.mergeVariables).toEqual({
            firstName: 'Jane',
            lastName: 'Buck'
        });
    });

    test('should delete a Letter', async () => {
        const letter = await createLetter();
        await letter.destroy();
        const found = await Letter.findByPk(letter.id);
        expect(found).toBeNull();
    });

    test('should not allow creation with invalid foreign keys', async () => {
        await expect(
            Letter.create({
                transactionId: 99999,
                letterTypeId: letterType.id,
                letterStatusId: letterStatus.id,
                constituentId: constituent.id,
                html: '<p>Invalid Transaction</p>',
                mergeVariables: { firstName: 'Invalid', lastName: 'FK' },
            })
        ).rejects.toThrow();
    });

    test('should not allow creation with missing foreign key transaction id', async () => {
        await expect(
            Letter.create({
                letterTypeId: letterType.id,
                letterStatusId: letterStatus.id,
                constituentId: constituent.id,
                html: '<p>Invalid Transaction</p>',
                mergeVariables: { firstName: 'Invalid', lastName: 'FK' },
            })
        ).rejects.toThrow();
    });

    test('should not allow creation with missing foreign key letter type id', async () => {
        await expect(
            Letter.create({
                transactionId: transaction.id,
                letterStatusId: letterStatus.id,
                constituentId: constituent.id,
                html: '<p>Invalid Transaction</p>',
                mergeVariables: { firstName: 'Invalid', lastName: 'FK' },
            })
        ).rejects.toThrow();
    });

    test('should not allow creation with missing foreign key letter status id', async () => {
        await expect(
            Letter.create({
                transactionId: transaction.id,
                letterTypeId: letterType.id,
                constituentId: constituent.id,
                html: '<p>Invalid Transaction</p>',
                mergeVariables: { firstName: 'Invalid', lastName: 'FK' },
            })
        ).rejects.toThrow();
    });

    test('should not allow creation with missing foreign key constituent id', async () => {
        await expect(
            Letter.create({
                transactionId: transaction.id,
                letterTypeId: letterType.id,
                letterStatusId: letterStatus.id,
                html: '<p>Invalid Transaction</p>',
                mergeVariables: { firstName: 'Invalid', lastName: 'FK' },
            })
        ).rejects.toThrow();
    });


});
