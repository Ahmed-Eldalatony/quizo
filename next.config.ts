import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "lh3.googleusercontent.com",
			},
		],
	},
};

// Sentry configuration
const sentryConfig = {
	org: process.env.SENTRY_ORG || "",
	project: process.env.SENTRY_PROJECT || "quizo",
	silent: !process.env.CI,
	widenClientFileUpload: true,
	reactComponentAnnotation: {
		enabled: true,
	},
	bundleSizeOptimizations: {
		excludeDebugStatements: true,
		excludeReplayShadowDom: true,
		excludeReplayIframe: true,
	},
};

const configWithSentry = withSentryConfig(nextConfig, sentryConfig);

export default configWithSentry;

// Enable calling `getCloudflareContext()` in `next dev`.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
