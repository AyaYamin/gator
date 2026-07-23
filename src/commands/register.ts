import { writeConfig, readConfig } from "../config.js";
import { CommandHandler } from "../commands.js";
import { error } from "node:console";
import { getUser, createUser } from "src/lib/db/queries/users.js";


export const registerHandler: CommandHandler = async (
    cmdName,
    ...args
) => {

    // check args
    if (args.length === 0) {
        throw new Error("Username is required");
    }

    // get username
    const username = args[0];
    const user = await getUser(username);


    // check if exists
    if (user) {
        throw new Error("User already exist");
    }


    // create user
    const newUser = await createUser(username);
    // update config

    const config = readConfig();

    config.currentUserName = username;

    writeConfig(config);


    // print result
    console.log("User created successfully!");
    console.log(newUser);
}