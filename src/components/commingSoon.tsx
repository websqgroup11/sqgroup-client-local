"use client"
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'

const TARGET = new Date(Date.now() + (170 * 86400 + 6 * 3600 + 10 * 60 + 14) * 1000)

function getTimeLeft() {
  const diff = Math.max(0, TARGET.getTime() - Date.now())
  const days = Math.floor(diff / 86400000)
  const hours = Math.floor((diff % 86400000) / 3600000)
  const minutes = Math.floor((diff % 3600000) / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)
  return { days, hours, minutes, seconds }
}

function AnalogClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const seconds = time.getSeconds()
  const minutes = time.getMinutes()
  const hours = time.getHours() % 12

  const secDeg = seconds * 6
  const minDeg = minutes * 6 + seconds * 0.1
  const hrDeg = hours * 30 + minutes * 0.5

  const ticks = Array.from({ length: 60 }, (_, i) => i)

  return (
    <div className="relative" style={{ width: 360, height: 360 }}>
      <div
        className="absolute inset-0 rounded-full border border-white/20"
        style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.05), inset 0 0 20px rgba(0,0,0,0.5)' }}
      />
      <div
        className="absolute inset-0 rounded-full bg-black/30"
        
      />

      <svg className="absolute inset-0" width="360" height="360" viewBox="0 0 160 160">
        {ticks.map((i) => {
          const angle = (i * 6 - 90) * (Math.PI / 180)
          const isMajor = i % 5 === 0
          const r1 = isMajor ? 72 : 75
          const r2 = 78
          return (
            <line
              key={i}
              x1={80 + r1 * Math.cos(angle)}
              y1={80 + r1 * Math.sin(angle)}
              x2={80 + r2 * Math.cos(angle)}
              y2={80 + r2 * Math.sin(angle)}
              stroke={isMajor ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.25)'}
              strokeWidth={isMajor ? 2 : 1}
            />
          )
        })}
      </svg>

      <div
        className="absolute origin-bottom rounded-full"
        style={{
          width: 3,
          height: 60,
          background: '#fff',
          bottom: '50%',
          left: 'calc(50% - 1.5px)',
          transformOrigin: 'bottom center',
          transform: `rotate(${hrDeg}deg)`,
          boxShadow: '0 0 4px rgba(255,255,255,0.5)',
        }}
      />

      <div
        className="absolute origin-bottom rounded-full"
        style={{
          width: 2,
          height: 80,
          background: '#fff',
          bottom: '50%',
          left: 'calc(50% - 1px)',
          transformOrigin: 'bottom center',
          transform: `rotate(${minDeg}deg)`,
          boxShadow: '0 0 4px rgba(255,255,255,0.5)',
        }}
      />

      <div
        className="absolute"
        style={{
          width: 1.5,
          height: 100,
          background: '#f59e0b',
          bottom: '50%',
          left: 'calc(50% - 0.75px)',
          transformOrigin: 'bottom center',
          transform: `rotate(${secDeg}deg)`,
          boxShadow: '0 0 6px rgba(245,158,11,0.8)',
        }}
      />

      <div
        className="absolute rounded-full"
        style={{
          width: 10,
          height: 10,
          background: '#f59e0b',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 8px rgba(245,158,11,0.9)',
          zIndex: 10,
        }}
      />
    </div>
  )
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span
        className="text-white font-bold"
        style={{ fontSize: 'clamp(28px, 5vw, 48px)', lineHeight: 1, letterSpacing: '-0.02em' }}
      >
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-white/50 text-xs mt-1 tracking-widest uppercase">{label}</span>
    </div>
  )
}

function Dot() {
  return (
    <div className="flex flex-col items-center justify-center gap-1 self-start mt-3">
      <span className="w-1 h-1 rounded-full bg-amber-400 block" />
      <span className="w-1 h-1 rounded-full bg-amber-400 block" />
    </div>
  )
}

export default function CommingSoon() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft())
  const [email, setEmail] = useState('')

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-10"
      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-700 to-emerald-700"
     
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 20% 40%, rgba(80,60,120,0.6) 0%, transparent 60%), radial-gradient(ellipse at 80% 60%, rgba(30,60,100,0.5) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.65) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-lg text-center">

        <div className="mb-6 flex flex-col items-center">
          <svg width="32" height="28" viewBox="0 0 32 28" fill="none" className="mb-1">
            <polygon points="16,0 32,28 0,28" fill="white" opacity="0.9" />
            <polygon points="16,8 26,28 6,28" fill="none" stroke="white" strokeWidth="1" opacity="0.4" />
          </svg>
          <span className="text-white font-bold tracking-[0.3em] text-sm uppercase mt-1">SQ Group</span>
        </div>
        <div>
            <h5 className='text-3xl mb-10 font-semibold text-orange-400'>... Comming Soon ...</h5>
        </div>

        <div className="mb-6">
          <AnalogClock />
        </div>

        <div className="flex items-start gap-4 mb-8">
          <CountdownUnit value={timeLeft.days} label="Days" />
          <Dot />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <Dot />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <Dot />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </div>

        <h1
          className="text-white font-bold mb-2"
          style={{ fontSize: 'clamp(18px, 4vw, 26px)', letterSpacing: '-0.01em' }}
        >
          Our Website is under construction.
        </h1>

        <p className="text-white/45 text-sm mb-6 leading-relaxed">
          Stay tuned for Something amazing,{' '}
          <span className="text-white/60">Subscribe to be notified</span>
        </p>

        <div className="flex w-full max-w-sm rounded-full overflow-hidden border border-white/20 bg-white/10 backdrop-blur-sm mb-8">
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-transparent text-white placeholder-white/40 text-sm px-5 py-3 outline-none"
          />
          <button
            className="px-5 py-3 rounded-full text-sm font-semibold text-white bg-orange-500"
          >
            ➜
          </button>
        </div>

        <div className="">
            <Link href="/contact"
              className="bg-btnPrimary px-10 py-3 rounded-2xl text-white hover:text-white hover:bg-btnSecondary text-sm font-semibold transition-colors uppercase"
            >
              Contact Us
            </Link>
          
        </div>
      </div>
    </div>
  )
}
