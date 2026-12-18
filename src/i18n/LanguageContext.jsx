import { createContext, useContext, useEffect, useState } from 'react'
import { languages } from './languages'
import en from './translations/en'
import pcm from './translations/pcm'
import yo from './translations/yo'
import ig from './translations/ig'
import ha from './translations/ha'

const dictionaries = { en, pcm, yo, ig, ha }
const KEY = 'ninowatch-language'

const LanguageContext = createContext(null)

function loadLanguage() {
  try {
    const saved = localStorage.getItem(KEY)
    return languages.some((l) => l.code === saved) ? saved : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(loadLanguage)

  useEffect(() => {
    const found = languages.find((l) => l.code === language)
    document.documentElement.lang = found ? found.htmlLang : 'en'
  }, [language])

  function changeLanguage(code) {
    try {
      localStorage.setItem(KEY, code)
    } catch {
      console.log('Could not save language')
    }
    setLanguage(code)
  }

  // Missing words fall back to English, then to the key itself
  function t(key, values) {
    let text = dictionaries[language]?.[key] ?? en[key] ?? key
    if (values) {
      Object.entries(values).forEach(([name, value]) => {
        text = text.replaceAll(`{${name}}`, value)
      })
    }
    return text
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}