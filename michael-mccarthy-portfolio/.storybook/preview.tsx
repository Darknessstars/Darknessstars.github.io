import { definePreview } from '@storybook/react-vite';

import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByClassName } from '@storybook/addon-themes';

import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  decorators: [
    withThemeByClassName({
      themes: { light: '', dark: 'dark' },
      defaultTheme: 'light',
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        page: { name: 'bg-background', value: 'var(--background)' },
        card: { name: 'bg-card', value: 'var(--card)' },
        popover: { name: 'bg-popover', value: 'var(--popover)' },
      },
    },
    initialGlobals: { backgrounds: { value: 'page' } },
  },
});