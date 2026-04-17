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
		<header className="sticky top-0 z-50 w-full border-b border-white/5 bg-chalkboard/80 backdrop-blur-md">
			<div className="container mx-auto flex h-14 items-center justify-between px-4">
				{/* Logo */}
				<Link href="/" className="flex items-center gap-2">
					<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-chalkboard-dark font-bold text-sm font-display">
						Q
					</div>
					<span className="text-lg font-display font-medium text-text-primary hidden sm:block">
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
									"flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
									isActive
										? "text-accent bg-accent/10"
										: "text-text-secondary hover:text-text-primary"
								)}
							>
								<Icon className="h-4 w-4" />
								{item.label}
							</Link>
						);
					})}
				</nav>

				{/* User Section */}
				<div className="flex items-center gap-3">
					{user ? (
						<>
							{/* Stats - minimal */}
							<div className="hidden sm:flex items-center gap-3 text-sm">
								<div className="flex items-center gap-1 text-text-secondary">
									<Star className="h-3.5 w-3.5 text-accent" />
									<span className="text-text-primary">{user.level}</span>
								</div>
								{user.streak > 0 && (
									<div className="flex items-center gap-1 text-text-secondary">
										<Flame className="h-3.5 w-3.5 text-streak-fire" />
										<span className="text-text-primary">{user.streak}</span>
									</div>
								)}
							</div>

							{/* User Menu */}
							<DropdownMenu>
								<DropdownMenuTrigger className="relative h-8 w-8 rounded-full hover:bg-white/5 outline-none cursor-pointer transition-colors">
									<Avatar className="h-8 w-8">
										<AvatarImage src={user.image} alt={user.name} />
										<AvatarFallback className="bg-accent/20 text-accent text-xs font-display">
											{user.name.charAt(0).toUpperCase()}
										</AvatarFallback>
									</Avatar>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									align="end"
									className="w-52 bg-chalkboard-light border-white/10"
								>
									<div className="flex items-center gap-2 p-2">
										<Avatar className="h-7 w-7">
											<AvatarImage src={user.image} alt={user.name} />
											<AvatarFallback className="bg-accent/20 text-accent text-xs">
												{user.name.charAt(0).toUpperCase()}
											</AvatarFallback>
										</Avatar>
										<div className="flex flex-col">
											<span className="text-sm font-medium text-text-primary">
												{user.name}
											</span>
											<span className="text-xs text-text-muted">
												{user.email}
											</span>
										</div>
									</div>
									<DropdownMenuSeparator className="bg-white/10" />
									<DropdownMenuItem className="text-text-primary hover:bg-white/5 focus:bg-white/5 cursor-pointer">
										<User className="mr-2 h-4 w-4 text-text-muted" />
										Profile
									</DropdownMenuItem>
									<DropdownMenuItem className="text-text-primary hover:bg-white/5 focus:bg-white/5 cursor-pointer">
										<Settings className="mr-2 h-4 w-4 text-text-muted" />
										Settings
									</DropdownMenuItem>
									<DropdownMenuSeparator className="bg-white/10" />
									<DropdownMenuItem className="text-streak-fire hover:bg-white/5 focus:bg-white/5 cursor-pointer">
										<LogOut className="mr-2 h-4 w-4" />
										Sign out
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</>
					) : (
						<Button className="btn-primary text-sm py-1.5 px-3">
							Sign In
						</Button>
					)}
				</div>
			</div>

			{/* Mobile Navigation */}
			<nav className="md:hidden flex items-center justify-around border-t border-white/5 bg-chalkboard px-2 py-2">
				{navItems.map((item) => {
					const Icon = item.icon;
					const isActive = pathname === item.href;
					return (
						<Link
							key={item.href}
							href={item.href}
							className={cn(
								"flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-md text-xs transition-colors",
								isActive
									? "text-accent"
									: "text-text-muted hover:text-text-primary"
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