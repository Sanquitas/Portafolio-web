import React from 'react'

export default function LucesFondo({ circleColor }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className={`absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] ${circleColor} transition-all duration-700`} />
      <div className="absolute top-[40%] right-[-10%] w-[450px] h-[450px] rounded-full blur-[130px] bg-emerald-500/10" />
      <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] rounded-full blur-[120px] bg-teal-500/10" />
    </div>
  )
}
