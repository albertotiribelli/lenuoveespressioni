-- Add a type column to plays to distinguish full-length plays from other activities
-- (small plays, collaborations, initiatives, etc.).
-- Existing rows default to 'play'.
ALTER TABLE plays ADD COLUMN type text NOT NULL DEFAULT 'play';
