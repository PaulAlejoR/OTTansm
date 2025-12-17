#!/usr/bin/env node

/**
 * Vercel deployment script
 * Handles Vercel deployments with proper error handling
 */

import { execSync } from 'child_process';
import { exit } from 'process';
import { appendFileSync } from 'fs';

const deploy = async () => {
  const isProduction = process.env.GITHUB_REF === 'refs/heads/main';
  const deploymentEnv = isProduction ? 'production' : 'preview';

  console.log(`\n🚀 Starting Vercel ${deploymentEnv} deployment...\n`);

  try {
    // Build the project
    console.log('📦 Building project...');
    execSync('pnpm build', { stdio: 'inherit' });

    // Deploy to Vercel
    const deployCommand = isProduction
      ? 'vercel deploy --prebuilt --prod'
      : 'vercel deploy --prebuilt';

    console.log(`\n🌐 Deploying to Vercel (${deploymentEnv})...`);
    const deploymentUrl = execSync(deployCommand, { encoding: 'utf-8' }).trim();

    console.log(`\n✅ Deployment successful!`);
    console.log(`🔗 URL: ${deploymentUrl}\n`);

    // Set output for GitHub Actions
    if (process.env.GITHUB_OUTPUT) {
      appendFileSync(process.env.GITHUB_OUTPUT, `url=${deploymentUrl}\n`);
    }

    exit(0);
  } catch (error) {
    console.error('\n❌ Deployment failed:', error.message);
    exit(1);
  }
};

deploy();
