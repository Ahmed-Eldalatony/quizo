// Gamification utilities for Quizo

// XP required for each level (exponential growth)
export function getXpForLevel(level: number): number {
	return Math.floor(100 * Math.pow(1.5, level - 1));
}

// Calculate level from total XP
export function getLevelFromXp(totalXp: number): { level: number; currentLevelXp: number; xpForNextLevel: number; progress: number } {
	if (totalXp <= 0) {
		return { level: 1, currentLevelXp: 0, xpForNextLevel: getXpForLevel(1), progress: 0 };
	}

	let level = 1;
	let accumulatedXp = 0;

	while (accumulatedXp + getXpForLevel(level) <= totalXp) {
		accumulatedXp += getXpForLevel(level);
		level++;
	}

	const currentLevelXp = totalXp - accumulatedXp;
	const xpForNextLevel = getXpForLevel(level);
	const progress = Math.min(100, Math.floor((currentLevelXp / xpForNextLevel) * 100));

	return { level, currentLevelXp, xpForNextLevel, progress };
}

// XP rewards for different activities
export const XP_REWARDS = {
	CORRECT_ANSWER: 10,
	QUIZ_COMPLETED: 50,
	QUIZ_WON: 100,
	PERFECT_QUIZ: 200,
	STREAK_BONUS: 5, // per streak day
	FRIEND_REFERRAL: 100,
	ACHIEVEMENT_UNLOCKED: 50,
	DAILY_LOGIN: 20,
} as const;

// Streak calculation
export function calculateStreak(lastActiveDate: Date | null, currentStreak: number): { streak: number; isStreakActive: boolean } {
	if (!lastActiveDate) {
		return { streak: 0, isStreakActive: false };
	}

	const now = new Date();
	const lastActive = new Date(lastActiveDate);
	const diffTime = now.getTime() - lastActive.getTime();
	const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

	if (diffDays === 0) {
		return { streak: currentStreak, isStreakActive: true };
	} else if (diffDays === 1) {
		return { streak: currentStreak, isStreakActive: true };
	} else {
		return { streak: 0, isStreakActive: false };
	}
}

// Achievement definitions
export interface Achievement {
	id: string;
	name: string;
	description: string;
	icon: string;
	xpReward: number;
	requirement: number;
	requirementType: "quizzes_played" | "quizzes_won" | "perfect_scores" | "streak_days" | "friends_invited" | "total_xp";
}

export const ACHIEVEMENTS: Achievement[] = [
	{
		id: "first_quiz",
		name: "First Steps",
		description: "Complete your first quiz",
		icon: "🎯",
		xpReward: 50,
		requirement: 1,
		requirementType: "quizzes_played",
	},
	{
		id: "quiz_master",
		name: "Quiz Master",
		description: "Complete 50 quizzes",
		icon: "🏆",
		xpReward: 500,
		requirement: 50,
		requirementType: "quizzes_played",
	},
	{
		id: "winner",
		name: "Winner",
		description: "Win 10 quiz battles",
		icon: "👑",
		xpReward: 300,
		requirement: 10,
		requirementType: "quizzes_won",
	},
	{
		id: "perfectionist",
		name: "Perfectionist",
		description: "Get a perfect score 5 times",
		icon: "⭐",
		xpReward: 250,
		requirement: 5,
		requirementType: "perfect_scores",
	},
	{
		id: "streak_7",
		name: "Week Warrior",
		description: "Maintain a 7-day streak",
		icon: "🔥",
		xpReward: 200,
		requirement: 7,
		requirementType: "streak_days",
	},
	{
		id: "streak_30",
		name: "Monthly Master",
		description: "Maintain a 30-day streak",
		icon: "🌟",
		xpReward: 1000,
		requirement: 30,
		requirementType: "streak_days",
	},
	{
		id: "social_butterfly",
		name: "Social Butterfly",
		description: "Invite 5 friends",
		icon: "🦋",
		xpReward: 300,
		requirement: 5,
		requirementType: "friends_invited",
	},
	{
		id: "xp_10000",
		name: "XP Hunter",
		description: "Earn 10,000 XP total",
		icon: "💎",
		xpReward: 1000,
		requirement: 10000,
		requirementType: "total_xp",
	},
];

// Check if user qualifies for achievements
export function checkAchievements(
	stats: {
		quizzesPlayed: number;
		quizzesWon: number;
		perfectScores: number;
		streakDays: number;
		friendsInvited: number;
		totalXp: number;
	},
	unlockedAchievementIds: string[]
): Achievement[] {
	return ACHIEVEMENTS.filter((achievement) => {
		if (unlockedAchievementIds.includes(achievement.id)) {
			return false;
		}

		switch (achievement.requirementType) {
			case "quizzes_played":
				return stats.quizzesPlayed >= achievement.requirement;
			case "quizzes_won":
				return stats.quizzesWon >= achievement.requirement;
			case "perfect_scores":
				return stats.perfectScores >= achievement.requirement;
			case "streak_days":
				return stats.streakDays >= achievement.requirement;
			case "friends_invited":
				return stats.friendsInvited >= achievement.requirement;
			case "total_xp":
				return stats.totalXp >= achievement.requirement;
			default:
				return false;
		}
	});
}

// Power-up definitions
export interface PowerUp {
	id: string;
	name: string;
	description: string;
	icon: string;
	effect: string;
}

export const POWER_UPS: PowerUp[] = [
	{
		id: "time_freeze",
		name: "Time Freeze",
		description: "Pause the timer for 10 seconds",
		icon: "⏱️",
		effect: "freeze",
	},
	{
		id: "double_points",
		name: "Double Points",
		description: "Double XP for the next question",
		icon: "2️⃣",
		effect: "double_xp",
	},
	{
		id: "fifty_fifty",
		name: "50/50",
		description: "Remove two wrong answers",
		icon: "🎲",
		effect: "eliminate",
	},
	{
		id: "shield",
		name: "Shield",
		description: "Protect your streak from one wrong answer",
		icon: "🛡️",
		effect: "shield",
	},
];
