CREATE INDEX "comment_like_comment_idx" ON "comment_like" USING btree ("comment_id");--> statement-breakpoint
CREATE INDEX "post_status_time_idx" ON "post" USING btree ("status","created_at");--> statement-breakpoint
CREATE INDEX "post_like_post_idx" ON "post_like" USING btree ("post_id");