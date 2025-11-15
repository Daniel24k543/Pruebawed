CREATE TABLE `diary_entries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`title` text,
	`content` text NOT NULL,
	`mood` varchar(50),
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `diary_entries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `drawings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`image_data` text NOT NULL,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `drawings_id` PRIMARY KEY(`id`)
);
