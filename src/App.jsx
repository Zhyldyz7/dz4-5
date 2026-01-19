import { useCallback, useState } from 'react'
import { WeatherSearch } from './components/WeatherSearch'
import { WeatherDisplay } from './components/WeatherDisplay'
import { weatherData } from './data/weatherData'
import styles from './App.module.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  const handleSearch = useCallback((query) => {
    if (!query) {
      setCity('')
      setWeather(null)
      setError('')
      return
    }

    const normalizedQuery = query.trim().toLowerCase()
    const foundEntry = Object.entries(weatherData).find(
      ([name]) => name.toLowerCase() === normalizedQuery
    )

    if (!foundEntry) {
      setCity(query)
      setWeather(null)
      setError('Город не найден')
      return
    }

    const [foundCity, foundWeather] = foundEntry
    setCity(foundCity)
    setWeather(foundWeather)
    setError('')
  }, [])

  return (
    <div className={styles.app}>
      <div className={styles.card}>
        <h1 className={styles.title}>Weather Lookup</h1>
        <WeatherSearch onSearch={handleSearch} />
        <WeatherDisplay city={city} weather={weather} error={error} />
      </div>
    </div>
  )
}

export default App
