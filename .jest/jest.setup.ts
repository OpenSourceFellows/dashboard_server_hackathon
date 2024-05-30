// 'Global' test setup and teardown functionality

import { connectToDB, closeDbConnection } from '@db/client.ts';
// import { type Sequelize } from 'sequelize-typescript';

beforeAll(async () => {
  global.sequelize = await connectToDB();

  console.log('Established db connection for testing!');
});

afterAll(async () => {
  await closeDbConnection(global.sequelize);

  console.log('Dropping db connection!');
});
