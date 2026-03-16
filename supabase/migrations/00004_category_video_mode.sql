-- Migration for Phase 4: Category Video Mode

-- Add a boolean field to categories to toggle "Video Mode" layouts
ALTER TABLE public.categories ADD COLUMN is_video_mode BOOLEAN DEFAULT false;
