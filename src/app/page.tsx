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

// Game modes
const gameModes = [
	{
		id: "blitz",
		name: "Blitz",
		description: "Speed run - fastest correct answers win",
		icon: Zap,
		color: "text-neon-yellow",
		bgColor: "bg-neon-yellow/10",
		borderColor: "border-neon-yellow/30",
	},
	{
		id: "survival",
		name: "Survival",
		description: "3 lives, last one standing wins",
		icon: Shield,
		color: "text-neon-green",
		bgColor: "bg-neon-green/10",
		borderColor: "border-neon-green/30",
	},
	{
		id: "team",
		name: "Team Battle",
		description: "2v2 or 3v3 team competitions",
		icon: Users,
		color: "text-neon-cyan",
		bgColor: "bg-neon-cyan/10",
		borderColor: "border-neon-cyan/30",
	},
	{
		id: "classic",
		name: "Classic",
		description: "Traditional quiz with points",
		icon: Target,
		color: "text-neon-purple",
		bgColor: "bg-neon-purple/10",
		borderColor: "border-neon-purple/30",
	},
	{
		id: "blind",
		name: "Blind Mode",
		description: "No answers shown until everyone picks",
		icon: Sparkles,
		color: "text-neon-pink",
		bgColor: "bg-neon-pink/10",
		borderColor: "border-neon-pink/30",
	},
];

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
				{/* Hero Section */}
				<section className="mb-12">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="text-center"
					>
						<h1 className="text-4xl md:text-6xl font-bold mb-4">
							<span className="text-glow-cyan">Ready to</span>{" "}
							<span className="text-glow-pink">Quiz?</span>
						</h1>
						<p className="text-chalk-gray text-lg md:text-xl max-w-2xl mx-auto mb-8">
							Join rooms, compete with friends, and level up your knowledge in
							neon-lit quiz battles.
						</p>
						<div className="flex flex-wrap justify-center gap-4">
							<Button
								size="lg"
								className="bg-neon-cyan text-chalkboard-dark hover:bg-neon-cyan/90 font-bold text-lg px-8"
							>
								<Gamepad2 className="mr-2 h-5 w-5" />
								Quick Play
							</Button>
							<Link href="/rooms">
								<Button
									variant="outline"
									size="lg"
									className="border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-chalkboard-dark font-bold text-lg px-8"
								>
									<Users className="mr-2 h-5 w-5" />
									Browse Rooms
								</Button>
							</Link>
						</div>
					</motion.div>
				</section>

				{/* Stats Grid */}
				<section className="mb-12">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{/* Level Card */}
						<motion.div
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.1 }}
						>
							<Card className="bg-chalkboard-light border-chalk-dim overflow-hidden">
								<CardHeader className="pb-2">
									<CardTitle className="text-chalk-white flex items-center gap-2">
										<Star className="h-5 w-5 text-neon-yellow" />
										Level {level}
									</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="flex items-center justify-between mb-2">
										<span className="text-sm text-chalk-gray">
											{currentLevelXp} / {xpForNextLevel} XP
										</span>
										<span className="text-sm text-neon-cyan font-medium">
											{progress}%
										</span>
									</div>
									<Progress
										value={progress}
										className="h-2 bg-chalkboard-dark"
									/>
									<p className="text-xs text-chalk-dim mt-2">
										{mockUser.totalXp.toLocaleString()} total XP earned
									</p>
								</CardContent>
							</Card>
						</motion.div>

						{/* Streak Card */}
						<motion.div
							initial={{ opacity: 0, y: -20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
						>
							<Card className="bg-chalkboard-light border-chalk-dim overflow-hidden">
								<CardHeader className="pb-2">
									<CardTitle className="text-chalk-white flex items-center gap-2">
										<Flame className="h-5 w-5 text-streak-fire" />
										Streak
									</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="flex items-center gap-3">
										<div className="text-4xl font-bold text-streak-fire">
											{mockUser.streak}
										</div>
										<div className="text-sm text-chalk-gray">
											days in a row
											<br />
											<span className="text-neon-orange">
												Keep it up!
											</span>
										</div>
									</div>
								</CardContent>
							</Card>
						</motion.div>

						{/* Stats Card */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.3 }}
						>
							<Card className="bg-chalkboard-light border-chalk-dim overflow-hidden">
								<CardHeader className="pb-2">
									<CardTitle className="text-chalk-white flex items-center gap-2">
										<Trophy className="h-5 w-5 text-neon-purple" />
										Stats
									</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="grid grid-cols-2 gap-4">
										<div>
											<div className="text-2xl font-bold text-chalk-white">
												{mockUser.quizzesPlayed}
											</div>
											<div className="text-xs text-chalk-gray">Quizzes Played</div>
										</div>
										<div>
											<div className="text-2xl font-bold text-neon-green">
												{mockUser.quizzesWon}
											</div>
											<div className="text-xs text-chalk-gray">Victories</div>
										</div>
									</div>
								</CardContent>
							</Card>
						</motion.div>
					</div>
				</section>

				{/* Game Modes */}
				<section className="mb-12">
					<h2 className="text-2xl font-bold text-chalk-white mb-6 flex items-center gap-2">
						<Swords className="h-6 w-6 text-neon-pink" />
						Game Modes
					</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
						{gameModes.map((mode, index) => {
							const Icon = mode.icon;
							return (
								<motion.div
									key={mode.id}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.1 * index }}
								>
									<Card
										className={`${mode.bgColor} ${mode.borderColor} border-2 cursor-pointer transition-all hover:scale-105 hover:shadow-lg`}
									>
										<CardContent className="p-4">
											<Icon className={`h-8 w-8 ${mode.color} mb-3`} />
											<h3 className="font-bold text-chalk-white mb-1">{mode.name}</h3>
											<p className="text-xs text-chalk-gray">{mode.description}</p>
										</CardContent>
									</Card>
								</motion.div>
							);
						})}
					</div>
				</section>

				{/* Featured Rooms */}
				<section className="mb-12">
					<div className="flex items-center justify-between mb-6">
						<h2 className="text-2xl font-bold text-chalk-white flex items-center gap-2">
							<Users className="h-6 w-6 text-neon-cyan" />
							Featured Rooms
						</h2>
						<Link href="/rooms">
							<Button
								variant="ghost"
								className="text-neon-cyan hover:text-neon-cyan hover:bg-neon-cyan/10"
							>
								View All
								<ArrowRight className="ml-2 h-4 w-4" />
							</Button>
						</Link>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{featuredRooms.map((room, index) => (
							<motion.div
								key={room.id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.1 * index }}
							>
								<Link href={`/rooms/${room.id}`}>
									<Card className="bg-chalkboard-light border-chalk-dim hover:border-neon-cyan/50 transition-all cursor-pointer group">
										<CardContent className="p-6">
											<div className="flex items-start justify-between mb-4">
												<Badge
													variant="secondary"
													className={`${roomColorClasses[room.color]?.bg ?? "bg-neon-cyan/20"} ${roomColorClasses[room.color]?.text ?? "text-neon-cyan"}`}
												>
													{room.tag}
												</Badge>
												{room.activeGames > 0 && (
													<Badge
														variant="default"
														className="bg-neon-green/20 text-neon-green"
													>
														<Zap className="h-3 w-3 mr-1" />
														{room.activeGames} Active
													</Badge>
												)}
											</div>
											<h3 className="text-lg font-bold text-chalk-white mb-2 group-hover:text-neon-cyan transition-colors">
												{room.name}
											</h3>
											<p className="text-sm text-chalk-gray mb-4">
												{room.description}
											</p>
											<div className="flex items-center text-sm text-chalk-dim">
												<Users className="h-4 w-4 mr-1" />
												{room.memberCount} members
											</div>
										</CardContent>
									</Card>
								</Link>
							</motion.div>
						))}
					</div>
				</section>

				{/* Achievements & Power-ups */}
				<section className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{/* Recent Achievements */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.4 }}
					>
						<Card className="bg-chalkboard-light border-chalk-dim">
							<CardHeader>
								<CardTitle className="text-chalk-white flex items-center gap-2">
									<Trophy className="h-5 w-5 text-xp-gold" />
									Recent Achievements
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="space-y-3">
									{unlockedAchievements.length > 0 ? (
										unlockedAchievements.map((achievement) => (
											<div
												key={achievement.id}
												className="flex items-center gap-3 p-3 rounded-lg bg-chalkboard border border-chalk-dim/50"
											>
												<span className="text-2xl">{achievement.icon}</span>
												<div className="flex-1">
													<div className="font-medium text-chalk-white">
														{achievement.name}
													</div>
													<div className="text-xs text-chalk-gray">
														{achievement.description}
													</div>
												</div>
												<Badge
													variant="secondary"
													className="bg-xp-gold/20 text-xp-gold"
												>
													+{achievement.xpReward} XP
												</Badge>
											</div>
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
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.5 }}
					>
						<Card className="bg-chalkboard-light border-chalk-dim">
							<CardHeader>
								<CardTitle className="text-chalk-white flex items-center gap-2">
									<Sparkles className="h-5 w-5 text-neon-pink" />
									Power-ups
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-2 gap-3">
									{POWER_UPS.map((powerUp) => (
										<div
											key={powerUp.id}
											className="p-3 rounded-lg bg-chalkboard border border-chalk-dim/50 hover:border-neon-pink/30 transition-colors cursor-pointer"
										>
											<div className="text-2xl mb-1">{powerUp.icon}</div>
											<div className="font-medium text-chalk-white text-sm">
												{powerUp.name}
											</div>
											<div className="text-xs text-chalk-gray">
												{powerUp.description}
											</div>
										</div>
									))}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</section>
			</main>
		</div>
	);
}
