"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
	Home,
	Users,
	Trophy,
	Zap,
	User,
	Settings,
	LogOut,
	Flame,
	Star,
} from "lucide-react";

interface NavProps {
	user?: {
		id: string;
		name: string;
		email: string;
		image?: string;
		level: number;
		xp: number;
		streak: number;
	} | null;
}

const navItems = [
	{ href: "/", label: "Home", icon: Home },
	{ href: "/rooms", label: "Rooms", icon: Users },
	{ href: "/leaderboard", label: "Leaderboard", icon: Trophy },
	{ href: "/challenges", label: "Challenges", icon: Zap },
];

export function Navigation({ user }: NavProps) {
	const pathname = usePathname();

	return (
		<header className="sticky top-0 z-50 w-full border-b border-chalk-dim/30 bg-chalkboard/80 backdrop-blur-md">
			<div className="container mx-auto flex h-16 items-center justify-between px-4">
				{/* Logo */}
				<Link href="/" className="flex items-center gap-2">
					<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple text-chalkboard-dark font-bold text-xl">
						Q
					</div>
					<span className="text-xl font-bold text-glow-cyan hidden sm:block">
						Quizo
					</span>
				</Link>

				{/* Navigation */}
				<nav className="hidden md:flex items-center gap-1">
					{navItems.map((item) => {
						const Icon = item.icon;
						const isActive = pathname === item.href;
						return (
							<Link
								key={item.href}
								href={item.href}
								className={cn(
									"flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
									isActive
										? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30"
										: "text-chalk-gray hover:text-chalk-white hover:bg-chalkboard-light"
								)}
							>
								<Icon className="h-4 w-4" />
								{item.label}
							</Link>
						);
					})}
				</nav>

				{/* User Section */}
				<div className="flex items-center gap-4">
					{user ? (
						<>
							{/* Stats */}
							<div className="hidden sm:flex items-center gap-3">
								<Badge
									variant="secondary"
									className="bg-neon-purple/20 text-neon-purple border-neon-purple/30"
								>
									<Star className="h-3 w-3 mr-1" />
									Lvl {user.level}
								</Badge>
								{user.streak > 0 && (
									<Badge
										variant="secondary"
										className="bg-streak-fire/20 text-streak-fire border-streak-fire/30"
									>
										<Flame className="h-3 w-3 mr-1" />
										{user.streak}
									</Badge>
								)}
							</div>

							{/* User Menu */}
							<DropdownMenu>
								<DropdownMenuTrigger className="relative h-10 w-10 rounded-full p-0 hover:bg-chalkboard-light outline-none cursor-pointer">
									<Avatar className="h-10 w-10 border-2 border-neon-cyan/30">
										<AvatarImage src={user.image} alt={user.name} />
										<AvatarFallback className="bg-neon-purple text-white">
											{user.name.charAt(0).toUpperCase()}
										</AvatarFallback>
									</Avatar>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									align="end"
									className="w-56 bg-chalkboard-light border-chalk-dim"
								>
									<div className="flex items-center gap-2 p-2">
										<Avatar className="h-8 w-8">
											<AvatarImage src={user.image} alt={user.name} />
											<AvatarFallback className="bg-neon-purple text-white text-xs">
												{user.name.charAt(0).toUpperCase()}
											</AvatarFallback>
										</Avatar>
										<div className="flex flex-col">
											<span className="text-sm font-medium text-chalk-white">
												{user.name}
											</span>
											<span className="text-xs text-chalk-gray">
												{user.email}
											</span>
										</div>
									</div>
									<DropdownMenuSeparator className="bg-chalk-dim/30" />
									<DropdownMenuItem className="text-chalk-white hover:bg-chalkboard focus:bg-chalkboard cursor-pointer">
										<User className="mr-2 h-4 w-4" />
										Profile
									</DropdownMenuItem>
									<DropdownMenuItem className="text-chalk-white hover:bg-chalkboard focus:bg-chalkboard cursor-pointer">
										<Settings className="mr-2 h-4 w-4" />
										Settings
									</DropdownMenuItem>
									<DropdownMenuSeparator className="bg-chalk-dim/30" />
									<DropdownMenuItem className="text-destructive hover:bg-chalkboard focus:bg-chalkboard cursor-pointer">
										<LogOut className="mr-2 h-4 w-4" />
										Sign out
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</>
					) : (
						<Button
							className="bg-neon-cyan text-chalkboard-dark hover:bg-neon-cyan/90 font-semibold"
						>
							Sign In
						</Button>
					)}
				</div>
			</div>

			{/* Mobile Navigation */}
			<nav className="md:hidden flex items-center justify-around border-t border-chalk-dim/30 bg-chalkboard/95 px-2 py-2">
				{navItems.map((item) => {
					const Icon = item.icon;
					const isActive = pathname === item.href;
					return (
						<Link
							key={item.href}
							href={item.href}
							className={cn(
								"flex flex-col items-center gap-1 px-3 py-2 rounded-md text-xs font-medium transition-all",
								isActive
									? "text-neon-cyan"
									: "text-chalk-gray hover:text-chalk-white"
							)}
						>
							<Icon className="h-5 w-5" />
							{item.label}
						</Link>
					);
				})}
			</nav>
		</header>
	);
}
