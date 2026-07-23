import { defineConfig } from "drizzle-kit";
import {readConfig} from "../../config.js";
;
export default defineConfig({
  schema: "./schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: readConfig().dbUrl,
  },
});