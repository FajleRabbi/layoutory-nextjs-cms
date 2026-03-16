const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function run() {
  const { data: post, error } = await supabase
    .from('blog_posts')
    .select('*')
    .limit(1);
    
  if (post && post.length > 0) {
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', post[0].author_id).single();
      console.log("Post:", post[0]?.title);
      console.log("Profile:", profile);
  } else {
      console.log("No posts found or error", error);
  }
}
run();
