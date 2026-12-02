import type { CollectionEntry } from 'astro:content';

/** 按发布时间从新到旧排序。 */
export function sortPosts(posts: CollectionEntry<'blog'>[]): CollectionEntry<'blog'>[] {
	return [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 文章链接。 */
export function postPath(post: CollectionEntry<'blog'>): string {
	return `/blog/${post.id}/`;
}

/** 标签链接（对中文标签做 URL 编码）。 */
export function tagPath(tag: string): string {
	return `/tags/${encodeURIComponent(tag)}/`;
}

/**
 * 粗略估算阅读时间：中文按 400 字/分钟，英文按 220 词/分钟。
 * 代码块与 HTML 标签不计入。
 */
export function readingTime(body: string | undefined): number {
	if (!body) return 1;
	const text = body
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`[^`]*`/g, ' ')
		.replace(/<[^>]+>/g, ' ');

	const cjk = (text.match(/[\u3400-\u9fff\uf900-\ufaff]/g) ?? []).length;
	const words = (text.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
	const minutes = cjk / 400 + words / 220;

	return Math.max(1, Math.round(minutes));
}

/** 列表里使用的两位数字。 */
export function pad2(value: number): string {
	return String(value).padStart(2, '0');
}
