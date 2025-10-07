import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

export default async function handler(req, res) {
  const { username } = req.query;
  if (!username) return res.status(400).json({ error: 'Username query parameter is required' });
  const { data, error } = await supabase.from('profiles').select('id, username, full_name, avatar_url').ilike('username', `%${username}%`).limit(10);
  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json(data);
}