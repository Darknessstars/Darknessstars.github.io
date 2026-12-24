import { fileURLToPath } from 'node:url';

import { defineMain } from '@storybook/react-vite/node';

import { mergeConfig } from 'vite';

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteConfig: async (config) => {
    const { default: userConfig } = await import('../vite.config');
    const merged = mergeConfig(config, userConfig);
    merged.resolve = mergeConfig(merged.resolve ?? {}, {
      alias: {
        '@': fileURLToPath(new URL('../src', import.meta.url)),
      },
    });
    return merged;
  },
});