import { Campaign } from '@db/models/Campaign.ts';
import { LetterTemplate } from '@db/models/LetterTemplate.ts';
import { AdvocacyGroup } from '@db/models/AdvocacyGroup.ts';

describe('Campaign Model', () => {
  let letterTemplate: LetterTemplate;
  let advocacyGroup: AdvocacyGroup;

  beforeAll(async () => {
    letterTemplate = await LetterTemplate.create({
      name: 'Template Name',
      subject: 'Template Subject',
      html: '<p>Template Content</p>',
      mergeVariables: { from: 'sender_address', to: 'receiver_address' },
    });

    advocacyGroup = await AdvocacyGroup.create({
      name: 'Advocacy Group',
      mainContact: 'Jane Doe',
      email: 'jane.doe@example.com',
    });
  });

  afterAll(async () => {
    await LetterTemplate.destroy({ where: { id: letterTemplate.id } });
    await AdvocacyGroup.destroy({ where: { id: advocacyGroup.id } });
  });

  const createCampaign = async () => {
    return Campaign.create({
      name: 'Campaign Example',
      campaignText: { text: 'This is a campaign text' },
      campaignAssets: { image: 'image.png' },
      politistatsTemplate: { template: 'template_data' },
      letterTemplateId: letterTemplate.id,
      advocacyGroupId: advocacyGroup.id,
    });
  };

  test('should create a new Campaign', async () => {
    const campaign = await createCampaign();

    expect(campaign.id).toBeGreaterThanOrEqual(0);
    expect(campaign.name).toBe('Campaign Example');
    expect(campaign.campaignText).toEqual({ text: 'This is a campaign text' });
    expect(campaign.campaignAssets).toEqual({ image: 'image.png' });
    expect(campaign.politistatsTemplate).toEqual({ template: 'template_data' });
    expect(campaign.letterTemplateId).toBe(letterTemplate.id);
    expect(campaign.advocacyGroupId).toBe(advocacyGroup.id);
  });

  test('should fail to create Campaign without required fields', async () => {
    await expect(
      Campaign.create({
        name: 'Campaign Example',
        campaignText: { text: 'This is a campaign text' },
        campaignAssets: { image: 'image.png' },
        politistatsTemplate: { template: 'template_data' },
        // Missing letterTemplateId and advocacyGroupId
      }),
    ).rejects.toThrow();
  });

  test('should find a Campaign by ID and have it associate with LetterTemplate', async () => {
    const campaign = await createCampaign();
    const found = await Campaign.findOne({
      where: {
        id: campaign.id,
        letterTemplateId: letterTemplate.id,
      },
    });

    expect(found).toBeDefined();
    expect(found?.id).toBeGreaterThanOrEqual(0);
    expect(found?.name).toBe('Campaign Example');
    expect(found?.campaignText).toEqual({ text: 'This is a campaign text' });
    expect(found?.campaignAssets).toEqual({ image: 'image.png' });
    expect(found?.politistatsTemplate).toEqual({ template: 'template_data' });
    expect(found?.letterTemplateId).toBe(letterTemplate.id);
    expect(found?.advocacyGroupId).toBe(advocacyGroup.id);
  });

  test('should update a Campaign', async () => {
    const campaign = await createCampaign();
    await campaign.update({
      campaignText: { text: 'Updated campaign text' },
      campaignAssets: { image: 'updated_image.png' },
      politistatsTemplate: { template: 'updated_data' },
    });
    const updated = await Campaign.findByPk(campaign.id);

    expect(updated?.campaignText).toEqual({ text: 'Updated campaign text' });
    expect(updated?.campaignAssets).toEqual({ image: 'updated_image.png' });
    expect(updated?.politistatsTemplate).toEqual({ template: 'updated_data' });
  });

  test('should delete a Campaign', async () => {
    const campaign = await createCampaign();
    await campaign.destroy();
    const found = await Campaign.findByPk(campaign.id);
    expect(found).toBeNull();
  });
});
