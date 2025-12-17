#!/usr/bin/env node

/**
 * Pre-commit validation script
 * Runs before each commit to ensure code quality
 */

import { execSync } from 'child_process';
import { exit } from 'process';

const runCommand = (command, description) => {
  console.log(`\n🔍 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ ${description} passed`);
    return true;
  } catch (_error) {
    console.error(`❌ ${description} failed`);
    return false;
  }
};

const main = async () => {
  console.log('🚀 Running pre-commit checks...\n');

  let allPassed = true;

  // Type check
  allPassed = runCommand('pnpm type-check', 'Type checking') && allPassed;

  // Lint
  allPassed = runCommand('pnpm lint', 'Linting') && allPassed;

  // Format check
  allPassed = runCommand('pnpm format:check', 'Format checking') && allPassed;

  // Unit tests
  allPassed = runCommand('pnpm test:ci', 'Unit tests') && allPassed;

  if (allPassed) {
    console.log('\n✅ All pre-commit checks passed! 🎉\n');
    exit(0);
  } else {
    console.log('\n❌ Some pre-commit checks failed. Please fix the issues before committing.\n');
    exit(1);
  }
};

main();
