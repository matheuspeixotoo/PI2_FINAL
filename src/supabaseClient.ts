// src/supabaseClient.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://votucmkuixrdjmlcvmfb.supabase.co'
const supabaseKey = 'sb_publishable_eS3cJRDFdnXeNJpyaAgaJQ_y3o_nkGI'
export const supabase = createClient(supabaseUrl, supabaseKey)
