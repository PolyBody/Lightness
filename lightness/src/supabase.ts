import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()

console.log('Supabase URL найден:', Boolean(url))
console.log('Supabase key найден:', Boolean(key))

if (!url || !key) {
  throw new Error('Supabase configuration is missing')
}

export const supabase = createClient(url, key)