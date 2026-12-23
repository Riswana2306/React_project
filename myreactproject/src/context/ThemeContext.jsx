import { useEffect, useState } from 'react'
import { ThemeContext } from './themeContextObject'

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('rl-theme') === 'dark'
    } catch {
      return false
    }
  })

  const [snowOn, setSnowOn] = useState(() => {
    try {
      const saved = localStorage.getItem('rl-snow')
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('rl-theme', isDark ? 'dark' : 'light')
    } catch {
      // ignore storage errors
    }
  }, [isDark])

  useEffect(() => {
    try {
      localStorage.setItem('rl-snow', String(snowOn))
    } catch {
      // ignore storage errors
    }
  }, [snowOn])

  const toggleTheme = () => setIsDark((prev) => !prev)
  const toggleSnow = () => setSnowOn((prev) => !prev)

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, snowOn, toggleSnow }}>
      {children}
    </ThemeContext.Provider>
  )
}
