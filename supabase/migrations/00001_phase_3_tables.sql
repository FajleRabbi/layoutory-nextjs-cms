-- Migration for Phase 3: Pages, Categories, and Tags

-- Pages Table
CREATE TABLE IF NOT EXISTS public.pages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    content TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    meta_title TEXT,
    meta_description TEXT,
    cover_image TEXT,
    author_id UUID REFERENCES auth.users(id),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    parent_id UUID REFERENCES public.categories(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tags Table
CREATE TABLE IF NOT EXISTS public.tags (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published pages
CREATE POLICY "Public can view published pages" ON public.pages
    FOR SELECT TO public
    USING (status = 'published');

-- Allow comprehensive access for authenticated users (admins)
CREATE POLICY "Admins have full access to pages" ON public.pages
    FOR ALL TO authenticated
    USING (true);

-- Categories and Tags are globally readable, but only writeable by authenticated roles
CREATE POLICY "Public can view categories" ON public.categories FOR SELECT TO public USING (true);
CREATE POLICY "Admins have full access to categories" ON public.categories FOR ALL TO authenticated USING (true);

CREATE POLICY "Public can view tags" ON public.tags FOR SELECT TO public USING (true);
CREATE POLICY "Admins have full access to tags" ON public.tags FOR ALL TO authenticated USING (true);
