"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navigation } from "@/components/navigation";
import {
	Gamepad2,
	Users,
	Trophy,
	Zap,
	Flame,
	Star,
	ArrowRight,
	Sparkles,
	Target,
	Shield,
	Swords,
	Crown,
	Bolt,
	Brain,
} from "lucide-react";
import { getLevelFromXp, ACHIEVEMENTS, POWER_UPS } from "@/lib/gamification";

// Mock user data - replace with actual auth data
const mockUser = {
	id: "1",
	name: "Alex Student",
	email: "alex@example.com",
	image: undefined as string | undefined,
	totalXp: 2450,
	streak: 7,
	quizzesPlayed: 23,
	quizzesWon: 12,
	achievements: ["first_quiz", "winner"],
};

// Room color class map (Tailwind needs full class names for JIT)
const roomColorClasses: Record<string, { bg: string; text: string }> = {
	"neon-cyan": { bg: "bg-neon-cyan/20", text: "text-neon-cyan" },
	"neon-purple": { bg: "bg-neon-purple/20", text: "text-neon-purple" },
	"neon-pink": { bg: "bg-neon-pink/20", text: "text-neon-pink" },
};

// Mock rooms data
const featuredRooms = [
	{
		id: "1",
		name: "Computer Science 101",
		description: "Learn the basics of programming",
		memberCount: 156,
		activeGames: 3,
		tag: "Programming",
		color: "neon-cyan",
	},
	{
		id: "2",
		name: "History Buffs",
		description: "World history quizzes and discussions",
		memberCount: 89,
		activeGames: 1,
		tag: "History",
		color: "neon-purple",
	},
	{
		id: "3",
		name: "Math Wizards",
		description: "Advanced mathematics challenges",
		memberCount: 234,
		activeGames: 5,
		tag: "Mathematics",
		color: "neon-pink",
	},
];

// Game modes - varied sizes for visual hierarchy
const gameModes = [
	{
		id: "blitz",
		name: "Blitz",
		description: "Speed run - fastest correct answers win",
		icon: Zap,
		color: "text-neon-yellow",
		bgColor: "bg-neon-yellow/10",
		borderColor: "border-neon-yellow/30",
		featured: true,
	},
	{
		id: "survival",
		name: "Survival",
		description: "3 lives, last one standing wins",
		icon: Shield,
		color: "text-neon-green",
		bgColor: "bg-neon-green/10",
		borderColor: "border-neon-green/30",
		featured: false,
	},
	{
		id: "team",
		name: "Team Battle",
		description: "2v2 or 3v3 team competitions",
		icon: Users,
		color: "text-neon-cyan",
		bgColor: "bg-neon-cyan/10",
		borderColor: "border-neon-cyan/30",
		featured: false,
	},
	{
		id: "classic",
		name: "Classic",
		description: "Traditional quiz with points",
		icon: Target,
		color: "text-neon-purple",
		bgColor: "bg-neon-purple/10",
		borderColor: "border-neon-purple/30",
		featured: false,
	},
	{
		id: "blind",
		name: "Blind Mode",
		description: "No answers shown until everyone picks",
		icon: Sparkles,
		color: "text-neon-pink",
		bgColor: "bg-neon-pink/10",
		borderColor: "border-neon-pink/30",
		featured: true,
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.08 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
	const { level, currentLevelXp, xpForNextLevel, progress } = getLevelFromXp(
		mockUser.totalXp
	);

	const unlockedAchievements = ACHIEVEMENTS.filter((a) =>
		mockUser.achievements.includes(a.id)
	);

	return (
		<div className="min-h-screen bg-chalkboard">
			<Navigation
				user={{
					...mockUser,
					level,
					xp: mockUser.totalXp,
				}}
			/>

			<main className="container mx-auto px-4 py-8">
				{/* ===== HERO SECTION - Asymmetric, oversized ===== */}
				<section className="mb-16 relative overflow-hidden">
					{/* Decorative background elements */}
					<div className="absolute -top-20 -right-20 w-72 h-72 bg-neon-cyan/5 rounded-full blur-3xl" />
					<div className="absolute -bottom-10 -left-20 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
					<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-pink/3 rounded-full blur-[100px]" />

					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
						className="relative z-10"
					>
						{/* Asymmetric hero layout */}
						<div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
							{/* Left: oversized typography */}
							<div className="flex-1 text-center lg:text-left">
								<motion.div
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ delay: 0.1, duration: 0.4 }}
									className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-sm font-display mb-6"
								>
									<Bolt className="h-3.5 w-3.5" />
									7-day streak active
								</motion.div>

								<h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] mb-6 tracking-tight">
									<span className="gradient-text">Ready</span>
									<br />
									<span className="text-glow-pink">to Quiz?</span>
								</h1>

								<p className="text-chalk-gray text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
									Join rooms, compete with friends, and level up your knowledge in
									<span className="text-neon-cyan font-medium"> neon-lit </span>
									quiz battles.
								</p>

								<div className="flex flex-wrap justify-center lg:justify-start gap-4">
									<Button
										size="lg"
										className="neon-btn neon-btn-primary text-lg px-8 h-12 rounded-xl"
									>
										<Gamepad2 className="mr-2 h-5 w-5" />
										Quick Play
									</Button>
									<Link href="/rooms">
										<Button
											variant="outline"
											size="lg"
											className="neon-btn neon-btn-secondary text-lg px-8 h-12 rounded-xl"
										>
											<Users className="mr-2 h-5 w-5" />
											Browse Rooms
										</Button>
									</Link>
								</div>
							</div>

							{/* Right: floating stats card cluster */}
							<div className="flex-shrink-0 relative w-full max-w-sm lg:max-w-md">
								{/* Main level card */}
								<motion.div
									initial={{ opacity: 0, y: 40 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.2, duration: 0.5 }}
									className="glass rounded-2xl p-6 glow-cyan"
								>
									<div className="flex items-center gap-4 mb-4">
										<div className="level-badge text-lg">{level}</div>
										<div className="flex-1">
											<div className="text-sm text-chalk-gray font-display">Level Progress</div>
											<div className="text-xl font-bold text-chalk-white font-display">
												{currentLevelXp} / {xpForNextLevel} XP
											</div>
										</div>
									</div>
									<Progress
										value={progress}
										className="h-3 bg-chalkboard-dark rounded-full"
									/>
									<div className="flex justify-between mt-2 text-xs text-chalk-dim">
										<span>{progress}% to next level</span>
										<span className="text-neon-cyan">{mockUser.totalXp.toLocaleString()} total XP</span>
									</div>
								</motion.div>

								{/* Floating streak badge */}
								<motion.div
									initial={{ opacity: 0, x: 20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.4, duration: 0.4 }}
									className="absolute -top-4 -right-4 animate-float"
								>
									<div className="streak-badge text-base px-4 py-2 shadow-lg">
										<Flame className="h-4 w-4" />
										{mockUser.streak} days
									</div>
								</motion.div>

								{/* Floating stats pill */}
								<motion.div
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.5, duration: 0.4 }}
									className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2 flex items-center gap-3 shadow-lg"
								>
									<div className="flex items-center gap-1.5">
										<Trophy className="h-4 w-4 text-xp-gold" />
										<span className="text-sm font-bold text-chalk-white">{mockUser.quizzesWon}</span>
									</div>
									<div className="w-px h-4 bg-chalk-dim" />
									<div className="flex items-center gap-1.5">
										<Star className="h-4 w-4 text-neon-purple" />
										<span className="text-sm font-bold text-chalk-white">{mockUser.quizzesPlayed}</span>
									</div>
								</motion.div>
							</div>
						</div>
					</motion.div>
				</section>

				{/* ===== GAME MODES - Broken grid ===== */}
				<section className="mb-16">
					<div className="flex items-center gap-3 mb-8">
						<div className="p-2 rounded-lg bg-neon-pink/10 border border-neon-pink/30">
							<Swords className="h-5 w-5 text-neon-pink" />
						</div>
						<h2 className="text-2xl font-display font-bold text-chalk-white">
							Game Modes
						</h2>
						<div className="flex-1 h-px bg-gradient-to-r from-neon-pink/30 to-transparent ml-4" />
					</div>

					<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
						{gameModes.map((mode, index) => {
							const Icon = mode.icon;
							// Featured modes get larger cards
							const isFeatured = mode.featured;
							return (
								<motion.div
									key={mode.id}
									variants={itemVariants}
									initial="hidden"
									animate="visible"
									transition={{ delay: 0.05 * index }}
									className={isFeatured ? "col-span-2 sm:col-span-1 row-span-1" : ""}
								>
									<Card
										className={`${mode.bgColor} ${mode.borderColor} border-2 cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:shadow-xl group ${isFeatured ? "h-full" : "h-full"}`}
									>
										<CardContent className="p-4 md:p-5">
											<div className={`${isFeatured ? "mb-3" : "mb-2"}`}>
												<Icon className={`h-8 w-8 ${mode.color} mb-3 group-hover:scale-110 transition-transform`} />
											</div>
											<h3 className={`font-display font-bold text-chalk-white mb-1 ${isFeatured ? "text-lg" : ""}`}>
												{mode.name}
											</h3>
											<p className="text-xs text-chalk-gray leading-relaxed">{mode.description}</p>
										</CardContent>
									</Card>
								</motion.div>
							);
						})}
					</div>
				</section>

				{/* ===== FEATURED ROOMS - Varied card sizes ===== */}
				<section className="mb-16">
					<div className="flex items-center justify-between mb-8">
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
								<Users className="h-5 w-5 text-neon-cyan" />
							</div>
							<h2 className="text-2xl font-display font-bold text-chalk-white">
								Featured Rooms
							</h2>
						</div>
						<Link href="/rooms">
							<Button
								variant="ghost"
								className="text-neon-cyan hover:text-neon-cyan hover:bg-neon-cyan/10 font-display"
							>
								View All
								<ArrowRight className="ml-2 h-4 w-4" />
							</Button>
						</Link>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{/* First room - larger/featured */}
						<motion.div
							variants={itemVariants}
							initial="hidden"
							animate="visible"
							className="md:row-span-2"
						>
							<Link href={`/rooms/${featuredRooms[0].id}`}>
								<Card className="bg-chalkboard-light border-chalk-dim hover:border-neon-cyan/50 transition-all duration-300 cursor-pointer group h-full chalk-card-hover">
									<CardContent className="p-6 md:p-8 flex flex-col h-full">
										<div className="flex items-start justify-between mb-4">
											<Badge
												variant="secondary"
												className={`${roomColorClasses[featuredRooms[0].color]?.bg ?? "bg-neon-cyan/20"} ${roomColorClasses[featuredRooms[0].color]?.text ?? "text-neon-cyan"}`}
											>
												{featuredRooms[0].tag}
											</Badge>
											{featuredRooms[0].activeGames > 0 && (
												<Badge className="bg-neon-green/20 text-neon-green border-neon-green/30 animate-pulse-glow">
													<Zap className="h-3 w-3 mr-1" />
													{featuredRooms[0].activeGames} Active
												</Badge>
											)}
										</div>
										<h3 className="text-2xl font-display font-bold text-chalk-white mb-3 group-hover:text-neon-cyan transition-colors">
											{featuredRooms[0].name}
										</h3>
										<p className="text-chalk-gray mb-6 flex-1 leading-relaxed">
											{featuredRooms[0].description}. Perfect for beginners and intermediate learners looking to level up their skills.
										</p>
										<div className="flex items-center justify-between mt-auto">
											<div className="flex items-center text-sm text-chalk-dim">
												<Users className="h-4 w-4 mr-1.5" />
												{featuredRooms[0].memberCount} members
											</div>
											<ArrowRight className="h-5 w-5 text-chalk-dim group-hover:text-neon-cyan group-hover:translate-x-1 transition-all" />
										</div>
									</CardContent>
								</Card>
							</Link>
						</motion.div>

						{/* Other rooms */}
						{featuredRooms.slice(1).map((room, index) => (
							<motion.div
								key={room.id}
								variants={itemVariants}
								initial="hidden"
								animate="visible"
								transition={{ delay: 0.1 * (index + 1) }}
							>
								<Link href={`/rooms/${room.id}`}>
									<Card className="bg-chalkboard-light border-chalk-dim hover:border-neon-cyan/50 transition-all duration-300 cursor-pointer group chalk-card-hover">
										<CardContent className="p-6">
											<div className="flex items-start justify-between mb-4">
												<Badge
													variant="secondary"
													className={`${roomColorClasses[room.color]?.bg ?? "bg-neon-cyan/20"} ${roomColorClasses[room.color]?.text ?? "text-neon-cyan"}`}
												>
													{room.tag}
												</Badge>
												{room.activeGames > 0 && (
													<Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
														<Zap className="h-3 w-3 mr-1" />
														{room.activeGames} Active
													</Badge>
												)}
											</div>
											<h3 className="text-lg font-display font-bold text-chalk-white mb-2 group-hover:text-neon-cyan transition-colors">
												{room.name}
											</h3>
											<p className="text-sm text-chalk-gray mb-4">
												{room.description}
											</p>
											<div className="flex items-center justify-between">
												<div className="flex items-center text-sm text-chalk-dim">
													<Users className="h-4 w-4 mr-1" />
													{room.memberCount} members
												</div>
												<ArrowRight className="h-4 w-4 text-chalk-dim group-hover:text-neon-cyan group-hover:translate-x-1 transition-all" />
											</div>
										</CardContent>
									</Card>
								</Link>
							</motion.div>
						))}
					</div>
				</section>

				{/* ===== ACHIEVEMENTS & POWER-UPS - Glass cards ===== */}
				<section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
					{/* Recent Achievements */}
					<motion.div
						variants={itemVariants}
						initial="hidden"
						animate="visible"
					>
						<Card className="glass border-chalk-dim/30 overflow-hidden">
							<CardHeader>
								<CardTitle className="text-chalk-white flex items-center gap-2 font-display">
									<div className="p-1.5 rounded-md bg-xp-gold/10">
										<Trophy className="h-5 w-5 text-xp-gold" />
									</div>
									Recent Achievements
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="space-y-3">
									{unlockedAchievements.length > 0 ? (
										unlockedAchievements.map((achievement, i) => (
											<motion.div
												key={achievement.id}
												initial={{ opacity: 0, x: -20 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ delay: 0.1 * i }}
												className="flex items-center gap-3 p-3 rounded-xl bg-chalkboard/80 border border-chalk-dim/30 hover:border-neon-purple/30 transition-colors group cursor-pointer"
											>
												<span className="text-2xl group-hover:scale-110 transition-transform">{achievement.icon}</span>
												<div className="flex-1 min-w-0">
													<div className="font-display font-medium text-chalk-white truncate">
														{achievement.name}
													</div>
													<div className="text-xs text-chalk-gray truncate">
														{achievement.description}
													</div>
												</div>
												<Badge
													variant="secondary"
													className="bg-xp-gold/20 text-xp-gold shrink-0 font-display"
												>
													+{achievement.xpReward} XP
												</Badge>
											</motion.div>
										))
									) : (
										<p className="text-chalk-gray text-center py-4">
											No achievements yet. Start playing to unlock them!
										</p>
									)}
								</div>
							</CardContent>
						</Card>
					</motion.div>

					{/* Power-ups */}
					<motion.div
						variants={itemVariants}
						initial="hidden"
						animate="visible"
					>
						<Card className="glass border-chalk-dim/30 overflow-hidden">
							<CardHeader>
								<CardTitle className="text-chalk-white flex items-center gap-2 font-display">
									<div className="p-1.5 rounded-md bg-neon-pink/10">
										<Sparkles className="h-5 w-5 text-neon-pink" />
									</div>
									Power-ups
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-2 gap-3">
									{POWER_UPS.map((powerUp, i) => (
										<motion.div
											key={powerUp.id}
											initial={{ opacity: 0, scale: 0.9 }}
											animate={{ opacity: 1, scale: 1 }}
											transition={{ delay: 0.08 * i }}
											className="p-3 rounded-xl bg-chalkboard/80 border border-chalk-dim/30 hover:border-neon-pink/40 transition-all duration-300 cursor-pointer group hover:scale-[1.02]"
										>
											<div className="text-2xl mb-1 group-hover:scale-110 transition-transform">{powerUp.icon}</div>
											<div className="font-display font-medium text-chalk-white text-sm">
												{powerUp.name}
											</div>
											<div className="text-xs text-chalk-gray">
												{powerUp.description}
											</div>
										</motion.div>
									))}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</section>
			</main>

			{/* Footer */}
			<footer className="border-t border-chalk-dim/20 mt-8">
				<div className="container mx-auto px-4 py-8">
					<div className="flex flex-col md:flex-row items-center justify-between gap-4">
						<div className="flex items-center gap-2">
							<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple text-chalkboard-dark font-bold text-sm font-display">
								Q
							</div>
							<span className="font-display font-bold text-chalk-white text-glow-cyan">
								Quizo
							</span>
						</div>
						<p className="text-sm text-chalk-dim">
							The ultimate gamified quiz platform. Learn, compete, level up.
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}