import Link from 'next/link'
import { formatDate, getPosts } from '@/lib/content'

export default function HomePage() {
  const posts = getPosts()

  return (
    <div className="home">
      {posts.length > 0 && (
        <>
          <h2 className="post-list-heading">Posts</h2>
          <ul className="post-list">
            {posts.map((post) => (
              <li key={post.slug}>
                <span className="post-meta">{formatDate(post.publishedAt)}</span>
                <h3><Link className="post-link" href={`/posts/${post.slug}/`}>{post.title}</Link></h3>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
