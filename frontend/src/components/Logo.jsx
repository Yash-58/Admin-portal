import React from 'react'

export function RakshTagLogo({ compact = false }) {
  return (
    <div className={`flex items-center ${compact ? 'justify-center' : 'flex-col gap-2.5'}`}>
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-teal-400/20 via-teal-500/10 to-indigo-500/20 p-[1.5px] ring-1 ring-teal-400/40 shadow-[0_0_24px_rgba(20,184,166,0.22)]">
        <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0d1829]">
          <svg
            viewBox="0 0 40 40"
            className="h-7 w-7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="RakshTag Logo"
          >
            <path
              d="M9 28V12.5C9 11.67 9.67 11 10.5 11H16.8C19.6 11 21.5 12.6 21.5 15.2C21.5 17.2 20.3 18.6 18.4 19.1L22 28M9 19.4H16.5"
              stroke="#5eead4"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22.5 11.5H31.5M27 11.5V28"
              stroke="#ffffff"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0b1220] bg-emerald-400" />
      </div>
      {!compact && (
        <div className="text-center leading-none">
          <span className="font-display text-[20px] font-bold tracking-tight text-white">
            Raksh
            <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
              Tag
            </span>
          </span>
        </div>
      )}
    </div>
  )
}
