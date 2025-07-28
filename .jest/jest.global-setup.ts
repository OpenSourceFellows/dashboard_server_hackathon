// Pre-testing setup that runs before any Jest hooks or tests
import { execSync } from 'child_process';

// This function will create a test db with the latest schema of your branch.
// This happens at the start of every test run to prevent db pollution.

// The winston logger instance is not importable here because of
// nested @ alias imports, so we will continue to use console.log.
function globalSetup() {
  execSync('pnpm db:drop:test');
  console.log('Test db dropped...');
  execSync('pnpm db:create:test');
  console.log('Test db re-created...');
  execSync('pnpm db:migrate:test');
  console.log('Test db migrated to current schema!');
}

export default globalSetup;
