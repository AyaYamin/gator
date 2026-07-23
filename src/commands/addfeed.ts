
import { CommandHandler } from "../commands.js";
import { getUser } from "src/lib/db/queries/users.js";
import { createFeed, createFeedFollow } from "src/lib/db/queries/feeds.js";
import { readConfig } from "../config.js";

import { UserCommandHandler } from "./UserCommand.js";


export const addFeedHandler: UserCommandHandler = async (
  cmdName,
  user,
  ...args
) => {
  if (args.length < 2) {
    throw new Error("Usage: addfeed <name> <url>");
  }

  const [name, url] = args;

  const feed = await createFeed(
    name,
    url,
    user.id
  );

  const follow = await createFeedFollow(user.id, feed.id);

  console.log(`Feed: ${follow.feedName}`);
  console.log(`User: ${follow.userName}`);
};