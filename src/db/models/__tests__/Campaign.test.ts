import Campaign from '@db/models/Campaign.ts';
import LetterTemplate from '@db/models/LetterTemplate.ts';
import AdvocacyGroup from '@db/models/AdvocacyGroup.ts';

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
    await LetterTemplate.destroy({ where: {} });
    await AdvocacyGroup.destroy({ where: {} });
  });

  const createCampaignWithFK = async () => {
    return Campaign.create({
      name: 'Campaign Example',
      campaignText: { text: 'This is a campaign text' },
      campaignAssets: { image: 'image.png' },
      politistatsTemplate: { template: 'template_data' },
      letterTemplateId: letterTemplate.id,
      advocacyGroupId: advocacyGroup.id,
    });
  };

  const createCampaign = async () => {
    return Campaign.create({
      name: 'Campaign Example',
      campaignText: { text: 'This is a campaign text' },
      campaignAssets: { image: 'image.png' },
      politistatsTemplate: { template: 'template_data' },
    });
  };

  test('should create a new Campaign', async () => {
    const campaign = await createCampaignWithFK();

    expect(campaign.id).toBeDefined();
    expect(campaign.name).toBe('Campaign Example');
    expect(campaign.campaignText).toEqual({ text: 'This is a campaign text' });
    expect(campaign.campaignAssets).toEqual({ image: 'image.png' });
    expect(campaign.politistatsTemplate).toEqual({ template: 'template_data' });
    expect(campaign.letterTemplateId).toBe(letterTemplate.id);
    expect(campaign.advocacyGroupId).toBe(advocacyGroup.id);
  });

  test('should create a new Campaign with only required columns', async () => {
    const campaign = await createCampaign();

    expect(campaign.id).toBeDefined();
    expect(campaign.name).toBe('Campaign Example');
    expect(campaign.campaignText).toEqual({ text: 'This is a campaign text' });
    expect(campaign.campaignAssets).toEqual({ image: 'image.png' });
    expect(campaign.politistatsTemplate).toEqual({ template: 'template_data' });
  });

  test('should not allow creation without required field, name', async () => {
    await expect(
      Campaign.create({
        campaignText: { text: 'Missing Name' },
        campaignAssets: { image: 'image.png' },
        politistatsTemplate: { template: 'data' },
      }),
    ).rejects.toThrow();
  });

  test('should find a Campaign by ID', async () => {
    const campaign = await createCampaign();
    const found = await Campaign.findByPk(campaign.id);

    expect(found).toBeDefined();
    expect(found?.name).toBe('Campaign Example');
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
