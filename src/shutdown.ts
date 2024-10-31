import type http from 'http';
import { type Sequelize } from 'sequelize-typescript';
import { closeDbConnection } from '@db/client.ts';
import { Logger } from '@logger';

async function shutdown(server: http.Server, connectionPool: Sequelize) {
  try {
    await closeDbConnection(connectionPool);
    Logger.info('DB connection was closed.');
  } catch (err) {
    Logger.info('DB connection was not closed cleanly.', err);
    process.exit(1);
  }

  server.close((err) => {
    if (err) {
      Logger.info('An error occurred during shutdown', err);
      process.exit(1);
    }

    Logger.info('Shutdown completed successfully.');
    process.exit(0);
  });
}

export default shutdown;
