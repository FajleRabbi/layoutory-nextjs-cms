-- Migration for Correct MVP Tables as per PRD (Idempotent)

-- 1. Services Table
CREATE TABLE IF NOT EXISTS public.services (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    icon TEXT,
    short_description TEXT,
    overview TEXT,
    deliverables TEXT[],
    process_steps JSONB DEFAULT '[]'::jsonb,
    seo_title TEXT,
    seo_description TEXT,
    order_index INTEGER DEFAULT 0,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Case Studies Table
CREATE TABLE IF NOT EXISTS public.case_studies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    featured_image TEXT,
    industry TEXT,
    client_type TEXT,
    overview TEXT,
    challenge TEXT,
    strategy TEXT,
    execution TEXT,
    results JSONB DEFAULT '[]'::jsonb,
    gallery TEXT[] DEFAULT '{}',
    testimonial_quote TEXT,
    testimonial_name TEXT,
    testimonial_role TEXT,
    seo_title TEXT,
    seo_description TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Templates Table
CREATE TABLE IF NOT EXISTS public.templates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    preview_image TEXT,
    screenshots TEXT[] DEFAULT '{}',
    category TEXT,
    download_url TEXT,
    whats_included TEXT[] DEFAULT '{}',
    is_free BOOLEAN DEFAULT true,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Downloads Table
CREATE TABLE IF NOT EXISTS public.downloads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    template_id UUID REFERENCES public.templates(id) ON DELETE CASCADE,
    downloaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Contacts Table
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service_interest TEXT,
    budget_range TEXT,
    message TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id),
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'responded')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Page Content Table (for Homepage Editor)
CREATE TABLE IF NOT EXISTS public.page_content (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    section_key TEXT NOT NULL UNIQUE,
    content JSONB DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_content ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to prevent errors
DROP POLICY IF EXISTS "Public read services" ON public.services;
DROP POLICY IF EXISTS "Admins full access services" ON public.services;

DROP POLICY IF EXISTS "Public read case_studies" ON public.case_studies;
DROP POLICY IF EXISTS "Admins full access case_studies" ON public.case_studies;

DROP POLICY IF EXISTS "Public read templates" ON public.templates;
DROP POLICY IF EXISTS "Admins full access templates" ON public.templates;

DROP POLICY IF EXISTS "Users can view own downloads" ON public.downloads;
DROP POLICY IF EXISTS "Users can insert own downloads" ON public.downloads;
DROP POLICY IF EXISTS "Admins full access downloads" ON public.downloads;

DROP POLICY IF EXISTS "Anyone can insert contacts" ON public.contacts;
DROP POLICY IF EXISTS "Users can view own contacts" ON public.contacts;
DROP POLICY IF EXISTS "Admins full access contacts" ON public.contacts;

DROP POLICY IF EXISTS "Public read page_content" ON public.page_content;
DROP POLICY IF EXISTS "Admins full access page_content" ON public.page_content;

-- Recreate Policies

-- Services Policies
CREATE POLICY "Public read services" ON public.services FOR SELECT TO public USING (status = 'published');
CREATE POLICY "Admins full access services" ON public.services FOR ALL TO authenticated USING (true);

-- Case Studies Policies
CREATE POLICY "Public read case_studies" ON public.case_studies FOR SELECT TO public USING (status = 'published');
CREATE POLICY "Admins full access case_studies" ON public.case_studies FOR ALL TO authenticated USING (true);

-- Templates Policies
CREATE POLICY "Public read templates" ON public.templates FOR SELECT TO public USING (status = 'published');
CREATE POLICY "Admins full access templates" ON public.templates FOR ALL TO authenticated USING (true);

-- Downloads Policies
CREATE POLICY "Users can view own downloads" ON public.downloads FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own downloads" ON public.downloads FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins full access downloads" ON public.downloads FOR ALL TO authenticated USING (true);

-- Contacts Policies
CREATE POLICY "Anyone can insert contacts" ON public.contacts FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Users can view own contacts" ON public.contacts FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins full access contacts" ON public.contacts FOR ALL TO authenticated USING (true);

-- Page Content Policies
CREATE POLICY "Public read page_content" ON public.page_content FOR SELECT TO public USING (true);
CREATE POLICY "Admins full access page_content" ON public.page_content FOR ALL TO authenticated USING (true);
