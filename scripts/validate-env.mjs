#!/usr/bin/env node

/**
 * Environment validation script
 * Checks if all required environment variables are set
 */

import fs from 'fs';
import { exit } from 'process';

const ENV_EXAMPLE = '.env.example';
const ENV_LOCAL = '.env.local';

const parseEnvFile = (filePath) => {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const vars = {};

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key] = trimmed.split('=');
      if (key) {
        vars[key.trim()] = true;
      }
    }
  }

  return vars;
};

const main = () => {
  console.log('🔍 Validating environment variables...\n');

  const exampleVars = parseEnvFile(ENV_EXAMPLE);
  const localVars = parseEnvFile(ENV_LOCAL);
  const processVars = process.env;

  const requiredVars = Object.keys(exampleVars);
  const missingVars = [];

  for (const varName of requiredVars) {
    const hasLocal = localVars[varName];
    const hasProcess = processVars[varName];

    if (!hasLocal && !hasProcess) {
      missingVars.push(varName);
    }
  }

  if (missingVars.length > 0) {
    console.error('❌ Missing environment variables:\n');
    missingVars.forEach((varName) => {
      console.error(`  - ${varName}`);
    });
    console.error('\n💡 Copy .env.example to .env.local and fill in the values.\n');
    exit(1);
  }

  console.log('✅ All required environment variables are set!\n');
  exit(0);
};

main();
