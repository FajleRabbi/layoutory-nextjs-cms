const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function checkSlugs() {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('slug, title, status');
  
  if (error) {
    console.error('Error:', error);
    return;
  }
  
  console.log('Available Slugs:', data);
}

checkSlugs();
