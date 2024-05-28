import AdvocacyGroup from "../AdvocacyGroup.ts";
import { connectToDB,disconnectFromDB } from "@/db/client.ts";

describe('AdvocacyGroup Model', () => {

	// Synchronizes model with database
	beforeAll(async () => {
		await connectToDB()
		// Ensure the model is synced with the database
		await AdvocacyGroup.sync({ force: true });
	});
	
	// Closes sequelize connection after tests
	afterAll(async () => {
		await disconnectFromDB()
	});

	it('tests creation of model instance of Advocacy Group', async () => {
		const advocacyGroup = await AdvocacyGroup.create({
			name: 'Green Team',
			mainContact: 'John Doe',
			email: 'gogreen@gmail.com',
		});
	
		expect(advocacyGroup).toBeInstanceOf(AdvocacyGroup);
		expect(advocacyGroup.id).toBeDefined();
		expect(advocacyGroup.name).toBe('Green Team');
		expect(advocacyGroup.mainContact).toBe('John Doe');
		expect(advocacyGroup.email).toBe('gogreen@gmail.com');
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
			})
		).rejects.toThrow();
	});
});