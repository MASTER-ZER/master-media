import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  const { action, email, password, username, full_name } = req.body;

  try {
    if (action === 'signup') {
      const { data: authData, error: authError } = await supabase.auth.signUp({ email, password });
      if (authError) throw authError;
      const { error: profileError } = await supabase.from('profiles').insert([{ id: authData.user.id, username, full_name }]);
      if (profileError) throw profileError;
      return res.status(201).json({ message: 'User created successfully!', user: authData.user });
    } else if (action === 'login') {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', data.user.id).single();
      return res.status(200).json({ session: data.session, profile: profile });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}