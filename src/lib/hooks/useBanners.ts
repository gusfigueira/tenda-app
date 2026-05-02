import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import type { Banner } from '../database.types'

export function useBanners() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('banners')
      .select('*')
      .eq('active', true)
      .order('order', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setBanners(data ?? [])
        setLoading(false)
      })
  }, [])

  return { banners, loading }
}
