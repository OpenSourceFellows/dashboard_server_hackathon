import 'dotenv/config';
import { Sequelize } from 'sequelize-typescript';
import ModelRegistry from '@db/models/model-registry.ts';

function createSequelize(config: NodeJS.ProcessEnv) {
  const port = config.DB_PORT ? parseInt(config.DB_PORT) : 5432; // Default PostgreSQL port
  return new Sequelize(
    config.DB_NAME,
    config.DB_USER,
    config.DB_PASSWORD,
    {
      dialect: 'postgres',
      host: config.DB_HOST,
      port: port,
      models: ModelRegistry,
      logging: false, // Disable logging; set to console.log for enabling logging
    },
  );
}

async function connectToDB(): Promise<Sequelize> {
  const sequelize = createSequelize(process.env);

  await sequelize.authenticate();

  return sequelize;
}

async function closeDbConnection(sequelize: Sequelize) {
  await sequelize.close();
}

export { connectToDB, closeDbConnection };
