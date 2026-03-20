export interface User {
  id: number;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  role: 'free' | 'premium' | 'admin';
  referral_code: string | null;
}

export interface Subscription {
  id: number;
  user_id: number;
  plan_type: 'weekly' | 'monthly' | 'yearly';
  price: number;
  status: 'active' | 'expired' | 'cancelled';
  started_at: string;
  expires_at: string;
  payment_method: string | null;
}