// Log formatting
import { format } from 'winston';

const logfmt = format.printf(({ level, message, label, timestamp }) => {
  return `[${timestamp}] ${label} - ${level}: ${message}`;
});

const logFormatter = format.combine(
  format.label({ label: process.env.HOSTNAME }),
  format.timestamp(),
  logfmt,
);

export { logFormatter };
