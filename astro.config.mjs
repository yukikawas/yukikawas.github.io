// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://yukikawas.github.io',
	integrations: [mdx(), sitemap()],
	// 鼠标悬停时预取站内链接，翻页更快。
	prefetch: {
		prefetchAll: false,
		defaultStrategy: 'hover',
	},
});
