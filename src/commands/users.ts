import { getUsers } from "../lib/db/queries/users.js";
import { readConfig } from "../config.js";
import { CommandHandler } from "src/commands.js";

export const usersHandler: CommandHandler = async (
    cmdName,
    ...args
) => {
    const users = await getUsers();
    const config = readConfig();

    for (const user of users) {
        if (user.name === config.currentUserName) {
            console.log(`* ${user.name} (current)`);
        } else {
            console.log(`* ${user.name}`);
        }
    }
};