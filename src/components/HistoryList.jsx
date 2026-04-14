function HistoryList({ history, onClear, darkMode }) {

  return (
    <div className="mt-8">

      {/* history section header */}
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-lg font-bold"
          style={{ color: darkMode ? '#fce7f3' : '#831843' }}
        >
          Translation History
        </h3>
        <button
          onClick={onClear}
          className="text-xs px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity"
          style={{
            background: 'rgba(244,114,182,0.1)',
            color: '#be185d',
            border: '1px solid rgba(244,114,182,0.3)'
          }}
        >
          Clear All
        </button>
      </div>

      {/* list of past translations */}
      <div className="space-y-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl p-4"
            style={{
              background: darkMode
                ? 'rgba(244,114,182,0.05)'
                : 'rgba(255,255,255,0.55)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(244,114,182,0.25)'
            }}
          >

            {/* language and time */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span>{item.flag}</span>
                <span
                  className="text-sm font-medium"
                  style={{ color: '#be185d' }}
                >
                  English → {item.language}
                </span>
              </div>
              <span
                className="text-xs"
                style={{ color: 'rgba(190,24,93,0.6)' }}
              >
                {item.time}
              </span>
            </div>

            {/* original and translated text */}
            <div className="grid md:grid-cols-2 gap-3">
              <div
                className="rounded-xl p-3"
                style={{
                  background: 'rgba(244,114,182,0.05)',
                  border: '1px solid rgba(244,114,182,0.15)'
                }}
              >
                <p
                  className="text-xs mb-1"
                  style={{ color: '#f472b6' }}
                >
                  Original
                </p>
                <p
                  className="text-sm line-clamp-2"
                  style={{ color: darkMode ? '#fce7f3' : '#9d174d' }}
                >
                  {item.sourceText}
                </p>
              </div>
              <div
                className="rounded-xl p-3"
                style={{
                  background: 'rgba(251,191,36,0.08)',
                  border: '1px solid rgba(251,191,36,0.2)'
                }}
              >
                <p
                  className="text-xs mb-1"
                  style={{ color: '#fbbf24' }}
                >
                  Translated
                </p>
                <p
                  className="text-sm line-clamp-2"
                  style={{ color: darkMode ? '#fce7f3' : '#9d174d' }}
                >
                  {item.translatedText}
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}

export default HistoryList