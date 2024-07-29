// 'Global' test setup and teardown functionality

import { connectToDB, closeDbConnection } from '@db/client.ts';

// Unfortunately, it is difficult to move this into globalSetup and globalTeardown
// because Jest doesn't have access to our project config in a nice way.
beforeAll(async () => {
  global.sequelize = await connectToDB();

  console.log('Established db connection for testing!');
});

afterAll(async () => {
  await closeDbConnection(global.sequelize);

  console.log('Dropping db connection!');
});
