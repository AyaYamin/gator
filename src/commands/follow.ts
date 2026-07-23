import { CommandHandler } from "../commands.js";
import { getFeedByUrl, createFeedFollow } from "src/lib/db/queries/feeds.js";
import { writeConfig, readConfig } from "../config.js";
import { getUser } from "src/lib/db/queries/users.js";
import {UserCommandHandler} from "./UserCommand.js";

export const FollowHandler: UserCommandHandler = async (
  cmdName,
  user,
  ...args
) => {
  if (args.length < 1) {
    throw new Error("Usage: follow <url>");
  }

  const [url] = args;

  const feed = await getFeedByUrl(url);

  if (!feed) {
    throw new Error("Feed not found");
  }

  const follow = await createFeedFollow(user.id, feed.id);

  console.log(`Feed: ${follow.feedName}`);
  console.log(`User: ${follow.userName}`);
};