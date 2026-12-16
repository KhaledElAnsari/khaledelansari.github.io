import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { formatDate, getPost, getPostSlugs, markdownToHtml } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  return { title: post?.title }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        <p className="post-meta">{formatDate(post.publishedAt)}</p>
      </header>
      <div className="post-content" dangerouslySetInnerHTML={{ __html: await markdownToHtml(post.content) }} />
    </article>
  )
}
