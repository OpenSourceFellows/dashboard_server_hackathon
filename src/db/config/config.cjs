// Configuration for sequelize-cli
require('dotenv/config');
const devConfig = require('./config-dev.cjs');
const testConfig = require('./config-test.cjs');

function getDBConfig(nodeEnv) {
  switch (nodeEnv) {
    case 'development':
      return  { development: devConfig };
    case 'test': 
      return { test: testConfig };
    case 'staging':
      throw new Error('Environment has no config!');
    case 'production':
      throw new Error('Environment has no config!');
    default:
      throw new Error('No config file matched for sequelize-cli!');
  }
}

module.exports = getDBConfig(process.env.NODE_ENV);
