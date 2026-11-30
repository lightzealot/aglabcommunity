CREATE TABLE "community_chat_seen" (
	"user_id" text NOT NULL,
	"channel" text NOT NULL,
	"last_read_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "community_chat_seen_user_id_channel_pk" PRIMARY KEY("user_id","channel")
);
--> statement-breakpoint
ALTER TABLE "community_message" ADD COLUMN "channel" text DEFAULT 'general' NOT NULL;--> statement-breakpoint
ALTER TABLE "community_message" ADD COLUMN "image_url" text;--> statement-breakpoint
ALTER TABLE "community_message" ADD COLUMN "pinned_at" timestamp;--> statement-breakpoint
ALTER TABLE "community_chat_seen" ADD CONSTRAINT "community_chat_seen_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "community_message_channel_idx" ON "community_message" USING btree ("channel","created_at");