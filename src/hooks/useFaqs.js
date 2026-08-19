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

    if (!error && data) {
      setFaqs(data)
    } else {
      console.error(error)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchFaqs()
  }, [])

  return { faqs, loading, refreshFaqs: fetchFaqs }
}
