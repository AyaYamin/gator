
import { CommandHandler } from "../commands.js";
import { printAllFeeds } from "src/lib/db/queries/feeds.js";

export const FeedHandler: CommandHandler = async () => {
   printAllFeeds();
}