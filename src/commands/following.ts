import { CommandHandler } from "../commands.js";
//import { getFeedByUrl, createFeedFollow } from "src/lib/db/queries/feeds.js";
import {  readConfig } from "../config.js";
import { getFeedFollowsForUser } from "src/lib/db/queries/feeds.js";
import { getUser } from "src/lib/db/queries/users.js";
import {UserCommandHandler} from "./UserCommand.js";


export const FollowingHandler: UserCommandHandler = async (
  cmdName,
  user
) => {
  const follows = await getFeedFollowsForUser(user.id);

  for (const follow of follows) {
    console.log(follow.feedName);
  }
};
