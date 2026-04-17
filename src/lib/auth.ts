import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { drizzle } from "drizzle-orm/d1";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import * as schema from "@/db/schema";

// Create auth instance for runtime (with actual D1 DB)
export async function createAuth() {
	const { env } = await getCloudflareContext({ async: true });
	const db = drizzle(env.DATABASE, { schema });

	return betterAuth({
		baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
		secret: process.env.BETTER_AUTH_SECRET,
		database: drizzleAdapter(db, {
			provider: "sqlite",
			usePlural: true,
		}),
		socialProviders: {
			google: {
				clientId: process.env.GOOGLE_CLIENT_ID!,
				clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
			},
		},
		rateLimit: {
			enabled: true,
			window: 60,
			max: 100,
			customRules: {
				"/sign-in/social": {
					window: 60,
					max: 10,
				},
			},
		},
	});
}

// Export type for client inference
export type Auth = Awaited<ReturnType<typeof createAuth>>;
