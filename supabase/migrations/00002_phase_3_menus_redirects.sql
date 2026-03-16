-- Migration for Phase 3: Menus and Redirects

-- Menus Table
CREATE TABLE IF NOT EXISTS public.menus (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Menu Items Table (Hierarchical)
CREATE TABLE IF NOT EXISTS public.menu_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    menu_id UUID REFERENCES public.menus(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES public.menu_items(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    target TEXT DEFAULT '_self',
    sort_order INTEGER DEFAULT 0,
    css_class TEXT,
    icon TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Redirects Table
CREATE TABLE IF NOT EXISTS public.redirects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    source TEXT NOT NULL UNIQUE,
    destination TEXT NOT NULL,
    type INTEGER DEFAULT 301,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.redirects ENABLE ROW LEVEL SECURITY;

-- Menus Policies
CREATE POLICY "Public can view menus" ON public.menus FOR SELECT TO public USING (true);
CREATE POLICY "Admins have full access to menus" ON public.menus FOR ALL TO authenticated USING (true);

-- Menu Items Policies
CREATE POLICY "Public can view menu items" ON public.menu_items FOR SELECT TO public USING (true);
CREATE POLICY "Admins have full access to menu items" ON public.menu_items FOR ALL TO authenticated USING (true);

-- Redirects Policies
CREATE POLICY "Public can view active redirects" ON public.redirects FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Admins have full access to redirects" ON public.redirects FOR ALL TO authenticated USING (true);
