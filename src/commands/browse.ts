import { CommandHandler } from "../commands.js";
import { getPostsForUser } from "src/lib/db/queries/posts.js";
import { createFeed, createFeedFollow } from "src/lib/db/queries/feeds.js";
import { readConfig } from "../config.js";

import { UserCommandHandler } from "./UserCommand.js";

export const browseHandler: UserCommandHandler = async (
  cmdName,
  user,
  ...args
) => {
  const limit =
    args.length > 0
      ? Number(args[0])
      : 2;

  const posts = await getPostsForUser(
    user.id,
    limit
  );

  for (const post of posts) {
    console.log(post.title);
    console.log(post.url);
    console.log();
  }
};