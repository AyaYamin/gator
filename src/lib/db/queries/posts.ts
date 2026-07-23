import { db } from "../index.js";
import { posts } from "../schema.js";
import { desc, eq } from "drizzle-orm";
import { feed_follows, feeds, users } from "../schema.js";

type CreatePostParams = {
  title: string;
  url: string;
  description: string | null;
  publishedAt: Date | null;
  feedId: string;
};

export async function createPost(post: CreatePostParams) {
  const [result] = await db
    .insert(posts)
    .values({
      title: post.title,
      url: post.url,
      description: post.description,
      published_at: post.publishedAt,
      feed_id: post.feedId,
    })
    .onConflictDoNothing()
    .returning();

  return result;
}


export async function getPostsForUser(
  userId: string,
  limit: number
) {
  return await db
    .select({
      title: posts.title,
      url: posts.url,
      description: posts.description,
      publishedAt: posts.published_at,
    })
    .from(posts)
    .innerJoin(feeds, eq(posts.feed_id, feeds.id))
    .innerJoin(feed_follows, eq(feeds.id, feed_follows.feed_id))
    .where(eq(feed_follows.user_id, userId))
    .orderBy(desc(posts.published_at))
    .limit(limit);
}