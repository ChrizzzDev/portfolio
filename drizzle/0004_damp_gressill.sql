PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_posts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`slug` text,
	`excerpt` text,
	`description` text,
	`cover_image` text,
	`content` text NOT NULL,
	`reading_time` integer,
	`tags` text,
	`published` integer DEFAULT false,
	`published_at` integer,
	`updated_at` integer
);
--> statement-breakpoint
INSERT INTO `__new_posts`("id", "title", "slug", "excerpt", "description", "cover_image", "content", "reading_time", "tags", "published", "published_at", "updated_at") SELECT "id", "title", "slug", "excerpt", "description", "cover_image", "content", "reading_time", "tags", "published", "published_at", "updated_at" FROM `posts`;--> statement-breakpoint
DROP TABLE `posts`;--> statement-breakpoint
ALTER TABLE `__new_posts` RENAME TO `posts`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `posts_slug_unique` ON `posts` (`slug`);