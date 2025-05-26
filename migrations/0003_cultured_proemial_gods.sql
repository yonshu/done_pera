ALTER TABLE "locations" RENAME COLUMN "rating" TO "made_by";--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "architectural" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "yearOfProd" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "architectural_style" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "original_use" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "todays_use" varchar(255) NOT NULL;