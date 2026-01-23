import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { fetchPost } from "../blog/[slug]/page"

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = await fetchPost(params.slug)

  if (!post) {
    notFound()
  }

  return {
    title: post.title,
    description: `Article: ${post.title}`,
  }
}