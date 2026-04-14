import { useState } from "react"

function Header({ darkMode, onToggleDark, apiKey, onSaveApiKey }) {

  const [showModal, setShowModal] = useState(false)
  const [inputKey, setInputKey] = useState("")

  // saves key and closes modal
  const handleSave = () => {
    if (!inputKey.trim()) return
    onSaveApiKey(inputKey.trim())
    setInputKey("")
    setShowModal(false)
  }

  return (
    <>
      <header
        className="border-b transition-colors duration-300"
        style={{
          background: darkMode
            ? 'rgba(26,10,20,0.9)'
            : 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(12px)',
          borderColor: 'rgba(244,114,182,0.3)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">

          {/* logo section */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{ background: 'linear-gradient(135deg, #f472b6, #fbbf24)' }}
            >
              🌐
            </div>
            <div>
              <h1
                className="text-lg font-bold"
                style={{ color: darkMode ? '#fce7f3' : '#831843' }}
              >
                LanguageFlow
              </h1>
              <p className="text-xs" style={{ color: '#f472b6' }}>
                English → Any Language
              </p>
            </div>
          </div>

          {/* right side buttons */}
          <div className="flex items-center gap-3">

            {/* dark mode toggle */}
            <button
              onClick={onToggleDark}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:opacity-80 text-lg"
              style={{
                background: 'rgba(244,114,182,0.1)',
                border: '1px solid rgba(244,114,182,0.3)'
              }}
              title="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            {/* api key button - green when connected red when not */}
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all hover:opacity-80"
              style={{
                background: 'rgba(244,114,182,0.1)',
                color: '#9d174d',
                borderColor: 'rgba(244,114,182,0.3)'
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: apiKey ? '#ec4899' : '#f87171' }}
              />
              {apiKey ? "API Connected" : "Add API Key"}
            </button>

          </div>
        </div>
      </header>

      {/* api key modal */}
      {showModal && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 p-4"
          style={{
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(4px)'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false)
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl p-6 shadow-2xl"
            style={{
              background: darkMode
                ? '#2d1020'
                : 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(244,114,182,0.3)'
            }}
          >

            {/* modal header */}
            <div className="flex items-center justify-between mb-4">
              <h3
                className="text-lg font-bold"
                style={{ color: darkMode ? '#fce7f3' : '#831843' }}
              >
                Add RapidAPI Key
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80 text-lg"
                style={{ background: 'rgba(244,114,182,0.1)' }}
              >
                ✕
              </button>
            </div>

            {/* shows this if key already saved */}
            {apiKey && (
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg mb-4 text-sm"
                style={{
                  background: 'rgba(244,114,182,0.1)',
                  border: '1px solid rgba(244,114,182,0.3)',
                  color: '#9d174d'
                }}
              >
                ✅ API key is saved and active
              </div>
            )}

            {/* input field */}
            <label
              className="block text-sm font-medium mb-1.5"
              style={{ color: darkMode ? '#fce7f3' : '#831843' }}
            >
              Your RapidAPI Key
            </label>
            <input
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSave() }}
              placeholder="Paste your key here..."
              className="w-full px-4 py-3 rounded-xl text-sm outline-none mb-4"
              style={{
                background: 'rgba(244,114,182,0.05)',
                border: '1px solid rgba(244,114,182,0.3)',
                color: darkMode ? '#fce7f3' : '#9d174d'
              }}
            />

            {/* steps to get api key */}
            <div
              className="rounded-xl p-3 mb-4"
              style={{
                background: 'rgba(244,114,182,0.05)',
                border: '1px solid rgba(244,114,182,0.2)'
              }}
            >
              <p
                className="text-xs font-medium mb-1"
                style={{ color: darkMode ? '#fce7f3' : '#831843' }}
              >
                How to get your key:
              </p>
              <ol
                className="text-xs list-decimal list-inside space-y-0.5"
                style={{ color: '#be185d' }}
              >
                <li>Go to rapidapi.com and sign up</li>
                <li>Search "Google Translate113"</li>
                <li>Subscribe to free tier</li>
                <li>Copy your API key</li>
              </ol>
            </div>

            {/* cancel and save buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium hover:opacity-80 transition-opacity"
                style={{
                  background: 'rgba(244,114,182,0.1)',
                  color: '#be185d'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!inputKey.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, #f472b6, #fbbf24)'
                }}
              >
                Save Key
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  )
}

export default Header