type Post = {
    title: string,
    slug: string,
    html: string
}


async function getPost(slug:string): Promise<Post> {
    const res = await fetch(
        `${process.env.API_URL}/api/posts/${slug}`,
        {
            cache:"force-cache",
        }
    )
    if (!res.ok){
        throw new Error("Post not found")
    }
    return res.json()
}

export default async function BlogPage({
    params,
}:{
    params: Promise<{slug:string}>
}){
    const { slug } = await params
    const post = await getPost(slug)

    return (
        <article className="prose mx-auto py-12">
            <h1>{post.title}</h1>
            <div dangerouslySetInnerHTML={{__html:post.html}}/>
        </article>
    )
}