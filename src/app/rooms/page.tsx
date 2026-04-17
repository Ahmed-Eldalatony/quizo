"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Navigation } from "@/components/navigation";
import {
	Users,
	Search,
	Plus,
	Zap,
	Filter,
	BookOpen,
	GraduationCap,
	FlaskConical,
	Globe,
	Code,
	Palette,
	Music,
	ArrowRight,
	Hash,
	Lock,
	Star,
	TrendingUp,
	Clock,
} from "lucide-react";

// Room color class map (Tailwind needs full class names)
const roomColorClasses: Record<string, { bg: string; text: string; border: string }> = {
	"neon-cyan": { bg: "bg-neon-cyan/20", text: "text-neon-cyan", border: "border-neon-cyan/30" },
	"neon-purple": { bg: "bg-neon-purple/20", text: "text-neon-purple", border: "border-neon-purple/30" },
	"neon-pink": { bg: "bg-neon-pink/20", text: "text-neon-pink", border: "border-neon-pink/30" },
	"neon-yellow": { bg: "bg-neon-yellow/20", text: "text-neon-yellow", border: "border-neon-yellow/30" },
	"neon-green": { bg: "bg-neon-green/20", text: "text-neon-green", border: "border-neon-green/30" },
	"neon-orange": { bg: "bg-neon-orange/20", text: "text-neon-orange", border: "border-neon-orange/30" },
};

const categoryIcons: Record<string, typeof BookOpen> = {
	"Computer Science": Code,
	"Mathematics": GraduationCap,
	"History": Globe,
	"Science": FlaskConical,
	"Art": Palette,
	"Music": Music,
	"Language": BookOpen,
};

// Mock rooms data
const mockRooms = [
	{
		id: "1",
		name: "Computer Science 101",
		description: "Learn the basics of programming, algorithms, and data structures",
		memberCount: 156,
		activeGames: 3,
		category: "Computer Science",
		color: "neon-cyan",
		isPrivate: false,
		rating: 4.8,
		classes: 12,
	},
	{
		id: "2",
		name: "History Buffs",
		description: "World history quizzes and discussions from ancient to modern",
		memberCount: 89,
		activeGames: 1,
		category: "History",
		color: "neon-purple",
		isPrivate: false,
		rating: 4.5,
		classes: 8,
	},
	{
		id: "3",
		name: "Math Wizards",
		description: "Advanced mathematics challenges and competitions",
		memberCount: 234,
		activeGames: 5,
		category: "Mathematics",
		color: "neon-pink",
		isPrivate: false,
		rating: 4.9,
		classes: 15,
	},
	{
		id: "4",
		name: "Physics Lab",
		description: "Quantum mechanics, thermodynamics, and everything in between",
		memberCount: 67,
		activeGames: 2,
		category: "Science",
		color: "neon-green",
		isPrivate: false,
		rating: 4.3,
		classes: 6,
	},
	{
		id: "5",
		name: "Art History",
		description: "From Renaissance to Modern Art - test your knowledge",
		memberCount: 45,
		activeGames: 0,
		category: "Art",
		color: "neon-yellow",
		isPrivate: false,
		rating: 4.1,
		classes: 4,
	},
	{
		id: "6",
		name: "Elite Coders",
		description: "Competitive programming and interview prep",
		memberCount: 312,
		activeGames: 7,
		category: "Computer Science",
		color: "neon-orange",
		isPrivate: true,
		rating: 4.7,
		classes: 20,
	},
];

const categories = [
	"All",
	"Computer Science",
	"Mathematics",
	"History",
	"Science",
	"Art",
	"Music",
	"Language",
];

export default function RoomsPage() {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [showCreateDialog, setShowCreateDialog] = useState(false);

	const filteredRooms = mockRooms.filter((room) => {
		const matchesSearch =
			room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			room.description.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesCategory =
			selectedCategory === "All" || room.category === selectedCategory;
		return matchesSearch && matchesCategory;
	});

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
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					className="mb-8"
				>
					<h1 className="text-3xl md:text-4xl font-bold mb-2">
						<span className="text-glow-cyan">Quiz</span>{" "}
						<span className="text-glow-pink">Rooms</span>
					</h1>
					<p className="text-chalk-gray">
						Join a room to compete, learn, and climb the leaderboard
					</p>
				</motion.div>

				{/* Search & Filters */}
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.1 }}
					className="mb-8"
				>
					<div className="flex flex-col sm:flex-row gap-4 mb-4">
						{/* Search */}
						<div className="relative flex-1">
							<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-chalk-dim" />
							<input
								type="text"
								placeholder="Search rooms..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="w-full pl-10 pr-4 py-2.5 bg-chalkboard-light border border-chalk-dim rounded-lg text-chalk-white placeholder:text-chalk-dim focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 transition-all"
							/>
						</div>

						{/* Create Room Button */}
						<Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
							<DialogTrigger
								render={
									<Button className="bg-neon-cyan text-chalkboard-dark hover:bg-neon-cyan/90 font-semibold">
										<Plus className="mr-2 h-4 w-4" />
										Create Room
									</Button>
								}
							/>
							<DialogContent className="bg-chalkboard-light border-chalk-dim">
								<DialogHeader>
									<DialogTitle className="text-chalk-white">
										Create a New Room
									</DialogTitle>
								</DialogHeader>
								<form className="space-y-4 mt-4">
									<div>
										<label className="text-sm font-medium text-chalk-gray mb-1 block">
											Room Name
										</label>
										<input
											type="text"
											placeholder="e.g., Biology 201"
											className="w-full px-3 py-2 bg-chalkboard border border-chalk-dim rounded-md text-chalk-white placeholder:text-chalk-dim focus:outline-none focus:border-neon-cyan"
										/>
									</div>
									<div>
										<label className="text-sm font-medium text-chalk-gray mb-1 block">
											Description
										</label>
										<textarea
											placeholder="What's this room about?"
											rows={3}
											className="w-full px-3 py-2 bg-chalkboard border border-chalk-dim rounded-md text-chalk-white placeholder:text-chalk-dim focus:outline-none focus:border-neon-cyan resize-none"
										/>
									</div>
									<div>
										<label className="text-sm font-medium text-chalk-gray mb-1 block">
											Category
										</label>
										<select className="w-full px-3 py-2 bg-chalkboard border border-chalk-dim rounded-md text-chalk-white focus:outline-none focus:border-neon-cyan">
											{categories.filter((c) => c !== "All").map((cat) => (
												<option key={cat} value={cat}>{cat}</option>
											))}
										</select>
									</div>
									<div className="flex items-center gap-2">
										<input
											type="checkbox"
											id="private-room"
											className="rounded border-chalk-dim"
										/>
										<label htmlFor="private-room" className="text-sm text-chalk-gray">
											Private room (invite only)
										</label>
									</div>
									<div className="flex justify-end gap-3 pt-2">
										<Button
											variant="ghost"
											onClick={() => setShowCreateDialog(false)}
											className="text-chalk-gray"
										>
											Cancel
										</Button>
										<Button className="bg-neon-cyan text-chalkboard-dark hover:bg-neon-cyan/90 font-semibold">
											Create Room
										</Button>
									</div>
								</form>
							</DialogContent>
						</Dialog>
					</div>

					{/* Category Filters */}
					<div className="flex flex-wrap gap-2">
						{categories.map((category) => (
							<button
								key={category}
								onClick={() => setSelectedCategory(category)}
								className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
									selectedCategory === category
										? "bg-neon-cyan text-chalkboard-dark"
										: "bg-chalkboard-light text-chalk-gray border border-chalk-dim hover:border-neon-cyan/50 hover:text-neon-cyan"
								}`}
							>
								{category}
							</button>
						))}
					</div>
				</motion.div>

				{/* Stats Bar */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.2 }}
					className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
				>
					<Card className="bg-chalkboard-light border-chalk-dim">
						<CardContent className="p-4 flex items-center gap-3">
							<div className="p-2 rounded-lg bg-neon-cyan/10">
								<Users className="h-5 w-5 text-neon-cyan" />
							</div>
							<div>
								<div className="text-xl font-bold text-chalk-white">903</div>
								<div className="text-xs text-chalk-gray">Total Members</div>
							</div>
						</CardContent>
					</Card>
					<Card className="bg-chalkboard-light border-chalk-dim">
						<CardContent className="p-4 flex items-center gap-3">
							<div className="p-2 rounded-lg bg-neon-green/10">
								<Zap className="h-5 w-5 text-neon-green" />
							</div>
							<div>
								<div className="text-xl font-bold text-chalk-white">18</div>
								<div className="text-xs text-chalk-gray">Active Games</div>
							</div>
						</CardContent>
					</Card>
					<Card className="bg-chalkboard-light border-chalk-dim">
						<CardContent className="p-4 flex items-center gap-3">
							<div className="p-2 rounded-lg bg-neon-purple/10">
								<BookOpen className="h-5 w-5 text-neon-purple" />
							</div>
							<div>
								<div className="text-xl font-bold text-chalk-white">65</div>
								<div className="text-xs text-chalk-gray">Classes</div>
							</div>
						</CardContent>
					</Card>
					<Card className="bg-chalkboard-light border-chalk-dim">
						<CardContent className="p-4 flex items-center gap-3">
							<div className="p-2 rounded-lg bg-neon-yellow/10">
								<TrendingUp className="h-5 w-5 text-neon-yellow" />
							</div>
							<div>
								<div className="text-xl font-bold text-chalk-white">6</div>
								<div className="text-xs text-chalk-gray">Rooms</div>
							</div>
						</CardContent>
					</Card>
				</motion.div>

				{/* Room Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredRooms.map((room, index) => {
						const colors = roomColorClasses[room.color] ?? roomColorClasses["neon-cyan"];
						const CategoryIcon = categoryIcons[room.category] ?? BookOpen;

						return (
							<motion.div
								key={room.id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.05 * index }}
							>
								<Link href={`/rooms/${room.id}`}>
									<Card className="bg-chalkboard-light border-chalk-dim hover:border-neon-cyan/50 transition-all cursor-pointer group h-full">
										<CardContent className="p-6">
											{/* Header */}
											<div className="flex items-start justify-between mb-3">
												<div className="flex items-center gap-2">
													<div className={`p-2 rounded-lg ${colors.bg}`}>
														<CategoryIcon className={`h-4 w-4 ${colors.text}`} />
													</div>
													<Badge
														variant="secondary"
														className={`${colors.bg} ${colors.text}`}
													>
														{room.category}
													</Badge>
												</div>
												{room.isPrivate && (
													<Lock className="h-4 w-4 text-chalk-dim" />
												)}
											</div>

											{/* Name & Description */}
											<h3 className="text-lg font-bold text-chalk-white mb-1 group-hover:text-neon-cyan transition-colors">
												{room.name}
											</h3>
											<p className="text-sm text-chalk-gray mb-4 line-clamp-2">
												{room.description}
											</p>

											{/* Stats Row */}
											<div className="flex items-center gap-4 text-xs text-chalk-dim mb-4">
												<div className="flex items-center gap-1">
													<Users className="h-3.5 w-3.5" />
													{room.memberCount}
												</div>
												<div className="flex items-center gap-1">
													<BookOpen className="h-3.5 w-3.5" />
													{room.classes} classes
												</div>
												<div className="flex items-center gap-1">
													<Star className="h-3.5 w-3.5" />
													{room.rating}
												</div>
											</div>

											{/* Footer */}
											<div className="flex items-center justify-between">
												{room.activeGames > 0 ? (
													<Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
														<Zap className="h-3 w-3 mr-1" />
														{room.activeGames} Active
													</Badge>
												) : (
													<div className="flex items-center gap-1 text-xs text-chalk-dim">
														<Clock className="h-3 w-3" />
														No active games
													</div>
												)}
												<ArrowRight className="h-4 w-4 text-chalk-dim group-hover:text-neon-cyan transition-colors" />
											</div>
										</CardContent>
									</Card>
								</Link>
							</motion.div>
						);
					})}
				</div>

				{/* Empty State */}
				{filteredRooms.length === 0 && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className="text-center py-16"
					>
						<Hash className="h-12 w-12 text-chalk-dim mx-auto mb-4" />
						<h3 className="text-xl font-bold text-chalk-white mb-2">
							No rooms found
						</h3>
						<p className="text-chalk-gray mb-6">
							Try adjusting your search or filters
						</p>
						<Button
							onClick={() => {
								setSearchQuery("");
								setSelectedCategory("All");
							}}
							variant="outline"
							className="border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-chalkboard-dark"
						>
							Clear Filters
						</Button>
					</motion.div>
				)}
			</main>
		</div>
	);
}