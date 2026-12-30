import { createContext, useContext, useEffect, useState } from 'react'
import { playBikeRev, startBikeEngine, stopBikeEngine } from './bikeSound'
import { startWeatherSound, stopWeatherSound } from './weatherSound'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('rl-theme') === 'dark'
    } catch {
      return false
    }
  })

  // Weather modes: 'winter' | 'rain' | 'storm' | 'sunny' | 'tsunami' | 'choco' | 'money' | 'books' | 'off'
  const [weather, setWeatherState] = useState(() => {
    try {
      return localStorage.getItem('rl-weather') || 'winter'
    } catch {
      return 'winter'
    }
  })

  // Start audio muted by default (browser autoplay policy); starts cleanly on user click
  const [weatherSoundOn, setWeatherSoundOn] = useState(false)
  const [bikeSoundOn, setBikeSoundOn] = useState(false)
  const [bikeSprintId, setBikeSprintId] = useState(0)

  useEffect(() => {
    try {
      localStorage.setItem('rl-theme', isDark ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }, [isDark])

  useEffect(() => {
    try {
      localStorage.setItem('rl-weather', weather)
    } catch {
      // ignore
    }
  }, [weather])

  useEffect(() => {
    return () => {
      stopBikeEngine()
      stopWeatherSound()
    }
  }, [])

  const toggleTheme = () => setIsDark((prev) => !prev)

  // Clicking a weather pill switches visual mode AND plays its sound if sound is enabled
  const setWeather = (mode) => {
    setWeatherState(mode)
    if (mode === 'off') {
      stopWeatherSound()
    } else if (weatherSoundOn) {
      startWeatherSound(mode)
    }
  }

  const toggleSnow = () => {
    setWeather(weather === 'winter' ? 'off' : 'winter')
  }

  const toggleWeatherSound = () => {
    setWeatherSoundOn((prev) => {
      const next = !prev
      if (next) {
        const activeMode = weather === 'off' ? 'winter' : weather
        if (weather === 'off') setWeatherState('winter')
        startWeatherSound(activeMode)
      } else {
        stopWeatherSound()
      }
      return next
    })
  }

  const toggleBikeSound = () => {
    setBikeSoundOn((prev) => {
      const next = !prev
      if (next) {
        startBikeEngine()
        playBikeRev()
        setBikeSprintId((n) => n + 1)
      } else {
        stopBikeEngine()
      }
      return next
    })
  }

  const triggerRev = (forcePlay = false) => {
    if (bikeSoundOn || forcePlay) {
      playBikeRev()
      setBikeSprintId((n) => n + 1)
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        toggleTheme,
        weather,
        setWeather,
        snowOn: weather === 'winter',
        toggleSnow,
        weatherSoundOn,
        toggleWeatherSound,
        bikeSoundOn,
        toggleBikeSound,
        bikeSprintId,
        triggerRev,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return ctx
}
