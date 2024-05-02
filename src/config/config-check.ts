import 'dotenv/config';

function readConfig() {
  return process.env;
}

function validateConfig() {
  const config = readConfig();

  for (const [key, value] of Object.entries(config)) {
    if (!value) {
      throw new Error(`${key} is a required configuration entry, but has no value!`);
    }
  }
}

export default validateConfig;
