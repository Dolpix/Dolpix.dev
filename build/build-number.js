import { execSync } from 'node:child_process';

export const buildNumber = () => {
  try {
    return execSync('git rev-list --count HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return process.env.GITHUB_RUN_NUMBER || '0';
  }
};
