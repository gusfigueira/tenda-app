import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = 'https://jkkkucltuzmxvnhyxcbd.supabase.co'
const supabaseAnonKey = 'sb_publishable_quIv8kVimHsqc65c3vbs5w_3N4bgIju' // Settings → API → anon public

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)
