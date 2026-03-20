import { createClient } from '@supabase/supabase-js'

// สำหรับใช้ฝั่ง Client (หน้าเว็บทั่วไป)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// ส่วนของ Admin ปิดไว้ก่อน (ใส่เครื่องหมาย // เพื่อคอมเมนต์) 
// เพราะหน้าเว็บปกติไม่ได้รับอนุญาตให้เห็นกุญแจลับครับ
/*
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)
*/