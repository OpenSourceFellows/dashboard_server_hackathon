// replace this code by your test suite

import * as Twilio from 'twilio';
import { sanitizeFullName } from '@routes/api/twilio.ts';

describe('Twilio placeholder test', () => {
  it('should import Twilio module without errors', () => {
    expect(Twilio).toBeDefined();
  });
});


describe('sanitizeFullName', () => {
  it('should remove special characters and trim spaces', () => {
    expect(sanitizeFullName('John! Doe@')).toBe('John Doe');
    expect(sanitizeFullName('   John Doe   ')).toBe('John Doe');
    expect(sanitizeFullName('Joh&^n D*oe ')).toBe('John Doe');
  });

  it('should handle empty string input', () => {
    expect(sanitizeFullName('')).toBe('');
  });

  it('should keep only letters and spaces', () => {
    expect(sanitizeFullName('  a-b-c')).toBe('abc');
  });
});
