import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Providers } from "@/components/providers";

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	variable: "--font-display",
});

const dmSans = DM_Sans({
	subsets: ["latin"],
	variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
});

export const metadata: Metadata = {
	title: "Quizo - Gamified Quiz Platform",
	description: "The ultimate gamified quiz platform for students. Compete, learn, and level up with friends in neon-lit quiz battles.",
	keywords: ["quiz", "gamified", "education", "multiplayer", "learning", "competition"],
	authors: [{ name: "Quizo Team" }],
	openGraph: {
		title: "Quizo - Gamified Quiz Platform",
		description: "The ultimate gamified quiz platform for students. Compete, learn, and level up with friends in neon-lit quiz battles.",
		type: "website",
	},
};

export const viewport: Viewport = {
	themeColor: "#1a1f2e",
	colorScheme: "dark",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={cn("dark font-sans", spaceGrotesk.variable, dmSans.variable)}>
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
			</head>
			<body
				className={cn(
					"antialiased bg-chalkboard text-chalk-white min-h-screen",
					spaceGrotesk.variable,
					dmSans.variable,
					jetbrainsMono.variable
				)}
			>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
