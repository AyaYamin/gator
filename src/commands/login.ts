
import { writeConfig, readConfig } from "../config.js";
import { CommandHandler } from "../commands.js";
import { error } from "node:console";
import { getUser,createUser } from "src/lib/db/queries/users.js";

export const loginHandler: CommandHandler =async(
    cmdName,
    ...args
) => {

    if (args.length === 0) {
        throw new Error("Username is required");
    }

    const username = args[0];
    const user = await getUser(username);

    if (!user) {
        throw new Error("User does not exist");
    }

    const config = readConfig();

    config.currentUserName = username;

    writeConfig(config);

    console.log(`Logged in as ${username}`);
};