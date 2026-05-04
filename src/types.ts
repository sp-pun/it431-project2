export type View = 'home' | 'list' | 'signin' | 'signup';

export interface Product {
  id: number;
  created_at: string;
  user_id: string;
  name: string;
  country: string;
  city: string;
  state?: string;
  region?: string;
  attraction_type: string;
  visit_date?: string;
  rating?: number;
  description?: string;
}
