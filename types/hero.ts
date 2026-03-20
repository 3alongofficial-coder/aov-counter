export interface Hero {
  id: number;
  name_th: string;
  name_en: string;
  search_keywords: string | null;
  role: string;
  sub_role: string | null;
  lane: string | null;
  image_url: string | null;
  thumbnail_url: string | null;
  difficulty: number;
  is_active: boolean;
  patch_version: string | null;
}

export interface CounterPick {
  id: number;
  hero_id: number;
  counter_id: number;
  effectiveness: number;
  reason_th: string | null;
  tips_th: string | null;
  is_premium: boolean;
  counter_hero?: Hero; 
}