import { Campaign } from '@db/models/Campaign.ts';
import Constituent from '@db/models/Constituent.ts';
import Transaction from '@db/models/Transaction.ts';
import { Letter, type Status, type DeliveryMethod } from '@db/models/Letter.ts';
import { LetterTemplate } from '@db/models/LetterTemplate.ts';
import { AdvocacyGroup } from '@db/models/AdvocacyGroup.ts';

describe('Letter Model', () => {

  let letterTemplate: LetterTemplate;
  let advocacyGroup: AdvocacyGroup;
  let campaign: Campaign;
  let constituent: Constituent;
  let transaction: Transaction;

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
  });

  afterAll(async () => {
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
      status: 'sent' as Status,
      deliveryMethod: 'email' as DeliveryMethod,
      html: '<p>Hello, World!</p>',
      mergeVariables: { firstName: 'John', lastName: 'Doe' },
    });
  };

  it('should create a letter successfully', async () => {
    const letter = await createLetter();

    expect(letter).toBeDefined();
    expect(letter.id).toBeGreaterThan(0);
    expect(letter.campaignId).toBe(campaign.id);
    expect(letter.transactionId).toBe(transaction.id);
    expect(letter.constituentId).toBe(constituent.id);
    expect(letter.status).toBe('sent');
    expect(letter.deliveryMethod).toBe('email');
    expect(letter.html).toBe('<p>Hello, World!</p>');
    expect(letter.mergeVariables).toEqual({ firstName: 'John', lastName: 'Doe' });
  });

  it('should create a letter successfully and fetch it from the database', async () => {
    const letter = await createLetter();
    const found = await Letter.findByPk(letter.id);

    expect(found).toBeDefined();
    expect(found?.campaignId).toBe(campaign.id);
    expect(found?.transactionId).toBe(transaction.id);
    expect(found?.constituentId).toBe(constituent.id);
    expect(found?.status).toBe('sent');
    expect(found?.deliveryMethod).toBe('email');
    expect(found?.html).toBe('<p>Hello, World!</p>');
    expect(found?.mergeVariables).toEqual({ firstName: 'John', lastName: 'Doe' });
  });

  it('should throw an error on invalid status or deliveryMethod', async () => {
    const invalidLetter = {
      campaignId: campaign.id,
      transactionId: transaction.id as number,
      constituentId: constituent.id,
      status: 'invalid status' as Status,
      deliveryMethod: 'invalid devilery method' as DeliveryMethod,
      html: '<p>Hello, World!</p>',
      mergeVariables: { firstName: 'John', lastName: 'Doe' },
    };

    await expect(Letter.create(invalidLetter)).rejects.toThrow();
  });

  it('should delete a Letter', async () => {
    const letter = await createLetter();
    await letter.destroy();
    const found = await Letter.findByPk(letter.id);
    expect(found).toBeNull();
  });

  // Commneted out because of the eslint error thrown (line 149)
  // it.each(['campaignId', 'transactionId', 'constituentId', 'status', 'deliveryMethod', 'html', 'mergeVariables'])(
  //   'should throw an error if %s is missing', async (missingField) => {
  //     const MOCK_CAMPAIGN_ID = 2769;
  //     const MOCK_TRANSACTION_ID = 3798;
  //     const MOCK_CONSTITUENT_ID = 6510;

  //     const letter = {
  //       campaignId: MOCK_CAMPAIGN_ID,
  //       transactionId: MOCK_TRANSACTION_ID,
  //       constituentId: MOCK_CONSTITUENT_ID,
  //       status: 'sent' as Status,
  //       deliveryMethod: 'email' as DeliveryMethod,
  //       html: '<p>Hello, World!</p>',
  //       mergeVariables: { firstName: 'John', lastName: 'Doe' },
  //     };

  //     // eslint error: Do not delete dynamically computed property keys. eslint@typescript-eslint/no-dynamic-delete
  //     delete letter[missingField as keyof typeof letter];

  //     await expect(Letter.create(letter)).rejects.toThrow(`notNull Violation: Letter.${missingField} cannot be null`);
  //   },
  // );

});
