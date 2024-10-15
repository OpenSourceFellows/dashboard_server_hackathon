export const sanitizeFullName = (input: string): string => {
  // Remove any character that is not a letter or space and trim whitespace
  return input.replace(/[^a-zA-Z\s]/g, "").trim();
};
