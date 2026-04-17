"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navigation } from "@/components/navigation";
import {
	Users,
	Zap,
	Star,
	ArrowLeft,
	BookOpen,
	Clock,
	Play,
	Trophy,
	Flame,
	Target,
	Shield,
	Sparkles,
	Swords,
	Hash,
	Lock,
	Share2,
	Bell,
} from "lucide-react";

// Room color class map
const roomColorClasses: Record<string, { bg: string; text: string; border: string }> = {
	"neon-cyan": { bg: "bg-neon-cyan/20", text: "text-neon-cyan", border: "border-neon-cyan/30" },
	"neon-purple": { bg: "bg-neon-purple/20", text: "text-neon-purple", border: "border-neon-purple/30" },
	"neon-pink": { bg: "bg-neon-pink/20", text: "text-neon-pink", border: "border-neon-pink/30" },
	"neon-yellow": { bg: "bg-neon-yellow/20", text: "text-neon-yellow", border: "border-neon-yellow/30" },
	"neon-green": { bg: "bg-neon-green/20", text: "text-neon-green", border: "border-neon-green/30" },
	"neon-orange": { bg: "bg-neon-orange/20", text: "text-neon-orange", border: "border-neon-orange/30" },
};

// Game mode icons
const gameModeIcons: Record<string, typeof Zap> = {
	blitz: Zap,
	survival: Shield,
	team: Users,
	classic: Target,
	blind: Sparkles,
};

const gameModeColors: Record<string, string> = {
	blitz: "text-neon-yellow",
	survival: "text-neon-green",
	team: "text-neon-cyan",
	classic: "text-neon-purple",
	blind: "text-neon-pink",
};

// Mock room data
const mockRoom = {
	id: "1",
	name: "Computer Science 101",
	description: "Learn the basics of programming, algorithms, and data structures. Perfect for beginners and intermediate learners looking to solidify their CS knowledge.",
	category: "Computer Science",
	color: "neon-cyan",
	memberCount: 156,
	activeGames: 3,
	rating: 4.8,
	isPrivate: false,
	createdAt: "2024-01-15",
	classes: [
		{
			id: "c1",
			name: "Variables & Data Types",
			description: "Master the fundamentals of variables, types, and type systems",
			quizCount: 8,
			completedCount: 5,
			difficulty: "Beginner" as const,
			gameModes: ["classic", "blitz"],
		},
		{
			id: "c2",
			name: "Control Flow & Loops",
			description: "If statements, switches, for loops, while loops, and more",
			quizCount: 12,
			completedCount: 3,
			difficulty: "Beginner" as const,
			gameModes: ["classic", "blitz", "survival"],
		},
		{
			id: "c3",
			name: "Functions & Scope",
			description: "Parameters, return values, closures, and scope chains",
			quizCount: 10,
			completedCount: 0,
			difficulty: "Intermediate" as const,
			gameModes: ["classic", "team", "blitz"],
		},
		{
			id: "c4",
			name: "Data Structures",
			description: "Arrays, linked lists, stacks, queues, and hash maps",
			quizCount: 15,
			completedCount: 0,
			difficulty: "Intermediate" as const,
			gameModes: ["classic", "survival", "team", "blitz"],
		},
		{
			id: "c5",
			name: "Algorithms",
			description: "Sorting, searching, recursion, and Big O notation",
			quizCount: 20,
			completedCount: 0,
			difficulty: "Advanced" as const,
			gameModes: ["classic", "survival", "blind"],
		},
	],
	leaderboard: [
		{ id: "u1", name: "Sarah K.", xp: 12450, level: 15, streak: 14 },
		{ id: "u2", name: "Mike R.", xp: 10200, level: 12, streak: 7 },
		{ id: "u3", name: "Alex S.", xp: 8900, level: 10, streak: 21 },
		{ id: "u4", name: "Jordan P.", xp: 7650, level: 9, streak: 3 },
		{ id: "u5", name: "Casey L.", xp: 5400, level: 7, streak: 5 },
	],
};

const difficultyColors: Record<string, { bg: string; text: string }> = {
	Beginner: { bg: "bg-neon-green/20", text: "text-neon-green" },
	Intermediate: { bg: "bg-neon-yellow/20", text: "text-neon-yellow" },
	Advanced: { bg: "bg-streak-fire/20", text: "text-streak-fire" },
};

export default function RoomDetailPage() {
	const params = useParams();
	const roomId = params.id as string;
	const room = mockRoom; // In real app, fetch by roomId
	const colors = roomColorClasses[room.color] ?? roomColorClasses["neon-cyan"];

	return (
		<div className="min-h-screen bg-chalkboard">
			<Navigation
				user={{
					id: "1",
					name: "Alex Student",
					email: "alex@example.com",
					level: 5,
					xp: 2450,
					streak: 7,
				}}
			/>

			<main className="container mx-auto px-4 py-8">
				{/* Back Button */}
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					className="mb-6"
				>
					<Link
						href="/rooms"
						className="inline-flex items-center gap-2 text-chalk-gray hover:text-neon-cyan transition-colors"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to Rooms
					</Link>
				</motion.div>

				{/* Room Header */}
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					className="mb-8"
				>
					<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
						<div className="flex-1">
							<div className="flex items-center gap-3 mb-3">
								<Badge variant="secondary" className={`${colors.bg} ${colors.text}`}>
									{room.category}
								</Badge>
								{room.isPrivate && (
									<Badge variant="secondary" className="bg-chalk-dim/20 text-chalk-dim">
										<Lock className="h-3 w-3 mr-1" />
										Private
									</Badge>
								)}
							</div>
							<h1 className="text-3xl md:text-4xl font-bold text-chalk-white mb-2">
								{room.name}
							</h1>
							<p className="text-chalk-gray max-w-2xl">{room.description}</p>
						</div>
						<div className="flex gap-3">
							<Button
								variant="outline"
								className="border-chalk-dim text-chalk-gray hover:text-neon-cyan hover:border-neon-cyan"
							>
								<Bell className="mr-2 h-4 w-4" />
								Follow
							</Button>
							<Button
								variant="outline"
								className="border-chalk-dim text-chalk-gray hover:text-neon-cyan hover:border-neon-cyan"
							>
								<Share2 className="mr-2 h-4 w-4" />
								Share
							</Button>
							<Button className="bg-neon-cyan text-chalkboard-dark hover:bg-neon-cyan/90 font-semibold">
								<Play className="mr-2 h-4 w-4" />
								Quick Play
							</Button>
						</div>
					</div>

					{/* Stats Row */}
					<div className="flex flex-wrap gap-6 mt-6">
						<div className="flex items-center gap-2 text-chalk-gray">
							<Users className="h-4 w-4" />
							<span>{room.memberCount} members</span>
						</div>
						<div className="flex items-center gap-2 text-chalk-gray">
							<BookOpen className="h-4 w-4" />
							<span>{room.classes.length} classes</span>
						</div>
						<div className="flex items-center gap-2 text-chalk-gray">
							<Zap className="h-4 w-4" />
							<span>{room.activeGames} active games</span>
						</div>
						<div className="flex items-center gap-2 text-chalk-gray">
							<Star className="h-4 w-4" />
							<span>{room.rating} rating</span>
						</div>
					</div>
				</motion.div>

				{/* Main Content */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Classes */}
					<div className="lg:col-span-2">
						<h2 className="text-xl font-bold text-chalk-white mb-4 flex items-center gap-2">
							<BookOpen className="h-5 w-5 text-neon-cyan" />
							Classes
						</h2>
						<div className="space-y-4">
							{room.classes.map((cls, index) => {
								const progress = Math.round(
									(cls.completedCount / cls.quizCount) * 100
								);
								const diffColor =
									difficultyColors[cls.difficulty] ?? difficultyColors["Beginner"];

								return (
									<motion.div
										key={cls.id}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.05 * index }}
									>
										<Card className="bg-chalkboard-light border-chalk-dim hover:border-neon-cyan/30 transition-all cursor-pointer group">
											<CardContent className="p-5">
												<div className="flex items-start justify-between mb-3">
													<div className="flex-1">
														<div className="flex items-center gap-2 mb-1">
															<h3 className="font-bold text-chalk-white group-hover:text-neon-cyan transition-colors">
																{cls.name}
															</h3>
															<Badge
																variant="secondary"
																className={`${diffColor.bg} ${diffColor.text} text-xs`}
															>
																{cls.difficulty}
															</Badge>
														</div>
														<p className="text-sm text-chalk-gray">
															{cls.description}
														</p>
													</div>
													<Button
														variant="ghost"
														size="sm"
														className="text-neon-cyan hover:bg-neon-cyan/10"
													>
														<Play className="h-4 w-4" />
													</Button>
												</div>

												{/* Progress */}
												<div className="flex items-center gap-3 mb-3">
													<Progress
														value={progress}
														className="h-1.5 flex-1 bg-chalkboard-dark"
													/>
													<span className="text-xs text-chalk-dim">
														{cls.completedCount}/{cls.quizCount}
													</span>
												</div>

												{/* Game Modes */}
												<div className="flex flex-wrap gap-2">
													{cls.gameModes.map((mode) => {
														const ModeIcon = gameModeIcons[mode] ?? Target;
														const modeColor = gameModeColors[mode] ?? "text-chalk-gray";
														return (
															<div
																key={mode}
																className={`flex items-center gap-1 px-2 py-1 rounded-md bg-chalkboard text-xs ${modeColor}`}
															>
																<ModeIcon className="h-3 w-3" />
																<span className="capitalize">{mode}</span>
															</div>
														);
													})}
												</div>
											</CardContent>
										</Card>
									</motion.div>
								);
							})}
						</div>
					</div>

					{/* Sidebar */}
					<div className="space-y-6">
						{/* Leaderboard */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.3 }}
						>
							<Card className="bg-chalkboard-light border-chalk-dim">
								<CardHeader>
									<CardTitle className="text-chalk-white flex items-center gap-2">
										<Trophy className="h-5 w-5 text-xp-gold" />
										Leaderboard
									</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="space-y-3">
										{room.leaderboard.map((user, index) => (
											<div
												key={user.id}
												className="flex items-center gap-3 p-2 rounded-lg bg-chalkboard"
											>
												<div
													className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
														index === 0
															? "bg-xp-gold text-chalkboard-dark"
															: index === 1
																? "bg-chalk-gray text-chalkboard-dark"
																: index === 2
																	? "bg-neon-orange text-chalkboard-dark"
																	: "bg-chalk-dim/30 text-chalk-gray"
													}`}
												>
													{index + 1}
												</div>
												<div className="flex-1 min-w-0">
													<div className="text-sm font-medium text-chalk-white truncate">
														{user.name}
													</div>
													<div className="text-xs text-chalk-dim">
														Lvl {user.level} • {user.xp.toLocaleString()} XP
													</div>
												</div>
												{user.streak > 0 && (
													<Badge
														variant="secondary"
														className="bg-streak-fire/20 text-streak-fire text-xs"
													>
														<Flame className="h-3 w-3 mr-0.5" />
														{user.streak}
													</Badge>
												)}
											</div>
										))}
									</div>
								</CardContent>
							</Card>
						</motion.div>

						{/* Quick Actions */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.4 }}
						>
							<Card className="bg-chalkboard-light border-chalk-dim">
								<CardHeader>
									<CardTitle className="text-chalk-white flex items-center gap-2">
										<Swords className="h-5 w-5 text-neon-pink" />
										Quick Actions
									</CardTitle>
								</CardHeader>
								<CardContent className="space-y-2">
									<Button className="w-full justify-start bg-neon-cyan/10 text-neon-cyan hover:bg-neon-cyan/20 border border-neon-cyan/30">
										<Zap className="mr-2 h-4 w-4" />
										Blitz Game
									</Button>
									<Button className="w-full justify-start bg-neon-green/10 text-neon-green hover:bg-neon-green/20 border border-neon-green/30">
										<Shield className="mr-2 h-4 w-4" />
										Survival Mode
									</Button>
									<Button className="w-full justify-start bg-neon-purple/10 text-neon-purple hover:bg-neon-purple/20 border border-neon-purple/30">
										<Users className="mr-2 h-4 w-4" />
										Team Battle
									</Button>
									<Button className="w-full justify-start bg-neon-pink/10 text-neon-pink hover:bg-neon-pink/20 border border-neon-pink/30">
										<Sparkles className="mr-2 h-4 w-4" />
										Blind Mode
									</Button>
								</CardContent>
							</Card>
						</motion.div>
					</div>
				</div>
			</main>
		</div>
	);
}