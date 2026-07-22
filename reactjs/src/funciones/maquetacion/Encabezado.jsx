import React from 'react'
import { Terminal, Sun, Moon } from 'lucide-react'

export default function Encabezado({ bgGradient, isDarkMode, toggleTheme }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 dark:bg-[#030712]/70 border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 overflow-hidden border border-slate-200 dark:border-slate-800 transition-transform group-hover:scale-105">
            <div className={`absolute inset-0 opacity-20 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${bgGradient}`} />
            <Terminal className="w-5 h-5 text-slate-700 dark:text-slate-300 relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight tracking-tight text-slate-800 dark:text-slate-100">
              Dev<span className="text-emerald-500">Mario</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">~/portafolio</span>
          </div>
        </div>

        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all hover:scale-105"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

      </div>
    </header>
  )
}
