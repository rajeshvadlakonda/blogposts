import { fetchSafe } from "./lib/fetchSafe"
export const revalidate = 10

import { Navigation } from "@/components/navigation"
import { ThemeToggle } from "@/components/toggle"
import Link from "next/link"

// Sample blog posts - in production, these would come from a CMS or markdown files

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical articles on systems, tooling, and frontend-heavy full-stack development.",
}

type Post = {
  title: string
  slug: string
  date: string
  tags: string[]
}


export default async function HomePage() {
// const posts = await getPosts()
  const posts = await fetchSafe(
    `${process.env.API_URL}/api/posts`,
    undefined,
    []
  )
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <header className="mb-12">
        <h1 className="mb-8 text-4xl font-normal tracking-tight">Rajesh Vadlakonda</h1>
        <Navigation />
      </header>
        <h3 className="mb-8 font-normal tracking-tight">Blog Posts</h3>
<ul>
        {posts.map((post: any) => (
          <li key={post.slug}>

           <time dateTime={post.date}>
              {post.date}
            </time>{" "}

            <Link href={`/blog/${post.slug}`}>
              {post.title}
            </Link>

            {post.tags.length > 0 && (
              <>
                {" "}
                {post.tags.map((tag:string) => (
                  <span key={tag}>[{tag}]</span>
                ))}
              </>
            )}
          </li>
        ))}
      </ul>

      <p>
        <Link href="/about">About</Link>
      </p>
      {/* <div className="space-y-8">
        {posts.map((post) => (
          <article key={post.slug} className="space-y-2">
            <h2 className="text-2xl font-normal">
              <Link
                href={`/posts/${post.slug}`}
                className="underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                {post.title}
              </Link>
            </h2>
            <div className="flex gap-3 text-sm text-muted-foreground">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span>·</span>
              <span>{post.type}</span>
            </div>
          </article>
        ))}
      </div> */}

      <footer className="mt-24 space-y-8 border-t border-border pt-12 text-sm">
        <div>
        <nav>
          <Link href="/about">About</Link>
        </nav>
         <ThemeToggle />
          <p className="text-muted-foreground">This blog is a personal project focused on slow, thoughtful writing.</p>
        </div>
      </footer>
    </main>
  )
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${process.env.API_URL}/api/posts`)

  if (!res.ok) {
    throw new Error("Failed to load posts")
  }

  return res.json()
}

