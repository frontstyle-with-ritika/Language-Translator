import { useState } from "react"
import BorderGlow from "./BorderGlow"

function TranslateBox({
  sourceText, setSourceText,
  translatedText,
  targetLang, setTargetLang,
  languages,
  isLoading, error,
  onTranslate, onClear,
  darkMode
}) {

  const [copied, setCopied] = useState(false)

  // find the currently selected language
  const selectedLang = languages.find((l) => l.code === targetLang)

  // copy translation to clipboard
  const handleCopy = async () => {
    await navigator.clipboard.writeText(translatedText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // word count for the input
  const wordCount = sourceText.trim()
    ? sourceText.trim().split(/\s+/).length
    : 0

  // reusing same panel style in both boxes
  const panelStyle = {
    background: darkMode
      ? 'rgba(244,114,182,0.05)'
      : 'rgba(255,255,255,0.55)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(244,114,182,0.25)'
  }

  return (
    <div className="space-y-4">

      {/* language selector buttons */}
      <div
        className="rounded-2xl p-4"
        style={{
          background: darkMode
            ? 'rgba(244,114,182,0.05)'
            : 'rgba(255,255,255,0.55)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(244,114,182,0.25)'
        }}
      >
        <p
          className="text-xs font-medium mb-3 uppercase tracking-wide"
          style={{ color: '#be185d' }}
        >
          Translate to:
        </p>
        <div className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setTargetLang(lang.code)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all hover:scale-105"
              style={
                targetLang === lang.code
                  ? {
                      background: 'linear-gradient(135deg, #f472b6, #fbbf24)',
                      color: 'white',
                      border: 'none'
                    }
                  : {
                      background: 'rgba(244,114,182,0.08)',
                      color: darkMode ? '#fda4af' : '#9d174d',
                      borderColor: 'rgba(244,114,182,0.2)'
                    }
              }
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* two translation panels side by side */}
      <div className="grid md:grid-cols-2 gap-4">

        {/* input panel - where user types */}
        <BorderGlow glowColor="244 114 182" borderRadius={16} glowRadius={80}>
          <div className="rounded-2xl flex flex-col min-h-[260px]" style={panelStyle}>

            <div
              className="flex items-center justify-between px-5 py-3"
              style={{ borderBottom: '1px solid rgba(244,114,182,0.15)' }}
            >
              <div className="flex items-center gap-2">
                <span>🇬🇧</span>
                <span
                  className="text-sm font-medium"
                  style={{ color: darkMode ? '#fce7f3' : '#9d174d' }}
                >
                  English
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className="text-xs"
                  style={{ color: 'rgba(190,24,93,0.7)' }}
                >
                  {sourceText.length} chars · {wordCount} words
                </span>
                {sourceText && (
                  <button
                    onClick={onClear}
                    className="text-xs px-2 py-1 rounded-lg hover:opacity-80"
                    style={{
                      background: 'rgba(244,114,182,0.1)',
                      color: '#be185d'
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* textarea for typing */}
            <div className="flex-1 px-5 py-4">
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.ctrlKey) onTranslate()
                }}
                placeholder="Type or paste English text here..."
                className="w-full h-full min-h-[160px] resize-none bg-transparent text-base outline-none placeholder-pink-400"
                style={{
                  color: darkMode ? '#fce7f3' : '#9d174d',
                  caretColor: '#f472b6'
                }}
              />
            </div>

            <div
              className="px-5 py-3"
              style={{ borderTop: '1px solid rgba(244,114,182,0.15)' }}
            >
              <span
                className="text-xs"
                style={{ color: 'rgba(190,24,93,0.7)' }}
              >
                Press Ctrl + Enter to translate
              </span>
            </div>
          </div>
        </BorderGlow>

        {/* output panel - shows translation */}
        <BorderGlow glowColor="244 114 182" borderRadius={16} glowRadius={80}>
          <div
            className="rounded-2xl flex flex-col min-h-[260px] relative overflow-hidden"
            style={panelStyle}
          >

            <div
              className="flex items-center justify-between px-5 py-3"
              style={{ borderBottom: '1px solid rgba(244,114,182,0.15)' }}
            >
              <div className="flex items-center gap-2">
                <span>{selectedLang.flag}</span>
                <span
                  className="text-sm font-medium"
                  style={{ color: darkMode ? '#fce7f3' : '#9d174d' }}
                >
                  {selectedLang.name}
                </span>
              </div>

              {/* copy button only shows when there is a translation */}
              {translatedText && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg transition-all hover:opacity-80"
                  style={{
                    background: copied
                      ? 'rgba(34,197,94,0.1)'
                      : 'rgba(244,114,182,0.1)',
                    color: copied ? '#16a34a' : '#be185d',
                    border: `1px solid ${copied
                      ? 'rgba(34,197,94,0.3)'
                      : 'rgba(244,114,182,0.3)'}`
                  }}
                >
                  {copied ? "✅ Copied!" : "📋 Copy"}
                </button>
              )}
            </div>

            {/* this section shows loading, error or result */}
            <div className="flex-1 px-5 py-4 flex items-start">
              {isLoading ? (
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className="w-2 h-2 rounded-full animate-bounce"
                    style={{ background: '#f472b6', animationDelay: "0ms" }}
                  />
                  <div
                    className="w-2 h-2 rounded-full animate-bounce"
                    style={{ background: '#f472b6', animationDelay: "150ms" }}
                  />
                  <div
                    className="w-2 h-2 rounded-full animate-bounce"
                    style={{ background: '#f472b6', animationDelay: "300ms" }}
                  />
                  <span
                    className="text-sm ml-2"
                    style={{ color: '#f472b6' }}
                  >
                    Translating...
                  </span>
                </div>
              ) : error ? (
                <div
                  className="w-full rounded-xl p-4"
                  style={{
                    background: 'rgba(244,114,182,0.1)',
                    border: '1px solid rgba(244,114,182,0.3)'
                  }}
                >
                  <p className="text-sm" style={{ color: '#be185d' }}>
                    {error}
                  </p>
                </div>
              ) : translatedText ? (
                <p
                  className="text-base leading-relaxed"
                  style={{
                    color: darkMode ? '#fce7f3' : '#9d174d',
                    direction: targetLang === "ar" ? "rtl" : "ltr"
                  }}
                >
                  {translatedText}
                </p>
              ) : (
                <p
                  className=" text-md"
                  style={{ color:' rgba(249, 168, 212, 1.8) ' }}
                >
                  Your translation will appear here...
                </p>
              )}
            </div>

            <div
              className="px-5 py-3"
              style={{ borderTop: '1px solid rgba(244,114,182,0.15)' }}
            >
              <span
                className="text-xs"
                style={{ color: 'rgba(190,24,93,0.7)' }}
              >
                {translatedText
                  ? `${translatedText.length} characters`
                  : "Powered by Google Translate via RapidAPI"}
              </span>
            </div>
          </div>
        </BorderGlow>

      </div>

      {/* translate button */}
      <div className="flex justify-center">
        <button
          onClick={onTranslate}
          disabled={isLoading || !sourceText.trim()}
          className="flex items-center gap-3 px-10 py-3.5 rounded-xl text-base font-semibold text-white hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all"
          style={{
            background: 'linear-gradient(135deg, #f472b6, #fbbf24)',
            boxShadow: '0 4px 20px rgba(244,114,182,0.35)'
          }}
        >
          {isLoading
            ? <> ⏳ Translating...</>
            : <> 🌍 Translate Now</>
          }
        </button>
      </div>

    </div>
  )
}

export default TranslateBox