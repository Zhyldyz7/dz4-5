import { useEffect, useMemo, useState } from 'react'
import { debouncer } from '../utils/debouncer'
import styles from './WeatherSearch.module.css'

export function WeatherSearch({ onSearch }) {
  const [value, setValue] = useState('')

  const debouncedSearch = useMemo(
    () =>
      debouncer((query) => {
        onSearch(query)
      }, 500),
    [onSearch]
  )

  useEffect(() => {
    debouncedSearch(value.trim())
  }, [value, debouncedSearch])

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        type="text"
        placeholder="Enter city (London, Paris, Tokyo, Toronto)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  )
}


