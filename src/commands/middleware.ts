import { readConfig } from "../config.js";
import { getUser } from "../../src/lib/db/queries/users.js";
import { UserCommandHandler } from "../commands/UserCommand.js";

export function middlewareLoggedIn(handler: UserCommandHandler) {
  return async (cmdName: string, ...args: string[]) => {
    const config = readConfig();
    const user = await getUser(config.currentUserName);

    await handler(cmdName, user, ...args);
  };
}