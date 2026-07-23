import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
    dbUrl: string;
    currentUserName: string;
};


export function getConfigFilePath(): string {
    return path.join(os.homedir(), ".gatorconfig.json");
}


export function validateConfig(rawConfig: any): boolean {
    return (
        typeof rawConfig.db_url === "string" &&
        typeof rawConfig.current_user_name === "string"
    );
}


export function readConfig(): Config {

    if (!fs.existsSync(getConfigFilePath())) {
        throw new Error("Config file does not exist");
    }

    const contents = fs.readFileSync(
        getConfigFilePath(),
        "utf8"
    );

    const config = JSON.parse(contents);

    if (!validateConfig(config)) {
        throw new Error("Invalid config structure");
    }

    return {
        dbUrl: config.db_url,
        currentUserName: config.current_user_name,
    };
}


export function writeConfig(config: Config): void {

    const jsonConfig = {
        db_url: config.dbUrl,
        current_user_name: config.currentUserName,
    };

    fs.writeFileSync(
        getConfigFilePath(),
        JSON.stringify(jsonConfig, null, 2)
    );
}