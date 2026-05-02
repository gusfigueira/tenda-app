// Tipos gerados a partir do schema do Supabase (supabase/migrations/initial_schema.sql)
// Para regenerar automaticamente: supabase gen types typescript --linked > src/lib/database.types.ts

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          name: string
          icon_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          icon_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          icon_url?: string | null
          created_at?: string
        }
      }
      restaurants: {
        Row: {
          id: string
          name: string
          logo_url: string | null
          category_id: string | null
          rating: number | null
          delivery_time_min: number | null
          delivery_time_max: number | null
          delivery_fee: number | null
          discount_label: string | null
          status: 'pending' | 'approved' | 'rejected'
          owner_id: string | null
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          logo_url?: string | null
          category_id?: string | null
          rating?: number | null
          delivery_time_min?: number | null
          delivery_time_max?: number | null
          delivery_fee?: number | null
          discount_label?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          owner_id?: string | null
          sort_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          logo_url?: string | null
          category_id?: string | null
          rating?: number | null
          delivery_time_min?: number | null
          delivery_time_max?: number | null
          delivery_fee?: number | null
          discount_label?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          owner_id?: string | null
          sort_order?: number
          created_at?: string
        }
      }
      banners: {
        Row: {
          id: string
          title: string
          subtitle: string | null
          image_url: string | null
          active: boolean
          order: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          subtitle?: string | null
          image_url?: string | null
          active?: boolean
          order?: number
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          subtitle?: string | null
          image_url?: string | null
          active?: boolean
          order?: number
          created_at?: string
        }
      }
      featured_items: {
        Row: {
          id: string
          name: string
          image_url: string | null
          price: number
          original_price: number | null
          discount_label: string | null
          rating: number | null
          delivery_fee: number | null
          restaurant_id: string | null
          active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          image_url?: string | null
          price: number
          original_price?: number | null
          discount_label?: string | null
          rating?: number | null
          delivery_fee?: number | null
          restaurant_id?: string | null
          active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          image_url?: string | null
          price?: number
          original_price?: number | null
          discount_label?: string | null
          rating?: number | null
          delivery_fee?: number | null
          restaurant_id?: string | null
          active?: boolean
          created_at?: string
        }
      }
    }
  }
}

// Atalhos para os tipos de Row (leitura)
export type Category     = Database['public']['Tables']['categories']['Row']
export type Restaurant   = Database['public']['Tables']['restaurants']['Row']
export type Banner       = Database['public']['Tables']['banners']['Row']
export type FeaturedItem = Database['public']['Tables']['featured_items']['Row']

// featured_items com join de restaurants
export type FeaturedItemWithRestaurant = FeaturedItem & {
  restaurants: Pick<Restaurant, 'name' | 'logo_url'> | null
}
