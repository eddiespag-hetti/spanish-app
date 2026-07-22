import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { SrsRecord } from '../engine/srs'

interface AprendeDB extends DBSchema {
  srsRecords: {
    key: string
    value: SrsRecord
  }
}

let dbPromise: Promise<IDBPDatabase<AprendeDB>> | null = null

function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<AprendeDB>('aprende', 1, {
      upgrade(db) {
        db.createObjectStore('srsRecords', { keyPath: 'itemId' })
      },
    })
  }
  return dbPromise
}

export async function getSrsRecord(itemId: string): Promise<SrsRecord | undefined> {
  const db = await getDb()
  return db.get('srsRecords', itemId)
}

export async function putSrsRecord(record: SrsRecord): Promise<void> {
  const db = await getDb()
  await db.put('srsRecords', record)
}

export async function getAllSrsRecords(): Promise<SrsRecord[]> {
  const db = await getDb()
  return db.getAll('srsRecords')
}
