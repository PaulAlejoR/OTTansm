#!/usr/bin/env node

/**
 * Build validation script
 * Ensures the production build is successful
 */

import { execSync } from 'child_process';
import { exit } from 'process';
import fs from 'fs';
import path from 'path';

const runCommand = (command, description) => {
  console.log(`\n🔨 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ ${description} completed`);
    return true;
  } catch (_error) {
    console.error(`❌ ${description} failed`);
    return false;
  }
};

const checkBuildOutput = () => {
  console.log('\n📦 Checking build output...');
  const buildDir = path.join(process.cwd(), '.next');

  if (!fs.existsSync(buildDir)) {
    console.error('❌ Build directory not found');
    return false;
  }

  const requiredFiles = ['package.json', 'BUILD_ID'];

  for (const file of requiredFiles) {
    const filePath = path.join(buildDir, file);
    if (!fs.existsSync(filePath)) {
      console.error(`❌ Required file not found: ${file}`);
      return false;
    }
  }

  console.log('✅ Build output is valid');
  return true;
};

const main = async () => {
  console.log('🚀 Starting build validation...\n');

  let allPassed = true;

  // Clean previous builds
  allPassed = runCommand('pnpm clean', 'Cleaning previous builds') && allPassed;

  // Install dependencies
  allPassed = runCommand('pnpm install --frozen-lockfile', 'Installing dependencies') && allPassed;

  // Run build
  allPassed = runCommand('pnpm build', 'Building production') && allPassed;

  // Check build output
  allPassed = checkBuildOutput() && allPassed;

  if (allPassed) {
    console.log('\n✅ Build validation successful! 🎉\n');
    exit(0);
  } else {
    console.log('\n❌ Build validation failed.\n');
    exit(1);
  }
};

main();
