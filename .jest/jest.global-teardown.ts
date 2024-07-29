// Post-testing cleanup
import { execSync } from 'child_process';

function globalTeardown() {
  execSync('pnpm db:drop:test');
}

export default globalTeardown;
