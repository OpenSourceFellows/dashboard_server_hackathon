import 'dotenv/config';
import { Sequelize } from 'sequelize-typescript';
import ModelRegistry from '@db/models/model-registry.ts';

function createSequelize(config: NodeJS.ProcessEnv) {
  return new Sequelize(
    `${config.DB_NAME}_${config.NODE_ENV}`,
    config.DB_USER,
    config.DB_PASSWORD,
    {
      dialect: 'postgres',
      host: config.DB_HOST,
      port: parseInt(config.DB_PORT),
      models: ModelRegistry,
      logging: enableDebugLogging(config.NODE_ENV),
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

function enableDebugLogging(node_env: string) {
  // TODO: Add a proper logger. Make configurable based on a separate var?
  return node_env === 'test' ? false : console.log;
}

export { connectToDB, closeDbConnection };
