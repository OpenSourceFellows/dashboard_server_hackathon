import Admin from '../Admin.ts';

describe('Admin Model', () => {
  test('create an admin instance and evaluate attributes before saving to DB', async () => {
    const admin = new Admin({
      firstName: 'Dwight',
      lastName: 'Schrute',
      email: 'dwight.d.schrute@dunder.mifflin.com',
      password: '123test',
      active: true,
    });

    expect(admin).toBeInstanceOf(Admin);
    expect(admin.firstName).toBe('Dwight');
    expect(admin.lastName).toBe('Schrute');
    expect(admin.email).toBe('dwight.d.schrute@dunder.mifflin.com');
    expect(admin.password).toBe('123test');
    expect(admin.active).toBe(true);

    await admin.save();
  });

  test('retrieve admin record from DB and verify attributes', async () => {
    const savedAdmin = await Admin.findOne({ where: { email: 'dwight.d.schrute@dunder.mifflin.com' } });

    expect(savedAdmin).not.toBeNull();

    if (savedAdmin) {
      expect(savedAdmin.firstName).toBe('Dwight');
      expect(savedAdmin.lastName).toBe('Schrute');
      expect(savedAdmin.email).toBe('dwight.d.schrute@dunder.mifflin.com');
      expect(savedAdmin.password).toBe('123test');
      expect(savedAdmin.active).toBe(true);
    }
  });
});
