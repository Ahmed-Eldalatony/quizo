import type { Config } from "drizzle-kit";

export default {
	dialect: "sqlite",
	schema: "./src/db/schema/index.ts",
	out: "./src/db/migrations",
	driver: "d1-http",
	dbCredentials: {
		accountId: process.env.CLOUDFLARE_ACCOUNT_ID || "",
		databaseId: process.env.D1_DATABASE_ID || "",
		token: process.env.CLOUDFLARE_API_TOKEN || "",
	},
} satisfies Config;
