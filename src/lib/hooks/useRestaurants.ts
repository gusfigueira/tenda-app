import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import type { Restaurant } from '../database.types'

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('restaurants')
      .select('*')
      .eq('status', 'approved')
      .then(({ data, error }) => {
        if (!error) {
          const sorted = (data ?? []).sort((a, b) => {
            if (a.sort_order === 0 && b.sort_order !== 0) return 1
            if (a.sort_order !== 0 && b.sort_order === 0) return -1
            return a.sort_order - b.sort_order
          })
          setRestaurants(sorted)
        }
        setLoading(false)
      })
  }, [])

  return { restaurants, loading }
}
