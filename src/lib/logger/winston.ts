// Wrapping and config for the winston logging library
import winston from 'winston';
import { logFormatter } from '@/lib/logger/log-format.ts';


// Set log level based on env variable, but fall back
// to something sensible if var is not set.
let logLevel: string;

if (process.env.LOG_LEVEL) {
  logLevel = process.env.LOG_LEVEL;
} else {
  logLevel = process.env.NODE_ENV === 'production' ? 'http' : 'debug';
}

const Logger = winston.createLogger({
  level: logLevel,
  format: logFormatter,
  transports: [
    new winston.transports.Console(),
  ],
});

export { Logger };
