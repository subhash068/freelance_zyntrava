import { adminClient } from '../config/supabase.js';

export const getUsers = async (req, res) => {
  try {
    // In a real app we'd check req.headers.authorization here
    // Verify it is an admin JWT token
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Missing authorization header' });
    }

    const token = authHeader.split(' ')[1];
    const { data: { user }, error: jwtError } = await adminClient.auth.getUser(token);
    
    if (jwtError || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const { data: profile } = await adminClient.from('profiles').select('role').eq('id', user.id).single();
    if (profile?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized: Admins only' });
    }

    // Fetch users from auth.users
    const { data: { users }, error: authError } = await adminClient.auth.admin.listUsers();
    if (authError) throw authError;

    // Fetch corresponding profiles
    const { data: profiles, error: profileError } = await adminClient
      .from('profiles')
      .select('*');
    if (profileError) throw profileError;

    // Merge data
    const mergedUsers = users.map(u => {
      const p = profiles.find(p => p.id === u.id);
      return {
        id: u.id,
        email: u.email,
        full_name: p?.full_name || 'N/A',
        role: p?.role || 'client',
        avatar_url: p?.avatar_url,
        created_at: u.created_at,
        last_sign_in_at: u.last_sign_in_at
      }
    });

    res.json({ users: mergedUsers });
  } catch (error) {
    console.error('Admin API Error:', error);
    res.status(500).json({ error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Missing authorization header' });
    }

    const token = authHeader.split(' ')[1];
    const { data: { user }, error: jwtError } = await adminClient.auth.getUser(token);
    
    if (jwtError || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const { data: profile } = await adminClient.from('profiles').select('role').eq('id', user.id).single();
    if (profile?.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized: Admins only' });
    }

    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    // Deleting from auth.users will automatically delete from public.profiles 
    const { error } = await adminClient.auth.admin.deleteUser(userId);
    if (error) throw error;

    res.json({ success: true });
  } catch (error) {
    console.error('Admin API Error:', error);
    res.status(500).json({ error: error.message });
  }
};
