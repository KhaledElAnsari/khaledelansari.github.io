import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPage, getPageSlugs, markdownToHtml } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getPageSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug)
  return { title: page?.title }
}

export default async function SinglePage({ params }: Props) {
  const page = getPage((await params).slug)
  if (!page) notFound()

  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title">{page.title}</h1>
      </header>
      <div className="post-content" dangerouslySetInnerHTML={{ __html: await markdownToHtml(page.content) }} />
    </article>
  )
}
