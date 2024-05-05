import 'dotenv/config';
import { Sequelize } from 'sequelize';

function createSequelize(config: NodeJS.ProcessEnv) {
  return new Sequelize(
    config.DB_NAME,
    config.DB_USER,
    config.DB_PASSWORD,
    {
      dialect: 'postgres',
      host: config.DB_HOST,
      port: parseInt(config.DB_PORT), 
    },
  );
}

async function connectToDB() {
  const sequelize = createSequelize(process.env);

  await sequelize.authenticate();
}

export default connectToDB;
