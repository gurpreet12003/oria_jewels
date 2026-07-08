import { useEffect, useState } from 'react'
import { ProductAPI, CategoryAPI, SiteContentAPI } from '../services/api'
import { adaptProduct, adaptCategory, adaptSiteContent } from './adapters'

// Fetches products from the live admin API and adapts them to the shape
// existing components expect. `fallback` (already-adapted-shape products)
// is shown immediately and replaced once the real data arrives, so pages
// never render empty while the network request is in flight.
export function useProducts(params = {}, fallback = []) {
  const [products, setProducts] = useState(fallback)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const paramsKey = JSON.stringify(params)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    ProductAPI.list(params)
      .then((res) => {
        if (cancelled) return
        setProducts(res.data.map(adaptProduct))
        setError(null)
      })
      .catch((err) => {
        if (cancelled) return
        setError(err)
        // keep fallback data on failure so the page still renders something
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey])

  return { products, loading, error }
}

export function useCategories(fallback = []) {
  const [categories, setCategories] = useState(fallback)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    CategoryAPI.list()
      .then((res) => {
        if (cancelled) return
        setCategories(res.data.filter((c) => c.is_active).map(adaptCategory))
        setError(null)
      })
      .catch((err) => { if (!cancelled) setError(err) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return { categories, loading, error }
}

export function useSiteContent(fallback = {}) {
  const [content, setContent] = useState(fallback)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    SiteContentAPI.get()
      .then((res) => {
        if (cancelled) return
        setContent(adaptSiteContent(res.data))
      })
      .catch(() => { /* keep fallback on failure */ })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return { content, loading }
}
