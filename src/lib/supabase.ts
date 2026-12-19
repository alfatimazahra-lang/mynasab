import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wouvkonvfqhztuienrgi.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvdXZrb252ZnFoenR1aWVucmdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzMzc4NjYsImV4cCI6MjExMDkxMzg2Nn0.1aCEFl2pXWav8Vfarn3crOCj91ZZT3hbB7zwC2Hu3pU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
