import { useEffect, useState } from 'react'
import { getAllSrsRecords } from '../storage/db'
import type { SrsRecord } from '../engine/srs'

export function useSrsRecords() {
  const [records, setRecords] = useState<SrsRecord[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    getAllSrsRecords().then((r) => {
      if (!cancelled) {
        setRecords(r)
        setLoaded(true)
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  return { records, loaded }
}
