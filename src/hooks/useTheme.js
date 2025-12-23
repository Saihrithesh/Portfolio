import { useState, useEffect } from 'react'

export const useTheme = () => {
  const [isDark, setIsDark] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    const isDarkMode = stored ? stored === 'dark' : prefersDark
    setIsDark(isDarkMode)
    updateTheme(isDarkMode)
    setIsLoaded(true)
  }, [])

  const updateTheme = (dark) => {
    const html = document.documentElement
    if (dark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
    updateTheme(newIsDark)
  }

  return { isDark, toggleTheme, isLoaded }
}
