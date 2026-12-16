import { remark } from 'remark'
import html from 'remark-html'
import { getDocuments, getDocumentBySlug, getDocumentSlugs, getSingletonBySlug, getSingletonSlugs } from 'outstatic/server'

export const site = {
  title: 'Khaled Al-Ansari',
  description: "If you need help don't hesitate to contact me, remember its for free so nothing to lose.",
  email: 'khaledelansari@gmail.com',
  telegram: 'KhaledElAnsari',
  github: 'khaledelansari',
  linkedin: 'khaledelansari',
  twitter: 'khaledelansari',
  stackoverflow: '4341572',
}

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown)
  return result.toString()
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

export const getPosts = () => getDocuments('posts', ['title', 'slug', 'publishedAt'])
export const getPost = (slug: string) => getDocumentBySlug('posts', slug, ['title', 'publishedAt', 'author', 'content'])
export const getPostSlugs = () => getDocumentSlugs('posts')

export const getPageSlugs = () => getSingletonSlugs().filter((slug) => getSingletonBySlug(slug) !== null)
export const getPage = (slug: string) => getSingletonBySlug(slug, ['title', 'content'])
export const getNavPages = () =>
  getPageSlugs().map((slug) => ({ slug, title: String(getSingletonBySlug(slug, ['title'])?.title ?? slug) }))
