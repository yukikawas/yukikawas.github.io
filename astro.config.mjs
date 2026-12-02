// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://yukikawas.github.io',
	integrations: [mdx(), sitemap()],
	// 保持 v6 的 HTML 空白处理，避免内联元素之间丢空格。
	compressHTML: true,
	// 鼠标悬停时预取站内链接，翻页更快。
	prefetch: {
		prefetchAll: false,
		defaultStrategy: 'hover',
	},
});
