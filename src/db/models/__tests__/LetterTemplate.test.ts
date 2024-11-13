import { LetterTemplate } from '@db/models/LetterTemplate.ts';

describe('LetterTemplate Model', () => {
  const createLetterTemplate = async () => {
    return LetterTemplate.create({
      name: 'Template Name',
      subject: 'Template Subject',
      html: '<p>Template Content</p>',
      mergeVariables: {
        from: 'sender_address',
        to: 'receiver_address',
      },
    });
  };

  test('should create a new LetterTemplate', async () => {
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

  test('should fail to create LetterTemplate without required fields', async () => {
    await expect(
      LetterTemplate.create({
        // Missing required 'name' field
        subject: 'Template Subject',
        html: '<p>Template Content</p>',
        mergeVariables: {
          from: 'sender_address',
          to: 'receiver_address',
        },
      }),
    ).rejects.toThrow();
  });

  test('should find a LetterTemplate by ID', async () => {
    const letterTemplate = await createLetterTemplate();
    const found = await LetterTemplate.findByPk(letterTemplate.id);

    expect(found).toBeDefined();
    expect(found?.name).toBe('Template Name');
    expect(found?.subject).toBe('Template Subject');
    expect(found?.html).toBe('<p>Template Content</p>');
    expect(found?.mergeVariables).toEqual({
      from: 'sender_address',
      to: 'receiver_address',
    });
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
