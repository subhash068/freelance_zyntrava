import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://nqkavyfoagbqkvcepapv.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5xa2F2eWZvYWdicWt2Y2VwYXB2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNjI3MDAsImV4cCI6MjA5MTYzODcwMH0.LCQ8_tnTAsXCTBsNbenba7FpRCgy1cAet7v7gf4Gdjc'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
