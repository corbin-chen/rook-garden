import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://corbin-chen.github.io',
  base: '/rook-garden',
  output: 'static',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        dark: 'everforest-dark',
        light: 'everforest-light',
      },
      wrap: true,
    },
  },
});
