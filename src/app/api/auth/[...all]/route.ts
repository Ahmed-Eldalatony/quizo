import { createAuth } from "@/lib/auth";

export async function GET(req: Request) {
	const auth = await createAuth();
	return auth.handler(req);
}

export async function POST(req: Request) {
	const auth = await createAuth();
	return auth.handler(req);
}
