import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database schema types
export const TABLES = {
  USERS: 'users',
  PROJECTS: 'projects', 
  IDEAS: 'ideas',
  MOCKUPS: 'mockups',
  SCENARIO_SIMULATIONS: 'scenario_simulations'
}
