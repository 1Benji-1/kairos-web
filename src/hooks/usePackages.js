import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function usePackages() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchPackages() {
    setLoading(true)
    const { data, error } = await supabase
      .from('packages')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error cargando paquetes:', error)
    } else {
      // Convertimos el formato de base de datos (snake_case) al formato de React (camelCase)
      const formattedData = data.map(pkg => ({
        ...pkg,
        priceAmount: pkg.price_amount,
        pricePrefix: pkg.price_prefix,
        priceUnit: pkg.price_unit,
        cardImage: pkg.card_image,
        notIncludes: pkg.not_includes
      }))
      setPackages(formattedData)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchPackages()
  }, [])

  const getPackageBySlug = (slug) => {
    return packages.find((p) => p.slug === slug)
  }

  return { packages, getPackageBySlug, loading, refreshPackages: fetchPackages }
}
