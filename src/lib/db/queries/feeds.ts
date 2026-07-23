import { fsync } from "node:fs";
import { db } from "../index.js";
import { feed_follows, feeds, users } from "../schema.js";
import { InferSelectModel } from "drizzle-orm";
import { eq, and } from "drizzle-orm";
import { asc, sql } from "drizzle-orm";
import { fetchFeed } from "../../../fetchFeed.js";
import { createPost } from "./posts.js";


export type Feed = InferSelectModel<typeof feeds>;
export type User = InferSelectModel<typeof users>;
export type Feed_Follow = InferSelectModel<typeof feed_follows>;


export async function createFeed(name: string, url: string, userId: string) {
  try {
    const [result] = await db.insert(feeds).values({ name: name, url: url, user_id: userId }).returning();
    return result;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function printFeed(feed: Feed, user: User) {
  console.log(`ID: ${feed.id}`);
  console.log(`Name: ${feed.name}`);
  console.log(`URL: ${feed.url}`);
  console.log(`User: ${user.name}`);
  console.log(`Created At: ${feed.createdAt}`);
  console.log(`Updated At: ${feed.updatedAt}`);
}


export async function printAllFeeds() {
  const result = await db.select({ name: feeds.name, url: feeds.url, userName: users.name, })
    .from(feeds).innerJoin(users, eq(feeds.user_id, users.id));
  ;
  for (const feed of result) {
    console.log(`Name: ${feed.name}`);
    console.log(`URL: ${feed.url}`);
    console.log(`User: ${feed.userName}`);
    console.log();
  }
}

export async function createFeedFollow(userId: string, feedId: string) {
  const [newFeedFollow] = await db.insert(feed_follows).values({ user_id: userId, feed_id: feedId }).returning();
  const [result] = await db.select({
    id: feed_follows.id, createdAt: feed_follows.createdAt,
    updatedAt: feed_follows.updatedAt, userName: users.name, feedName: feeds.name,
  })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .where(eq(feed_follows.id, newFeedFollow.id));

  return result;
}


export async function getFeedByUrl(url: string) {
  const [feed] = await db
    .select()
    .from(feeds)
    .where(eq(feeds.url, url));

  return feed;
}


export async function getFeedFollowsForUser(userId: string) {
  return await db
    .select({
      id: feed_follows.id,
      createdAt: feed_follows.createdAt,
      updatedAt: feed_follows.updatedAt,
      userId: feed_follows.user_id,
      feedId: feed_follows.feed_id,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .where(eq(feed_follows.user_id, userId));
}


export async function delete_feed_follow(userId: string, feedId: string) {
  await db.delete(feed_follows).where(and(
    eq(feed_follows.user_id, userId),
    eq(feed_follows.feed_id, feedId)
  ));
}



export async function markFeedFetched(id: string) {
  const now = new Date();

  const [feed] = await db
    .update(feeds)
    .set({
      lastFetchedAt: now,
      updatedAt: now,
    })
    .where(eq(feeds.id, id))
    .returning();

  return feed;
}


export async function getNextFeedToFetch() {
  const result = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} NULLS FIRST`)
    .limit(1);

  return result[0];
}


export async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();

  if (!feed) {
    console.log("No feeds found.");
    return;
  }

  console.log(`Fetching ${feed.name}...`);

  const rss = await fetchFeed(feed.url);

  await markFeedFetched(feed.id);

  //for (const item of rss.items) {
   // console.log(item.title);
  //}

  for (const item of rss.items) {
  await createPost({
    title: item.title,
    url: item.link,
    description: item.description ?? null,
    publishedAt: item.pubDate ?? null,
    feedId: feed.id,
  });
}
}


export function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);

  if (!match) {
    throw new Error("Invalid duration");
  }

  const value = Number(match[1]);
  const unit = match[2];

  switch (unit) {
    case "ms":
      return value;
    case "s":
      return value * 1000;
    case "m":
      return value * 60 * 1000;
    case "h":
      return value * 60 * 60 * 1000;
    default:
      throw new Error("Invalid duration");
  }
}


