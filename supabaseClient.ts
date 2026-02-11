
import { createClient } from '@supabase/supabase-js';

// INSTRUCTIONS FOR THE USER:
// 1. Go to https://supabase.com and create a new project (Free Tier).
// 2. Go to Project Settings -> API.
// 3. Copy "Project URL" and "anon public key".
// 4. Paste them below.

const supabaseUrl = 'YOUR_SUPABASE_PROJECT_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

// Export the client. 
// Note: Since we don't have real keys yet, using this client now would cause errors.
// The Guestbook component handles this by using Mock Data if keys are missing.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
