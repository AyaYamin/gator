import { loginHandler } from "../src/commands/login.js";
import { registerHandler } from "./commands/register.js";
import { resetHandler } from "./commands/reset.js";
import { runCommand, CommandsRegistry, registerCommand } from "../src/commands.js";
import { conn } from "./lib/db/index.js";
import { usersHandler } from "./commands/users.js";
import { aggHandler } from "./commands/agg.js";
import { addFeedHandler } from "./commands/addfeed.js";
import { FeedHandler } from "./commands/feeds.js";
import { FollowHandler } from "./commands/follow.js";
import { FollowingHandler } from "./commands/following.js";
import { middlewareLoggedIn } from "./commands/middleware.js";
import { UnFollowHandler } from "./commands/unfollow.js";
import { browseHandler } from "./commands/browse.js";

async function main() {
    try {
        const registry: CommandsRegistry = {};

        await registerCommand(registry, "login", loginHandler);
        await registerCommand(registry, "register", registerHandler);
        await registerCommand(registry, "reset", resetHandler);
        await registerCommand(registry, "users", usersHandler);
        await registerCommand(registry, "agg", aggHandler);
        // await registerCommand(registry, "addfeed", addFeedHandler);
        await registerCommand(registry, "feeds", FeedHandler);
        //await registerCommand(registry, "follow", FollowHandler);
        //await registerCommand(registry, "following", FollowingHandler);
        await registerCommand(registry, "following", middlewareLoggedIn(FollowingHandler));
        await registerCommand(registry, "follow", middlewareLoggedIn(FollowHandler));
        await registerCommand(registry, "addfeed", middlewareLoggedIn(addFeedHandler));
        await registerCommand(registry, "unfollow", middlewareLoggedIn(UnFollowHandler));
        await registerCommand(registry, "browse", middlewareLoggedIn(browseHandler));

        const args = process.argv.slice(2);

        if (args.length === 0) {
            console.error("No Arguments");
            process.exit(1);
        }

        const cmdName = args[0];

        await runCommand(
            registry,
            cmdName,
            ...args.slice(1)
        );
    } finally {
        await conn.end();
    }
}

main().catch((err) => {
    console.error(err.message);
    process.exit(1);
});



