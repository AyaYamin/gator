import { writeConfig, readConfig } from "../config.js";
import { CommandHandler } from "../commands.js";
import { error } from "node:console";
import { getUser,createUser ,deleteAllUsers} from "src/lib/db/queries/users.js";

export const resetHandler: CommandHandler = async (
    cmdName,
    ...args
) => {

    await deleteAllUsers();
    console.log("All users deleted.");
}