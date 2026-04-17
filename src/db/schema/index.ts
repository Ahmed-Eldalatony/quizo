import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

// Users table (extends better-auth user data)
export const users = sqliteTable("users", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	image: text("image"),
	xp: integer("xp").notNull().default(0),
	level: integer("level").notNull().default(1),
	streak: integer("streak").notNull().default(0),
	streakUpdatedAt: integer("streak_updated_at", { mode: "timestamp" }),
	rank: text("rank").notNull().default("Novice"),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const usersRelations = relations(users, ({ many }) => ({
	roomsCreated: many(rooms),
	roomMemberships: many(roomMembers),
	classesCreated: many(classes),
	quizzesCreated: many(quizzes),
	questionsCreated: many(questions),
	friends: many(friends, { relationName: "userFriends" }),
	friendOf: many(friends, { relationName: "friendUsers" }),
	achievements: many(userAchievements),
	gameParticipants: many(gameParticipants),
	powerUps: many(powerUps),
	notifications: many(notifications),
}));

// Rooms
export const rooms = sqliteTable("rooms", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	emoji: text("emoji").notNull().default("🎓"),
	description: text("description"),
	joinCode: text("join_code").notNull().unique(),
	createdById: text("created_by_id").notNull().references(() => users.id),
	isPublic: integer("is_public", { mode: "boolean" }).notNull().default(true),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const roomsRelations = relations(rooms, ({ one, many }) => ({
	createdBy: one(users, {
		fields: [rooms.createdById],
		references: [users.id],
	}),
	members: many(roomMembers),
	classes: many(classes),
}));

// Room members
export const roomMembers = sqliteTable("room_members", {
	id: text("id").primaryKey(),
	roomId: text("room_id").notNull().references(() => rooms.id),
	userId: text("user_id").notNull().references(() => users.id),
	role: text("role").notNull().default("member"), // admin, member
	joinedAt: integer("joined_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const roomMembersRelations = relations(roomMembers, ({ one }) => ({
	room: one(rooms, {
		fields: [roomMembers.roomId],
		references: [rooms.id],
	}),
	user: one(users, {
		fields: [roomMembers.userId],
		references: [users.id],
	}),
}));

// Classes
export const classes = sqliteTable("classes", {
	id: text("id").primaryKey(),
	roomId: text("room_id").notNull().references(() => rooms.id),
	name: text("name").notNull(),
	subject: text("subject").notNull(),
	color: text("color").notNull().default("#00F5A0"),
	description: text("description"),
	createdById: text("created_by_id").notNull().references(() => users.id),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const classesRelations = relations(classes, ({ one, many }) => ({
	room: one(rooms, {
		fields: [classes.roomId],
		references: [rooms.id],
	}),
	createdBy: one(users, {
		fields: [classes.createdById],
		references: [users.id],
	}),
	quizzes: many(quizzes),
}));

// Quizzes
export const quizzes = sqliteTable("quizzes", {
	id: text("id").primaryKey(),
	classId: text("class_id").notNull().references(() => classes.id),
	name: text("name").notNull(),
	type: text("type").notNull(), // blitz, survival, team, classic, blind
	timerSec: integer("timer_sec").notNull().default(30),
	questionCount: integer("question_count").notNull().default(10),
	createdById: text("created_by_id").notNull().references(() => users.id),
	isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const quizzesRelations = relations(quizzes, ({ one, many }) => ({
	class: one(classes, {
		fields: [quizzes.classId],
		references: [classes.id],
	}),
	createdBy: one(users, {
		fields: [quizzes.createdById],
		references: [users.id],
	}),
	questions: many(questions),
	gameSessions: many(gameSessions),
}));

// Questions
export const questions = sqliteTable("questions", {
	id: text("id").primaryKey(),
	quizId: text("quiz_id").notNull().references(() => quizzes.id),
	text: text("text").notNull(),
	type: text("type").notNull(), // mcq, true-false, short
	options: text("options").$type<string[]>(), // JSON array for MCQ options
	correctAnswer: text("correct_answer").notNull(),
	points: integer("points").notNull().default(10),
	order: integer("order").notNull().default(0),
	createdById: text("created_by_id").notNull().references(() => users.id),
});

export const questionsRelations = relations(questions, ({ one, many }) => ({
	quiz: one(quizzes, {
		fields: [questions.quizId],
		references: [quizzes.id],
	}),
	createdBy: one(users, {
		fields: [questions.createdById],
		references: [users.id],
	}),
	gameAnswers: many(gameAnswers),
}));

// Game sessions
export const gameSessions = sqliteTable("game_sessions", {
	id: text("id").primaryKey(),
	quizId: text("quiz_id").notNull().references(() => quizzes.id),
	status: text("status").notNull().default("waiting"), // waiting, active, completed
	startedAt: integer("started_at", { mode: "timestamp" }),
	endedAt: integer("ended_at", { mode: "timestamp" }),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const gameSessionsRelations = relations(gameSessions, ({ one, many }) => ({
	quiz: one(quizzes, {
		fields: [gameSessions.quizId],
		references: [quizzes.id],
	}),
	participants: many(gameParticipants),
	answers: many(gameAnswers),
}));

// Game participants
export const gameParticipants = sqliteTable("game_participants", {
	id: text("id").primaryKey(),
	gameSessionId: text("game_session_id").notNull().references(() => gameSessions.id),
	userId: text("user_id").notNull().references(() => users.id),
	score: integer("score").notNull().default(0),
	rank: integer("rank"),
	isEliminated: integer("is_eliminated", { mode: "boolean" }).notNull().default(false),
	joinedAt: integer("joined_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const gameParticipantsRelations = relations(gameParticipants, ({ one, many }) => ({
	gameSession: one(gameSessions, {
		fields: [gameParticipants.gameSessionId],
		references: [gameSessions.id],
	}),
	user: one(users, {
		fields: [gameParticipants.userId],
		references: [users.id],
	}),
	answers: many(gameAnswers),
}));

// Game answers
export const gameAnswers = sqliteTable("game_answers", {
	id: text("id").primaryKey(),
	gameSessionId: text("game_session_id").notNull().references(() => gameSessions.id),
	participantId: text("participant_id").notNull().references(() => gameParticipants.id),
	questionId: text("question_id").notNull().references(() => questions.id),
	answer: text("answer").notNull(),
	isCorrect: integer("is_correct", { mode: "boolean" }).notNull(),
	timeMs: integer("time_ms").notNull(),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const gameAnswersRelations = relations(gameAnswers, ({ one }) => ({
	gameSession: one(gameSessions, {
		fields: [gameAnswers.gameSessionId],
		references: [gameSessions.id],
	}),
	participant: one(gameParticipants, {
		fields: [gameAnswers.participantId],
		references: [gameParticipants.id],
	}),
	question: one(questions, {
		fields: [gameAnswers.questionId],
		references: [questions.id],
	}),
}));

// Friends
export const friends = sqliteTable("friends", {
	id: text("id").primaryKey(),
	userId: text("user_id").notNull().references(() => users.id),
	friendId: text("friend_id").notNull().references(() => users.id),
	status: text("status").notNull().default("pending"), // pending, accepted, blocked
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const friendsRelations = relations(friends, ({ one }) => ({
	user: one(users, {
		fields: [friends.userId],
		references: [users.id],
		relationName: "userFriends",
	}),
	friend: one(users, {
		fields: [friends.friendId],
		references: [users.id],
		relationName: "friendUsers",
	}),
}));

// Achievements
export const achievements = sqliteTable("achievements", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	description: text("description").notNull(),
	icon: text("icon").notNull(),
	category: text("category").notNull(),
	rarity: text("rarity").notNull().default("common"), // common, rare, epic, legendary
});

export const achievementsRelations = relations(achievements, ({ many }) => ({
	users: many(userAchievements),
}));

// User achievements
export const userAchievements = sqliteTable("user_achievements", {
	id: text("id").primaryKey(),
	userId: text("user_id").notNull().references(() => users.id),
	achievementId: text("achievement_id").notNull().references(() => achievements.id),
	unlockedAt: integer("unlocked_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const userAchievementsRelations = relations(userAchievements, ({ one }) => ({
	user: one(users, {
		fields: [userAchievements.userId],
		references: [users.id],
	}),
	achievement: one(achievements, {
		fields: [userAchievements.achievementId],
		references: [achievements.id],
	}),
}));

// Power-ups
export const powerUps = sqliteTable("power_ups", {
	id: text("id").primaryKey(),
	userId: text("user_id").notNull().references(() => users.id),
	type: text("type").notNull(), // fifty-fifty, skip, time-freeze
	quantity: integer("quantity").notNull().default(0),
});

export const powerUpsRelations = relations(powerUps, ({ one }) => ({
	user: one(users, {
		fields: [powerUps.userId],
		references: [users.id],
	}),
}));

// Notifications
export const notifications = sqliteTable("notifications", {
	id: text("id").primaryKey(),
	userId: text("user_id").notNull().references(() => users.id),
	type: text("type").notNull(), // friend_request, challenge, achievement, etc.
	title: text("title").notNull(),
	body: text("body").notNull(),
	data: text("data").$type<Record<string, unknown>>(), // JSON metadata
	isRead: integer("is_read", { mode: "boolean" }).notNull().default(false),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const notificationsRelations = relations(notifications, ({ one }) => ({
	user: one(users, {
		fields: [notifications.userId],
		references: [users.id],
	}),
}));
