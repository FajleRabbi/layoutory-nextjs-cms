-- 1. Insert Demo Services
INSERT INTO public.services (title, slug, icon, short_description, overview, status, order_index, deliverables)
VALUES 
    (
        'Neo UI/UX Design', 
        'neo-ui-ux-design', 
        'Palette', 
        'Bold, unapologetic interface design that shatters the boring corporate mold.', 
        'We design user experiences that are loud, proud, and completely unforgettable. Leveraging neo-brutalism, high-contrast layouts, and striking typography to ensure your brand stands out in a sea of sameness.', 
        'published', 
        1, 
        ARRAY['Wireframing', 'High-Fidelity Prototyping', 'Design Systems', 'Micro-interactions']
    ),
    (
        'Full-Stack Web Apps', 
        'full-stack-web-apps', 
        'Code', 
        'Lightning-fast applications built with bleeding-edge functional technology.', 
        'We build robust applications that don’t just look radical, but perform exceptionally. Our stack includes Next.js, Supabase, and custom backend logic to ensure everything runs perfectly under pressure.', 
        'published', 
        2, 
        ARRAY['React/Next.js Architecture', 'Database Design', 'Serverless Functions', 'API Integration']
    ),
    (
        'Brand Identity', 
        'brand-identity', 
        'Sparkles', 
        'Visual identities designed to grab attention and hold it hostage.', 
        'In the modern digital age, blending in is a death sentence. We create bold visual identities, including logos, color palettes, and typography rules that scream your brand’s mission loud and clear.', 
        'published', 
        3, 
        ARRAY['Logo Construction', 'Color Theory', 'Typography Systems', 'Brand Guidelines']
    ),
    (
        'Growth Engineering', 
        'growth-engineering', 
        'TrendingUp', 
        'Technical SEO and performance marketing to aggressively scale your traffic.', 
        'We don’t just build it; we ensure people see it. From extreme technical SEO overhauls to automated marketing funnels, we engineer your growth mechanically.', 
        'published', 
        4, 
        ARRAY['Technical SEO', 'Performance Audits', 'Conversion Optimization', 'A/B Testing']
    )
ON CONFLICT (slug) DO NOTHING;


-- 2. Insert Mass Demo Case Studies (12 Items) utilizing Unsplash Source / Picsum for high-quality variety
INSERT INTO public.case_studies (title, slug, featured_image, industry, client_type, overview, status, published_at)
VALUES 
    (
        'Play To Earn Platform', 
        'play-to-earn-platform', 
        'https://picsum.photos/seed/neo1/800/600', 
        'Gaming', 
        'Startup', 
        'Designed a radically colorful, neo-brutalist onboarding experience for a next-generation web3 gaming platform. Increased user retention by 300%.', 
        'published',
        now() - interval '1 days'
    ),
    (
        'Task Management App', 
        'task-management-app', 
        'https://picsum.photos/seed/neo2/800/600', 
        'SaaS', 
        'Enterprise', 
        'Transformed a boring B2B productivity tool into a vibrant, high-energy task manager. Features massive typography and thick black borders for absolute clarity.', 
        'published',
        now() - interval '2 days'
    ),
    (
        'Summer Trip Booking', 
        'summer-trip-booking', 
        'https://picsum.photos/seed/neo3/800/600', 
        'Travel', 
        'D2C Brand', 
        'An aggressive, exciting travel booking platform. By utilizing stark contrasting colors (Pink & Yellow), we increased booking conversions drastically.', 
        'published',
        now() - interval '3 days'
    ),
    (
        'Hiring Platform Disruptor', 
        'hiring-platform-disruptor', 
        'https://picsum.photos/seed/neo4/800/600', 
        'HR Tech', 
        'Startup', 
        'A dark-mode neo-brutalist job board that appeals heavily to Gen-Z remote workers and creative engineers looking for exciting startup roles.', 
        'published',
        now() - interval '4 days'
    ),
    (
        'Crypto Exchange UI', 
        'crypto-exchange-ui', 
        'https://picsum.photos/seed/neo5/800/600', 
        'Finance', 
        'Enterprise', 
        'A complete overhaul of a complex trading interface, simplifying the UX while adding bold, aggressive styling to match trader psychology.', 
        'published',
        now() - interval '5 days'
    ),
    (
        'Streetwear E-Commerce', 
        'streetwear-ecommerce', 
        'https://picsum.photos/seed/neo6/800/600', 
        'Retail', 
        'SMB', 
        'An unapologetically raw and bold shopping experience designed specifically for high-end limited edition streetwear drops.', 
        'published',
        now() - interval '6 days'
    ),
    (
        'Fitness Tracker Redesign', 
        'fitness-tracker-redesign', 
        'https://picsum.photos/seed/neo7/800/600', 
        'Health', 
        'Startup', 
        'We threw out the soft, clinical look of health apps and built a high-intensity, neon-green fitness tracking experience.', 
        'published',
        now() - interval '7 days'
    ),
    (
        'Creative Agency Site', 
        'creative-agency-site', 
        'https://picsum.photos/seed/neo8/800/600', 
        'B2B', 
        'SMB', 
        'A portfolio meant to shock and awe. Massive typography, absurd color contrasts, and flawless execution.', 
        'published',
        now() - interval '8 days'
    ),
    (
        'Vegan Food Delivery', 
        'vegan-food-delivery', 
        'https://picsum.photos/seed/neo9/800/600', 
        'Food & Bev', 
        'Startup', 
        'A bright, energetic mobile app design for a rebellious new plant-based fast food chain.', 
        'published',
        now() - interval '9 days'
    ),
    (
        'Indie Music Streaming', 
        'indie-music-streaming', 
        'https://picsum.photos/seed/neo10/800/600', 
        'Media', 
        'Startup', 
        'A highly experimental, colorful music streaming interface that puts album art and artist discovery at the forefront of a brutalist grid.', 
        'published',
        now() - interval '10 days'
    ),
    (
        'Cybersecurity Dashboard', 
        'cybersecurity-dashboard', 
        'https://picsum.photos/seed/neo11/800/600', 
        'SaaS', 
        'Enterprise', 
        'Taking a complex, data-heavy dashboard and applying strict, high-contrast borders and neon warning indicators for immediate clarity.', 
        'published',
        now() - interval '11 days'
    ),
    (
        'Gen-Z Banking App', 
        'gen-z-banking-app', 
        'https://picsum.photos/seed/neo12/800/600', 
        'Finance', 
        'Startup', 
        'We gamified the banking experience using neo-brutalist 3D shapes, stark outlines, and incredibly saturated primary colors.', 
        'published',
        now() - interval '12 days'
    )
ON CONFLICT (slug) DO NOTHING;


-- 3. Insert Mass Demo Templates (8 Items)
INSERT INTO public.templates (name, slug, preview_image, description, category, status, is_free, download_url)
VALUES 
    (
        'Zero-Friction Portfolio', 
        'zero-friction-portfolio', 
        'https://picsum.photos/seed/tpl1/800/600', 
        'A stark, high-contrast portfolio template for developers who hate designing but want to look cool.', 
        'Portfolio', 
        'published', 
        true,
        'https://example.com/download.zip'
    ),
    (
        'Brutal SaaS Landing', 
        'brutal-saas-landing', 
        'https://picsum.photos/seed/tpl2/800/600', 
        'Stop looking like every other SaaS. Use this template to grab massive attention immediately.', 
        'SaaS', 
        'published', 
        true,
        'https://example.com/download.zip'
    ),
    (
        'Neon E-Commerce', 
        'neon-ecommerce', 
        'https://picsum.photos/seed/tpl3/800/600', 
        'Vibrant, unapologetic storefront template optimized for highly visual streetwear and lifestyle brands.', 
        'E-Commerce', 
        'published', 
        true,
        'https://example.com/download.zip'
    ),
    (
        'Agency Grid X', 
        'agency-grid-x', 
        'https://picsum.photos/seed/tpl4/800/600', 
        'A strict grid-based neo-brutalist agency site that puts your projects in massive, thick-bordered boxes.', 
        'Agency', 
        'published', 
        true,
        'https://example.com/download.zip'
    ),
    (
        'Web3 Mint Page', 
        'web3-mint-page', 
        'https://picsum.photos/seed/tpl5/800/600', 
        'A highly-converting NFT minting landing page, heavily styled in late 90s retro-brutalism.', 
        'Web3', 
        'published', 
        true,
        'https://example.com/download.zip'
    ),
    (
        'Creator Link-in-Bio', 
        'creator-link-in-bio', 
        'https://picsum.photos/seed/tpl6/800/600', 
        'A colorful, fast-loading link tree alternative that looks radically different from the defaults.', 
        'Social', 
        'published', 
        true,
        'https://example.com/download.zip'
    ),
    (
        'Startup Pitch Deck', 
        'startup-pitch-deck', 
        'https://picsum.photos/seed/tpl7/800/600', 
        'A web-based pitch deck format to send to investors. High contrast, impossible to ignore.', 
        'Startup', 
        'published', 
        true,
        'https://example.com/download.zip'
    ),
    (
        'Event Registration', 
        'event-registration', 
        'https://picsum.photos/seed/tpl8/800/600', 
        'A vibrant splash page for a local concert, meetup, or hackathon. Built for maximum hype.', 
        'Events', 
        'published', 
        true,
        'https://example.com/download.zip'
    )
ON CONFLICT (slug) DO NOTHING;
