import { CommandHandler } from "../commands.js";
import { parseDuration, scrapeFeeds } from "src/lib/db/queries/feeds.js";

export const aggHandler: CommandHandler = async (
  cmdName,
  ...args
) => {
  if (args.length !== 1) {
    throw new Error("Usage: agg <time_between_reqs>");
  }

  const timeBetweenRequests = parseDuration(args[0]);

  console.log(`Collecting feeds every ${args[0]}`);

  // Run immediately
  await scrapeFeeds();

  // Run repeatedly
  const interval = setInterval(() => {
    scrapeFeeds().catch(console.error);
  }, timeBetweenRequests);

  // Wait until Ctrl+C
  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
};