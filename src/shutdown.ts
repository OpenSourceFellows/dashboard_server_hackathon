import type http from 'http';
import { type Sequelize } from 'sequelize-typescript';
import { closeDbConnection } from './db/client.ts';

async function shutdown(server: http.Server, connectionPool: Sequelize) {
  try {
    await closeDbConnection(connectionPool);
    console.log('DB connection was closed.');
  } catch (err) {
    console.error('DB connection was not closed cleanly.', err);
    process.exit(1);
  }

  server.close((err) => {
    if (err) {
      console.error('An error occurred during shutdown', err);
      process.exit(1);
    }

    console.log('Shutdown completed successfully.');
    process.exit(0);
  });
}

export default shutdown;
