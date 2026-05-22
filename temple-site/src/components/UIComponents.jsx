import { GiLotus, GiTempleDoor } from 'react-icons/gi'
import { FaWhatsapp, FaPrayingHands, FaBell } from 'react-icons/fa'
import { motion } from 'framer-motion'

export function OrnamentalDivider({ className = '' }) {
  return (
    <div className={`ornamental-divider ${className}`}>
      <GiLotus className="text-gold text-2xl" />
    </div>
  )
}

export function PageHero({ title, english }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#FDF6E3] via-[#F8EDD8] to-[#F3E4C5] py-28 md:py-36 lg:py-40 text-center flex items-center justify-center">
      
      {/* Mandala Background Pattern (SVG) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 400 400" className="w-[500px] md:w-[700px] lg:w-[900px] h-auto opacity-[0.04]" fill="none" stroke="#8B4513">
          <circle cx="200" cy="200" r="180" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="150" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="120" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="90" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="60" strokeWidth="0.5" />
          {/* Petal arcs */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180
            const x1 = 200 + 180 * Math.cos(angle)
            const y1 = 200 + 180 * Math.sin(angle)
            return <line key={i} x1="200" y1="200" x2={x1} y2={y1} strokeWidth="0.3" />
          })}
        </svg>
      </div>
      
      {/* Soft warm glow behind text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/8 via-transparent to-transparent pointer-events-none" />

      {/* Top ornamental gold border */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
      <div className="absolute top-1 inset-x-0 h-[0.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      {/* Content */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} 
        className="relative z-10 px-6 max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        {/* Decorative top element — twin lotuses with gold line */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="h-[1px] w-10 md:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
          <GiLotus className="text-[#D4AF37] text-2xl md:text-3xl opacity-60" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40" />
          <GiLotus className="text-[#D4AF37] text-2xl md:text-3xl opacity-60" />
          <div className="h-[1px] w-10 md:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
        </div>

        {/* English subtitle — above Tamil title for hierarchy */}
        <p className="text-[#8B6914] text-[10px] md:text-xs uppercase tracking-[0.45em] font-semibold mb-5 opacity-70">
          {english}
        </p>

        {/* Main Tamil Title */}
        <h1 className="tamil-serif text-2xl sm:text-4xl md:text-5xl lg:text-[3.8rem] font-bold leading-[1.2] text-[#5A1A1A] drop-shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          {title}
        </h1>

        {/* Bottom ornamental divider */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <div className="h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent to-[#D4AF37]/50" />
          <div className="w-2 h-2 rounded-full border border-[#D4AF37]/40" />
          <div className="h-[1px] w-12 md:w-20 bg-gradient-to-l from-transparent to-[#D4AF37]/50" />
        </div>
      </motion.div>

      {/* Bottom ornamental gold border */}
      <div className="absolute bottom-0 inset-x-0 h-[0.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
    </div>
  )
}

export function SectionTitle({ tamil, english, subtitle, className = '', center = true }) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''} ${className}`}>
      {english && (
        <p className="text-saffron font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-3">
          {english}
        </p>
      )}
      {tamil && (
        <h2 className="tamil-serif text-2xl md:text-4xl lg:text-5xl font-bold text-maroon mb-6 leading-snug">
          {tamil}
        </h2>
      )}
      {subtitle && (
        <p className="tamil text-temple-brown/50 text-sm md:text-base mt-4 mb-6 w-full text-center leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`flex items-center gap-4 mt-12 ${center ? 'justify-center' : ''}`}>
        <div className="h-[1.5px] w-12 md:w-20 bg-gradient-to-r from-transparent via-gold to-gold" />
        <div className="flex items-center gap-2 text-gold">
          <GiLotus className="text-xl md:text-2xl opacity-40" />
          <FaPrayingHands className="text-lg md:text-xl" />
          <GiLotus className="text-xl md:text-2xl opacity-40" />
        </div>
        <div className="h-[1.5px] w-12 md:w-20 bg-gradient-to-l from-transparent via-gold to-gold" />
      </div>
    </div>
  )
}

export function LoadingSkeleton({ type = 'card', count = 3 }) {
  if (type === 'card') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="temple-card p-8">
            <div className="skeleton h-6 w-3/4 mb-4" />
            <div className="skeleton h-4 w-full mb-3" />
            <div className="skeleton h-4 w-5/6 mb-3" />
            <div className="skeleton h-4 w-2/3" />
          </div>
        ))}
      </div>
    )
  }

  if (type === 'gallery') {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="skeleton aspect-square rounded-2xl" />
        ))}
      </div>
    )
  }

  if (type === 'line') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="skeleton h-5 w-full" style={{ width: `${90 - i * 10}%` }} />
        ))}
      </div>
    )
  }

  return null
}

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="w-14 h-14 sm:w-16 sm:h-16 bg-green-500 rounded-2xl flex items-center justify-center text-white text-2xl sm:text-3xl shadow-xl hover:bg-green-600 hover:scale-110 transition-all duration-300 group"
      style={{ position: 'fixed', bottom: '24px', right: '16px', zIndex: 9999 }}
      aria-label="Contact on WhatsApp"
    >
      <FaWhatsapp className="group-hover:rotate-12 transition-transform" />
    </a>
  )
}

export function FloatingDiya() {
  return (
    <div className="fixed bottom-8 left-8 z-30 text-4xl text-saffron opacity-20 pointer-events-none select-none hidden lg:block hover:opacity-100 transition-opacity duration-500">
      <GiTempleDoor />
    </div>
  )
}
