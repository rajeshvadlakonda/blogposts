This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

[API](#api)
## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## API

-- GET /posts/{slug}

```bash
curl -X GET http://127.0.0.1:8000/api/posts/new1
```

-- POST /posts/{id}/publish

```bash
curl -X POST http://127.0.0.1:8000/api/posts/42c1024e-90a0-4279-930e-94e60767fd2b/publish \
  -H "Content-Type: application/json" \
  -d ''
```

-- POST /posts/draft

```bash
curl -X POST http://127.0.0.1:8000/api/posts/draft \
  -H "Content-Type: application/json" \
  -d '{                                
    "title": "Size Test",
    "slug": "slug23",
    "body": "Hello this is raj, and this a pilot test to a blog and an attempt to make the content to be decalred/submited elongated for test perpose. hhhhhhhhhwerein Ive punctuation mistaked and spelling tooo. I think thats it for me now, will see you next time"
  }'
```

[What is this website about?](#project-summary)

## Project Summary
