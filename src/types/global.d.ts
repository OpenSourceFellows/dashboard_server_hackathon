import { type Sequelize } from 'sequelize-typescript';

declare global {
  // This is overriding the declaration for the generic
  // NodeJS.ProcessEnv interface to tailor it to our app.
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'test' | 'staging' | 'production';
      PORT: string;
      DB_USER: string;
      DB_PASSWORD: string;
      DB_HOST: string;
      DB_PORT: string;
      DB_NAME: string;
      DB_QUERY_LOGGING: 'true' | 'false';
    }
  }

  /* eslint-disable */
  namespace globalThis {
    var sequelize: Sequelize; // The var keyword MUST be used here, which conflicts with a linting rule.
  }
}

export {};
