import 'dotenv/config';
import { Sequelize } from 'sequelize-typescript';
import ModelRegistry from '@db/models/model-registry.ts';
import { Logger } from '@logger';

function debugLogger(sql: string, timing?: number): void {
  Logger.debug(sql, timing);
}

function enableDebugLogging(loggingEnabled: string): false | ((sql: string, timing?:  number) => void)  {
  if (loggingEnabled == 'true') return debugLogger;

  return false;
}

function createSequelize(config: NodeJS.ProcessEnv): Sequelize {
  return new Sequelize(
    `${config.DB_NAME}_${config.NODE_ENV}`,
    config.DB_USER,
    config.DB_PASSWORD,
    {
      dialect: 'postgres',
      host: config.DB_HOST,
      port: parseInt(config.DB_PORT),
      models: ModelRegistry,
      logging: enableDebugLogging(config.DB_QUERY_LOGGING),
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
