import styles from './WeatherDisplay.module.css'

export function WeatherDisplay({ city, weather, error }) {
  if (error) {
    return <div className={styles.message}>{error}</div>
  }

  if (!city || !weather) {
    return <div className={styles.message}>Введите название города</div>
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.city}>{city}</span>
        <span className={styles.icon}>{weather.icon}</span>
      </div>
      <div className={styles.main}>
        <span className={styles.temp}>{weather.temp}°C</span>
        <span className={styles.description}>{weather.description}</span>
      </div>
      <div className={styles.extra}>
        <span>Ветер: {weather.wind} м/с</span>
      </div>
      <div className={styles.week}>
        {weather.week.map((dayTemp, index) => (
          <div key={index} className={styles.day}>
            <span>День {index + 1}</span>
            <span>{dayTemp}°C</span>
          </div>
        ))}
      </div>
    </div>
  )
}


