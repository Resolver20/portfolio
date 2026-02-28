import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const base = isGitHubActions && repoName ? `/${repoName}/` : '/';

export default defineConfig({
  base,
  plugins: [react()],
});
