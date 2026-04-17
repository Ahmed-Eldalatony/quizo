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
	Play,
	Trophy,
	Flame,
	Target,
	Shield,
	Sparkles,
	Swords,
	Lock,
	Share2,
	Bell,
} from "lucide-react";

// Single accent color - cyan
const accentColor = "text-[#00d4aa]";
const accentBg = "bg-[#00d4aa]/15";

// Game mode icons
const gameModeIcons: Record<string, typeof Zap> = {
	blitz: Zap,
	survival: Shield,
	team: Users,
	classic: Target,
	blind: Sparkles,
};

// Mock room data
const mockRoom = {
	id: "1",
	name: "Computer Science 101",
	description: "Learn the basics of programming, algorithms, and data structures. Perfect for beginners and intermediate learners looking to solidify their CS knowledge.",
	category: "Computer Science",
	memberCount: 156,
	activeGames: 3,
	rating: 4.8,
	isPrivate: false,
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
			gameModes: ["classic", "team"],
		},
		{
			id: "c4",
			name: "Data Structures",
			description: "Arrays, linked lists, stacks, queues, and hash maps",
			quizCount: 15,
			completedCount: 0,
			difficulty: "Intermediate" as const,
			gameModes: ["classic", "survival", "team"],
		},
		{
			id: "c5",
			name: "Algorithms",
			description: "Sorting, searching, recursion, and Big O notation",
			quizCount: 20,
			completedCount: 0,
			difficulty: "Advanced" as const,
			gameModes: ["classic", "survival"],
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

const difficultyColors: Record<string, string> = {
	Beginner: "text-emerald-400",
	Intermediate: "text-amber-400",
	Advanced: "text-rose-400",
};

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.05 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 10 },
	visible: { opacity: 1, y: 0 },
};

export default function RoomDetailPage() {
	const params = useParams();
	const roomId = params.id as string;
	const room = mockRoom;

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

			<main className="container mx-auto px-4 py-8 max-w-6xl">
				{/* Back Button */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					className="mb-6"
				>
					<Link
						href="/rooms"
						className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors text-sm"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to Rooms
					</Link>
				</motion.div>

				{/* Room Header - Clean, minimal */}
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					className="mb-10"
				>
					<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
						<div className="flex-1">
							<div className="flex items-center gap-3 mb-3">
								<span className="text-xs font-medium text-accent uppercase tracking-wider">
									{room.category}
								</span>
								{room.isPrivate && (
									<span className="flex items-center gap-1 text-xs text-text-muted">
										<Lock className="h-3 w-3" />
										Private
									</span>
								)}
							</div>
							<h1 className="text-3xl md:text-4xl font-display font-semibold text-text-primary mb-3">
								{room.name}
							</h1>
							<p className="text-text-secondary max-w-2xl leading-relaxed">
								{room.description}
							</p>
						</div>
						<div className="flex gap-3">
							<Button
								variant="outline"
								className="btn-secondary"
							>
								<Share2 className="mr-2 h-4 w-4" />
								Share
							</Button>
							<Button className="btn-primary">
								<Play className="mr-2 h-4 w-4" />
								Quick Play
							</Button>
						</div>
					</div>

					{/* Stats Row - Minimal */}
					<div className="flex flex-wrap gap-6 mt-6 text-sm">
						<div className="flex items-center gap-2 text-text-secondary">
							<Users className="h-4 w-4 text-accent" />
							<span className="text-text-primary font-medium">{room.memberCount}</span> members
						</div>
						<div className="flex items-center gap-2 text-text-secondary">
							<BookOpen className="h-4 w-4 text-accent" />
							<span className="text-text-primary font-medium">{room.classes.length}</span> classes
						</div>
						<div className="flex items-center gap-2 text-text-secondary">
							<Zap className="h-4 w-4 text-accent" />
							<span className="text-text-primary font-medium">{room.activeGames}</span> active
						</div>
						<div className="flex items-center gap-2 text-text-secondary">
							<Star className="h-4 w-4 text-accent" />
							<span className="text-text-primary font-medium">{room.rating}</span> rating
						</div>
					</div>
				</motion.div>

				{/* Main Content */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Classes - Clean cards */}
					<div className="lg:col-span-2">
						<h2 className="text-lg font-display font-medium text-text-primary mb-4">
							Classes
						</h2>
						<motion.div
							variants={containerVariants}
							initial="hidden"
							animate="visible"
							className="space-y-3"
						>
							{room.classes.map((cls) => {
								const progress = Math.round(
									(cls.completedCount / cls.quizCount) * 100
								);

								return (
									<motion.div key={cls.id} variants={itemVariants}>
										<Card className="card-clean border-0">
											<CardContent className="p-5">
												<div className="flex items-start justify-between mb-2">
													<div className="flex-1">
														<div className="flex items-center gap-3 mb-1">
															<h3 className="font-display font-medium text-text-primary">
																{cls.name}
															</h3>
															<span className={`text-xs ${difficultyColors[cls.difficulty]}`}>
																{cls.difficulty}
															</span>
														</div>
														<p className="text-sm text-text-secondary">
															{cls.description}
														</p>
													</div>
													<Button
														variant="ghost"
														size="sm"
														className="text-accent hover:text-accent hover:bg-accent/10"
													>
														<Play className="h-4 w-4" />
													</Button>
												</div>

												{/* Progress - Minimal */}
												<div className="flex items-center gap-3">
													<Progress
														value={progress}
														className="h-1.5 flex-1 bg-chalkboard-dark"
													/>
													<span className="text-xs text-text-muted">
														{cls.completedCount}/{cls.quizCount}
													</span>
												</div>
											</CardContent>
										</Card>
									</motion.div>
								);
							})}
						</motion.div>
					</div>

					{/* Sidebar - Clean */}
					<div className="space-y-6">
						{/* Leaderboard */}
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
						>
							<Card className="card-clean border-0">
								<CardHeader className="pb-3">
									<CardTitle className="text-text-primary font-display font-medium text-base flex items-center gap-2">
										<Trophy className="h-4 w-4 text-xp-gold" />
										Leaderboard
									</CardTitle>
								</CardHeader>
								<CardContent className="pt-0">
									<div className="space-y-2">
										{room.leaderboard.map((user, index) => (
											<div
												key={user.id}
												className="flex items-center gap-3 p-2 rounded-lg hover:bg-chalkboard-dark/50 transition-colors"
											>
												<div
													className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-display font-medium ${
														index === 0
															? "bg-xp-gold text-chalkboard-dark"
															: index === 1
																? "bg-text-secondary text-chalkboard-dark"
																: index === 2
																	? "bg-orange-400 text-chalkboard-dark"
																	: "bg-chalkboard-dark text-text-muted"
													}`}
												>
													{index + 1}
												</div>
												<div className="flex-1 min-w-0">
													<div className="text-sm font-medium text-text-primary truncate">
														{user.name}
													</div>
													<div className="text-xs text-text-muted">
														Lvl {user.level}
													</div>
												</div>
												{user.streak > 0 && (
													<div className="flex items-center gap-1 text-xs text-streak-fire">
														<Flame className="h-3 w-3" />
														{user.streak}
													</div>
												)}
											</div>
										))}
									</div>
								</CardContent>
							</Card>
						</motion.div>

						{/* Quick Actions */}
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3 }}
						>
							<Card className="card-clean border-0">
								<CardHeader className="pb-3">
									<CardTitle className="text-text-primary font-display font-medium text-base flex items-center gap-2">
										<Swords className="h-4 w-4 text-accent" />
										Quick Play
									</CardTitle>
								</CardHeader>
								<CardContent className="pt-0 space-y-2">
									{[
										{ icon: Zap, label: "Blitz" },
										{ icon: Shield, label: "Survival" },
										{ icon: Users, label: "Team Battle" },
									].map((action) => (
										<Button
											key={action.label}
											variant="ghost"
											className="w-full justify-start text-text-secondary hover:text-text-primary hover:bg-chalkboard-dark/50"
										>
											<action.icon className="mr-3 h-4 w-4 text-accent" />
											{action.label}
										</Button>
									))}
								</CardContent>
							</Card>
						</motion.div>
					</div>
				</div>
			</main>
		</div>
	);
}