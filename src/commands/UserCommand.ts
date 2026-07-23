import { User } from "src/lib/db/queries/feeds.js";
import { readConfig } from "../config.js";
import { getUser } from "src/lib/db/queries/users.js";

export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;


export function middlewareLoggedIn(handler: UserCommandHandler) {
  return async (cmdName: string, ...args: string[]) => {
    const config = readConfig();
    const user = await getUser(config.currentUserName);

    await handler(cmdName, user, ...args);
  };
}