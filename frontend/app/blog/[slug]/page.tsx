import { notFound } from "next/navigation"
import { posts } from "./sample_posts"
import ReactMarkdown from "react-markdown"

type Post = {
  title: string,
  slug: string,
  html: string
}

export async function fetchPost(slug: string) {
  const res = await fetch(
    `${process.env.API_URL}/api/posts/${slug}`,
    { cache: "force-cache" }
  )

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error("Failed to fetch post")
  }

  return res.json()
}


interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function BlogPage({
  params,
}: PageProps) {
  const { slug } = await params
  const post = await fetchPost(slug)
  console.log(post)
  return (
    // <article className="prose mx-auto py-12">
    //     <h1>{post.title}</h1>
    //     <div dangerouslySetInnerHTML={{__html:post.html}}/>
    // </article>
    <article className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-12">
        <h1 className="mb-8 text-2xl font-normal">
          <Link href="/" className="hover:underline">
            Personal Blog
          </Link>
        </h1>
        <Navigation />
      </div>

      <header className="mb-12 space-y-3">
        <h2 className="text-balance text-4xl font-normal leading-tight tracking-tight">{post.title}</h2>
        <div className="flex gap-3 text-sm text-muted-foreground">
          {/* <time dateTime={post.date.split(" ").reverse().join("-")}>{post.date}</time> */}
          <span>·</span>
          <span>Essay</span>
        </div>
      </header>

      <div className="space-y-6 leading-relaxed">
        {/* {post.content.split("\n\n").map((paragraph, index) => ( */}
        {/* <p key={index} className="text-pretty"> */}
         <section>
           <ReactMarkdown>{post.body}</ReactMarkdown>
         </section>
        {/* )) */}
      </div>

      <footer className="mt-16 border-t border-border pt-8">
        <Link
          href="/"
          className="text-sm underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
        >
          ← Back to all posts
        </Link>
      </footer>
    </article>

  )
}

import { Navigation } from "@/components/navigation"
import Link from "next/link"


export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({
    slug,
  }))
}

