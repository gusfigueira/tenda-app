import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import type { Category } from '../database.types'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('categories')
      .select('*')
      .then(({ data, error }) => {
        console.log('[useCategories] data:', JSON.stringify(data))
        console.log('[useCategories] error:', error)
        if (!error) setCategories(data ?? [])
        setLoading(false)
      })
  }, [])

  return { categories, loading }
}
