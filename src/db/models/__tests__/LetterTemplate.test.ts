import LetterTemplate from '@db/models/LetterTemplate.ts';
import AdvocacyGroup from '@db/models/AdvocacyGroup.ts';
import Campaign from '@db/models/Campaign.ts';

describe('LetterTemplate Model', () => {
  let advocacyGroup: AdvocacyGroup;
  let campaign: Campaign;

  beforeAll(async () => {
    advocacyGroup = await AdvocacyGroup.create({
      name: 'Advocacy Group',
      mainContact: 'Jane Doe',
      email: 'jane.doe@example.com',
    });

    campaign = await Campaign.create({
      name: 'Campaign Example',
      campaignText: { text: 'This is a campaign text' },
      campaignAssets: { image: 'image.png' },
      politistatsTemplate: { template: 'template_data' },
      advocacyGroupId: advocacyGroup.id,
    });
  });

  afterAll(async () => {
    await AdvocacyGroup.destroy({ where: {} });
    await Campaign.destroy({ where: {} });
  });

  const createLetterTemplateWithFK = async () => {
    return LetterTemplate.create({
      campaignId: campaign.id,
      name: 'Template Name',
      subject: 'Template Subject',
      html: '<p>Template Content</p>',
      mergeVariables: { from: 'sender_address', to: 'receiver_address' },
    });
  };

  const createLetterTemplate = async () => {
    return LetterTemplate.create({
      name: 'Template Name',
      subject: 'Template Subject',
      html: '<p>Template Content</p>',
      mergeVariables: { from: 'sender_address', to: 'receiver_address' },
    });
  };

  test('should create a new LetterTemplate', async () => {
    const letterTemplate = await createLetterTemplateWithFK();

    expect(letterTemplate.id).toBeGreaterThanOrEqual(0);
    expect(letterTemplate.campaignId).toBe(campaign.id);
    expect(letterTemplate.name).toBe('Template Name');
    expect(letterTemplate.subject).toBe('Template Subject');
    expect(letterTemplate.html).toBe('<p>Template Content</p>');
    expect(letterTemplate.mergeVariables).toEqual({
      from: 'sender_address',
      to: 'receiver_address',
    });
  });

  test('should create a new LetterTemplate with only required columns', async () => {
    const letterTemplate = await createLetterTemplate();

    expect(letterTemplate.id).toBeGreaterThanOrEqual(0);
    expect(letterTemplate.name).toBe('Template Name');
    expect(letterTemplate.subject).toBe('Template Subject');
    expect(letterTemplate.html).toBe('<p>Template Content</p>');
    expect(letterTemplate.mergeVariables).toEqual({
      from: 'sender_address',
      to: 'receiver_address',
    });
  });

  test('should not allow creation without required field, name', async () => {
    await expect(
      LetterTemplate.create({
        subject: 'Template Subject',
        html: '<p>Template Content</p>',
        mergeVariables: { from: 'sender_address', to: 'receiver_address' },
      }),
    ).rejects.toThrow();
  });

  test('should not allow creation without required field, subject', async () => {
    await expect(
      LetterTemplate.create({
        name: 'Template Name',
        html: '<p>Template Content</p>',
        mergeVariables: { from: 'sender_address', to: 'receiver_address' },
      }),
    ).rejects.toThrow();
  });

  test('should find a LetterTemplate by ID', async () => {
    const letterTemplate = await createLetterTemplate();
    const found = await LetterTemplate.findByPk(letterTemplate.id);

    expect(found).toBeDefined();
    expect(found?.name).toBe('Template Name');
  });

  test('should update a LetterTemplate', async () => {
    const letterTemplate = await createLetterTemplate();
    await letterTemplate.update({
      name: 'Updated Name',
      subject: 'Updated Subject',
      html: '<p>Updated Content</p>',
      mergeVariables: { from: 'update_from_address', to: 'update_to_address' },
    });
    const updated = await LetterTemplate.findByPk(letterTemplate.id);

    expect(updated?.name).toBe('Updated Name');
    expect(updated?.subject).toBe('Updated Subject');
    expect(updated?.html).toBe('<p>Updated Content</p>');
    expect(updated?.mergeVariables).toEqual({
      from: 'update_from_address',
      to: 'update_to_address',
    });
  });

  test('should delete a LetterTemplate', async () => {
    const letterTemplate = await createLetterTemplate();
    await letterTemplate.destroy();
    const found = await LetterTemplate.findByPk(letterTemplate.id);
    expect(found).toBeNull();
  });
});
