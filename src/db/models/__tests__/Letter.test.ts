import { Campaign } from '@db/models/Campaign.ts';
import Constituent from '@db/models/Constituent.ts';
import Transaction from '@db/models/Transaction.ts';
import { LetterType, LetterTypeEnum } from '@db/models/LetterType.ts';
import { LetterStatus, LetterStatusEnum } from '@db/models/LetterStatus.ts';
import { Letter } from '@db/models/Letter.ts';
import { LetterTemplate } from '@db/models/LetterTemplate.ts';
import { AdvocacyGroup } from '@db/models/AdvocacyGroup.ts';

describe('Letter Model', () => {
  let letterTemplate: LetterTemplate;
  let advocacyGroup: AdvocacyGroup;
  let campaign: Campaign;
  let constituent: Constituent;
  let transaction: Transaction;
  let letterType: LetterType;
  let letterStatus: LetterStatus;

  beforeAll(async () => {
    letterTemplate = await LetterTemplate.create({
      name: 'Template Name',
      subject: 'Template Subject',
      html: '<p>Template Content</p>',
      mergeVariables: {
        from: 'sender_address',
        to: 'receiver_address',
      },
    });

    advocacyGroup = await AdvocacyGroup.create({
      name: 'Green Team',
      mainContact: 'John Doe',
      email: 'unique_email_123@gmail.com',
    });

    campaign = await Campaign.create({
      name: 'Campaign Example',
      campaignText: { text: 'This is a campaign text' },
      campaignAssets: { image: 'image.png' },
      politistatsTemplate: { template: 'template_data' },
      letterTemplateId: letterTemplate.id,
      advocacyGroupId: advocacyGroup.id,
    });

    constituent = await Constituent.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '123-456-7890',
      addressLine1: '123 Main St',
      city: 'Somewhere',
      state: 'CA',
      zipCode: '95814',
      password: 'hashed_password_example',
    });

    transaction = await Transaction.create({
      stripeId: 'cus_1234567890abcdefg',
      amount: 100,
      statusId: 'SUCEEDED',
      constituentId: constituent.id,
    });

    letterType = await LetterType.create({
      type: LetterTypeEnum.EMAIL,
    });

    letterStatus = await LetterStatus.create({
      status: LetterStatusEnum.SENT,
    });
  });

  afterAll(async () => {
    await LetterType.destroy({ where: { id: letterType.id } });
    await LetterStatus.destroy({ where: { id: letterStatus.id } });
    await Constituent.destroy({ where: { id: constituent.id } });
    await Transaction.destroy({ where: { id: transaction.id as number } });
    await LetterTemplate.destroy({ where: { id: letterTemplate.id } });
    await AdvocacyGroup.destroy({ where: { id: advocacyGroup.id } });
    await Campaign.destroy({ where: { id: campaign.id } });
  });

  const createLetter = async () => {
    return Letter.create({
      campaignId: campaign.id,
      transactionId: transaction.id as number,
      constituentId: constituent.id,
      letterTypeId: letterType.id,
      letterStatusId: letterStatus.id,
      html: '<p>Hello, World!</p>',
      mergeVariables: { firstName: 'John', lastName: 'Doe' },
    });
  };

  test('should create a new Letter', async () => {
    const letter = await createLetter();

    expect(letter.id).toBeDefined();
    expect(letter.campaignId).toBe(campaign.id);
    expect(letter.transactionId).toBe(transaction.id);
    expect(letter.constituentId).toBe(constituent.id);
    expect(letter.letterTypeId).toBe(letterType.id);
    expect(letter.letterStatusId).toBe(letterStatus.id);
    expect(letter.html).toBe('<p>Hello, World!</p>');
    expect(letter.mergeVariables).toEqual({
      firstName: 'John',
      lastName: 'Doe',
    });
  });

  test('should find a Letter by ID', async () => {
    const letter = await createLetter();
    const found = await Letter.findByPk(letter.id);

    expect(found).toBeDefined();
    expect(found).not.toBeNull();
    expect(found?.html).toBe('<p>Hello, World!</p>');
    expect(found?.mergeVariables).toEqual({
      firstName: 'John',
      lastName: 'Doe',
    });
  });

  test('should update a Letter', async () => {
    const letter = await createLetter();
    await letter.update({
      html: '<p>Goodbye World.</p>',
      mergeVariables: { firstName: 'Jane', lastName: 'Buck' },
    });
    const updated = await Letter.findByPk(letter.id);

    expect(updated?.html).toBe('<p>Goodbye World.</p>');
    expect(updated?.mergeVariables).toEqual({
      firstName: 'Jane',
      lastName: 'Buck',
    });
  });

  test('should not allow creation with missing foreign key campaign id', async () => {
    await expect(
      Letter.create({
        // Missing Campaign key
        transactionId: transaction.id as number,
        constituentId: constituent.id,
        letterTypeId: letterType.id,
        letterStatusId: letterStatus.id,
        html: '<p>Missing required Campaign Value</p>',
        mergeVariables: { firstName: 'Missing', lastName: 'FK' },
      }),
    ).rejects.toThrow();
  });

  test('should not allow creation with missing foreign key letter type id', async () => {
    await expect(
      Letter.create({
        campaignId: campaign.id,
        transactionId: transaction.id as number,
        constituentId: constituent.id,
        // Missing Letter Type key
        letterStatusId: letterStatus.id,
        html: '<p>Missing required Letter Type Value</p>',
        mergeVariables: { firstName: 'Missing', lastName: 'FK' },
      }),
    ).rejects.toThrow();
  });

  test('should not allow creation with missing foreign key letter status id', async () => {
    await expect(
      Letter.create({
        campaignId: campaign.id,
        transactionId: transaction.id as number,
        constituentId: constituent.id,
        letterTypeId: letterType.id,
        // Missing Letter Status key
        html: '<p>Missing required Letter Status Value</p>',
        mergeVariables: { firstName: 'Missing', lastName: 'FK' },
      }),
    ).rejects.toThrow();
  });

  test('should delete a Letter', async () => {
    const letter = await createLetter();
    await letter.destroy();
    const found = await Letter.findByPk(letter.id);
    expect(found).toBeNull();
  });
});
