'use client'

import { useTheme } from '../contexts/ThemeContext'

export default function ThemeDebug() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <div className="fixed top-20 right-4 z-50 bg-black text-white p-2 rounded text-xs">
      <div>Theme: {theme}</div>
      <button onClick={toggleTheme} className="bg-blue-500 px-2 py-1 rounded mt-1">
        Toggle Debug
      </button>
    </div>
  )
}