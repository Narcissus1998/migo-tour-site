// Builds the site for the GitHub Pages project path.
// The base is defined inside Node on purpose: on Windows shells MSYS would
// rewrite a leading "/migo-tour-site/" argument into "C:/Program Files/...".
import { spawnSync } from 'node:child_process';

export const REPO = 'migo-tour-site';
const base = `/${REPO}/`;
process.env.BASE_PATH = base;

console.log(`[build-preview] base = ${base}`);
const result = spawnSync('node', ['node_modules/astro/astro.js', 'build'], {
  stdio: 'inherit',
  env: process.env,
});

process.exit(result.status ?? 1);
