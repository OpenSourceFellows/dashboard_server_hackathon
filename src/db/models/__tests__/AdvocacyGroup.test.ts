import { AdvocacyGroup } from '@db/models/AdvocacyGroup.ts';
import { Logger } from '@logger';

describe('AdvocacyGroup Model', () => {
  it('tests creation of model instance of Advocacy Group', async () => {
    const advocacyGroup = await AdvocacyGroup.create({
      name: 'Green Team',
      mainContact: 'John Doe',
      email: 'gogreen@gmail.com',
      type: 'grassroots',
    });

    Logger.warn(advocacyGroup);

    expect(advocacyGroup).toBeInstanceOf(AdvocacyGroup);
    expect(advocacyGroup.id).toBeDefined();
    expect(advocacyGroup.name).toBe('Green Team');
    expect(advocacyGroup.mainContact).toBe('John Doe');
    expect(advocacyGroup.email).toBe('gogreen@gmail.com');
    // expect(advocacyGroup.type).toBe('grassroots');
  
  });

  it('tests for unique email implementation', async () => {
    await AdvocacyGroup.create({
      name: 'Human Rights Watch',
      mainContact: 'Jane Smith',
      email: 'jane.smith@example.com',
    });

    await expect(
      AdvocacyGroup.create({
        name: 'Another Group',
        mainContact: 'Another Person',
        email: 'jane.smith@example.com', // Duplicate email
      }),
    ).rejects.toThrow();
  });
});
