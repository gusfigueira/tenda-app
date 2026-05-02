import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import type { FeaturedItemWithRestaurant } from '../database.types'

export function useFeaturedItems() {
  const [items, setItems] = useState<FeaturedItemWithRestaurant[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('featured_items')
      .select('*, restaurants(name, logo_url)')
      .eq('active', true)
      .then(({ data, error }) => {
        if (!error) setItems((data as FeaturedItemWithRestaurant[]) ?? [])
        setLoading(false)
      })
  }, [])

  return { items, loading }
}
