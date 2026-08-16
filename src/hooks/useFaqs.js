import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useFaqs() {
  const [faqs, setFaqs] = useState([])
  const [loading, setLoading] = useState(true)

  async function fetchFaqs() {
    setLoading(true)
    const { data, error } = await supabase
      .from('faq_categories')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error cargando FAQs:', error)
    } else {
      // Mapeamos para que el componente FaqTabs siga funcionando sin cambios
      const formattedData = data.map(cat => ({
        ...cat,
        id: cat.slug
      }))
      setFaqs(formattedData)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchFaqs()
  }, [])

  return { faqs, loading, refreshFaqs: fetchFaqs }
}
