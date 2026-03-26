#!/usr/bin/env node
/**
 * scripts/reset-project.js
 * Wipes Expo cache and restarts cleanly.
 * Run: node scripts/reset-project.js
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const dirs = ['.expo', 'node_modules/.cache'];
dirs.forEach(d => {
  const full = path.join(__dirname, '..', d);
  if (fs.existsSync(full)) { fs.rmSync(full, { recursive: true }); console.log('Removed', d); }
});
console.log('Reset complete. Run: npm install && npx expo start');
