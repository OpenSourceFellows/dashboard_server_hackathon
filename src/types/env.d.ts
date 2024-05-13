declare global {
  // This is overriding the declaration for the generic
  // NodeJS.ProcessEnv interface to tailor it to our app.
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'staging' | 'production';
      PORT: string;
      DB_USER: string;
      DB_PASSWORD: string;
      DB_HOST: string;
      DB_PORT: string;
      DB_NAME: string;
    }
  }
}

export {};
