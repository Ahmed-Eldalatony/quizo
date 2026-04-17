import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";
import { cache } from "react";
import * as schema from "./schema";

// Get DB instance for server components (cached per request)
export const getDb = cache(() => {
	const { env } = getCloudflareContext();
	return drizzle(env.DATABASE, { schema });
});

// Get DB instance for static routes (ISR/SSG)
export const getDbAsync = cache(async () => {
	const { env } = await getCloudflareContext({ async: true });
	return drizzle(env.DATABASE, { schema });
});

// Export schema for type usage
export { schema };
export * from "./schema";
