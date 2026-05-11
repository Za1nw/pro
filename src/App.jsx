import { startTransition, useEffect, useState } from 'react'

import { ProfilePage } from '@/components/profile/profile-page'

const THEME_STORAGE_KEY = 'profile-page-theme'
const LANGUAGE_STORAGE_KEY = 'profile-page-language'

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

const getInitialLanguage = () => {
  if (typeof window === 'undefined') {
    return 'en'
  }

  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)

  if (storedLanguage === 'ar' || storedLanguage === 'en') {
    return storedLanguage
  }

  return 'en'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    const root = document.documentElement

    root.classList.toggle('dark', theme === 'dark')
    root.setAttribute('lang', language)
    root.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr')

    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  }, [language, theme])

  const handleThemeChange = (nextTheme) => {
    if (!nextTheme || nextTheme === theme) {
      return
    }

    startTransition(() => {
      setTheme(nextTheme)
    })
  }

  const handleLanguageChange = (nextLanguage) => {
    if (!nextLanguage || nextLanguage === language) {
      return
    }

    startTransition(() => {
      setLanguage(nextLanguage)
    })
  }

  return (
    <ProfilePage
      language={language}
      theme={theme}
      onLanguageChange={handleLanguageChange}
      onThemeChange={handleThemeChange}
    />
  )
}

export default App
