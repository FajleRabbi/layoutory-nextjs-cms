-- Migration for Phase 5: Comments System

CREATE TABLE IF NOT EXISTS public.comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    post_id UUID NOT NULL, -- Logical reference to blog_posts.id or pages.id
    parent_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
    author_name TEXT NOT NULL,
    author_email TEXT NOT NULL,
    content TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'spam', 'rejected')),
    ip_address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Public can read approved comments
CREATE POLICY "Public can view approved comments" ON public.comments
    FOR SELECT TO public
    USING (status = 'approved');

-- Public can insert comments (will go to pending automatically via default)
CREATE POLICY "Public can insert comments" ON public.comments
    FOR INSERT TO public
    WITH CHECK (true);

-- Admins can do everything
CREATE POLICY "Admins have full access to comments" ON public.comments
    FOR ALL TO authenticated
    USING (true);
