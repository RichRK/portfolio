// @ts-check
import expressiveCode from 'astro-expressive-code';
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [
    expressiveCode({
      themes: ['catppuccin-latte'],
      styleOverrides: {
        borderRadius: '4px',
        borderColor: 'var(--line)',
        codeBackground: 'var(--code-bg)',
        codeFontFamily: 'var(--mono)',
        codeFontSize: '0.875rem',
        uiFontFamily: 'var(--body)',
        frames: {
          editorBackground: 'var(--code-bg)',
          terminalBackground: 'var(--code-bg)',
          editorTabBarBackground: 'var(--line)',
          terminalTitlebarBackground: 'var(--line)',
          terminalTitlebarBorderBottomColor: 'var(--line)',
          frameBoxShadowCssValue: 'none',
        },
      },
    }),
  ],
});
