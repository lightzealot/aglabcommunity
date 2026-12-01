-- Tarjeta para quienes se unieron en las ultimas 2 semanas y no escribieron presentacion.
INSERT INTO "post" ("author_id", "board_id", "kind", "status", "body", "created_at")
SELECT u."id", 'general', 'intro', 'published', '', u."created_at"
FROM "user" u
WHERE u."status" = 'approved' AND u."role" = 'member'
  AND u."created_at" > now() - interval '14 days'
  AND EXISTS (SELECT 1 FROM "board" b WHERE b."id" = 'general')
  AND NOT EXISTS (SELECT 1 FROM "post" p WHERE p."author_id" = u."id" AND p."kind" = 'intro');
