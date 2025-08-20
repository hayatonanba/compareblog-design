import { posts, tags } from "../mock/data"
import { getPostBySlug, listPosts } from "./posts"

describe('posts queries', () => {
  test('テストの順番を降順で返す', async () => {
    const posts = await listPosts()
    const times = posts.map(p => Number(p.publishedAt))
    const sorted = [...times].sort((a,b) => b - a)
    expect(times).toEqual(sorted)
  })

  test('タグフィルタ', async () => {
    const tag = (tags?.[0]?.slug) ?? 'dummy' 
    const posts = await listPosts({ tag: tag })
    expect(posts.every(p => p.tagSlugs?.includes(tag))).toBe(true)
  })

  it('getPostBySlug: 一意に取得できる', async () => {
    const slug = posts?.[0]?.slug
    if (!slug) return
    const post = await getPostBySlug(slug)
    expect(post?.slug).toBe(slug)
  })
})