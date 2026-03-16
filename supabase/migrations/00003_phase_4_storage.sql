-- Migration for Phase 4: Media Library Storage

-- Insert a new storage bucket for 'media' if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

-- Policies for the 'media' bucket

-- 1. Anyone can view/read media files (public bucket)
CREATE POLICY "Public Access to Media"
ON storage.objects FOR SELECT
USING (bucket_id = 'media');

-- 2. Authenticated users (admins) can upload media files
CREATE POLICY "Authenticated users can upload media"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'media');

-- 3. Authenticated users can update their media files (or all if admin)
CREATE POLICY "Authenticated users can update media"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'media');

-- 4. Authenticated users can delete media files
CREATE POLICY "Authenticated users can delete media"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'media');

-- Media Folders Table (Optional: to keep track of folder structures purely in DB if needed, 
-- but Supabase storage handles folder paths intrinsically like 'folder/file.ext'. 
-- We can still create a table to manage Virtual Folders for the UI if requested)
CREATE TABLE IF NOT EXISTS public.media_folders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    parent_id UUID REFERENCES public.media_folders(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for media_folders
ALTER TABLE public.media_folders ENABLE ROW LEVEL SECURITY;

-- Policies for media_folders
CREATE POLICY "Authenticated users can manage media folders" ON public.media_folders FOR ALL TO authenticated USING (true);
CREATE POLICY "Public can view media folders" ON public.media_folders FOR SELECT TO public USING (true);
