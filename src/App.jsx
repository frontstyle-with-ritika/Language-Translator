import { useState, useEffect } from 'react'
import Header from "./components/Header"
import TranslateBox from "./components/TranslateBox"
import HistoryList from "./components/HistoryList"

function App() {

  // all my state variables
  const [darkMode, setDarkMode] = useState(false)
  const [sourceText, setSourceText] = useState("")
  const [translatedText, setTranslatedText] = useState("")
  const [targetLang, setTargetLang] = useState("es")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])
  const [apiKey, setApiKey] = useState(
    localStorage.getItem("rapidapi_key") || ""
  )

  // this adds or removes dark class on html tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  // languages i want to support
  const languages = [
    { code: "es", name: "Spanish",    flag: "🇪🇸" },
    { code: "fr", name: "French",     flag: "🇫🇷" },
    { code: "de", name: "German",     flag: "🇩🇪" },
    { code: "it", name: "Italian",    flag: "🇮🇹" },
    { code: "hi", name: "Hindi",      flag: "🇮🇳" },
    { code: "ja", name: "Japanese",   flag: "🇯🇵" },
    { code: "ko", name: "Korean",     flag: "🇰🇷" },
    { code: "zh", name: "Chinese",    flag: "🇨🇳" },
    { code: "ar", name: "Arabic",     flag: "🇸🇦" },
    { code: "ru", name: "Russian",    flag: "🇷🇺" },
    { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  ]

  // saving api key to localStorage so it stays after refresh
  const handleSaveApiKey = (key) => {
    localStorage.setItem("rapidapi_key", key)
    setApiKey(key)
  }

  // main translate function using RapidAPI
  const handleTranslate = async () => {
    if (!apiKey) {
      setError("Please add your RapidAPI key first.")
      return
    }
    if (!sourceText.trim()) {
      setError("Please enter some text to translate.")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(
        "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host": "google-translate113.p.rapidapi.com",
            "x-rapidapi-key": apiKey,
          },
          body: JSON.stringify({
            from: "en",
            to: targetLang,
            text: sourceText,
          }),
        }
      )

      if (!response.ok) {
        throw new Error("Translation failed. Check your API key.")
      }

      const data = await response.json()
      const result = data.trans || data.translated_text || data.translation

      if (!result) {
        throw new Error("No translation returned. Try again.")
      }

      // set the result
      setTranslatedText(result)

      // add to history with timestamp
      const selectedLang = languages.find((l) => l.code === targetLang)
      const newEntry = {
        id: Date.now(),
        sourceText: sourceText,
        translatedText: result,
        language: selectedLang.name,
        flag: selectedLang.flag,
        time: new Date().toLocaleTimeString(),
      }
      setHistory((prev) => [newEntry, ...prev])

    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  // clears both text boxes
  const handleClear = () => {
    setSourceText("")
    setTranslatedText("")
    setError(null)
  }

  return (
    <div
      className='min-h-screen transition-colors duration-300'
      style={{
        background: darkMode
          ? '#1a0a14'
          : 'linear-gradient(135deg, #fff0f5 0%, #ffe4ec 50%, #fff8e7 100%)'
      }}
    >
      <Header
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(!darkMode)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      <main className='max-w-4xl mx-auto px-4 py-8'>

        {/* page heading */}
        <div className='text-center mb-8'>
          <h2
            className='text-3xl font-bold mb-2'
            style={{
              background: 'linear-gradient(90deg, #ec4899, #f59e0b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Break The Language Barrier
          </h2>
          <p style={{ color: darkMode ? '#f9a8d4' : '#db2777' }}>
            Type in English and get instant translations
          </p>
        </div>

        {/* translation component */}
        <TranslateBox
          sourceText={sourceText}
          setSourceText={setSourceText}
          translatedText={translatedText}
          targetLang={targetLang}
          setTargetLang={setTargetLang}
          languages={languages}
          isLoading={isLoading}
          error={error}
          onTranslate={handleTranslate}
          onClear={handleClear}
          darkMode={darkMode}
        />

        {/* only show history if there are items */}
        {history.length > 0 && (
          <HistoryList
            history={history}
            onClear={() => setHistory([])}
            darkMode={darkMode}
          />
        )}

      </main>
    </div>
  )
}

export default App