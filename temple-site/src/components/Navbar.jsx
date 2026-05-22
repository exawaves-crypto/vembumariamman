import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaPrayingHands, FaHeart } from 'react-icons/fa'
import { GiTempleDoor, GiLotus } from 'react-icons/gi'
import useAppStore from '../store/appStore'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/donors', label: 'Donors' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const openDonateModal = useAppStore((s) => s.openDonateModal)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])



  return (
    <>
      {/* Top info bar */}
      <div className="bg-maroon-dark text-white/90 text-[11px] py-2 px-4 hidden md:block border-b border-white/5">
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 hover:text-gold-light transition-colors cursor-pointer">
              <FaPhone className="text-gold" /> +91 98765 43210
            </span>
            <span className="flex items-center gap-2 hover:text-gold-light transition-colors cursor-pointer">
              <FaEnvelope className="text-gold" /> info@vembumariamman.org
            </span>
          </div>
          <div className="tamil text-gold-light flex items-center gap-4 tracking-wide">
            <GiLotus className="text-gold animate-pulse" />
            <span>ஓம் சக்தி! அம்மன் அருள் உங்களுக்கு கிடைக்கட்டும்</span>
            <FaPrayingHands className="text-gold" />
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-premium py-3'
          : 'bg-white py-6'
      }`}>
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo & Temple Name */}
            <Link to="/" className="flex items-center gap-4 group no-underline">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-saffron to-saffron-dark flex items-center justify-center text-white text-2xl md:text-3xl shadow-premium transform group-hover:rotate-6 transition-transform duration-300">
                <GiTempleDoor />
              </div>
              <div>
                <h1 className="tamil-serif text-maroon font-bold text-sm md:text-xl leading-tight whitespace-nowrap">
                  வேம்பு மாரி அம்மன்
                </h1>
                <p className="text-temple-brown/80 text-[11px] md:text-xs font-medium tracking-wider uppercase">
                  Vembu Mari Amman
                </p>
              </div>
            </Link>

            {/* Desktop Navigation & Actions */}
            <div className="hidden lg:flex items-center justify-end gap-8 xl:gap-12">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[13px] font-bold uppercase tracking-[0.1em] transition-all duration-300 no-underline whitespace-nowrap pb-1 border-b-2 ${
                    location.pathname === link.path
                      ? 'text-maroon border-maroon'
                      : 'text-temple-brown/80 border-transparent hover:text-maroon hover:border-gold/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button 
                onClick={openDonateModal} 
                className="btn-premium btn-primary group shrink-0 whitespace-nowrap"
              >
                <FaHeart className="text-xs group-hover:scale-110 transition-transform" />
                <span>Donate</span>
              </button>
            </div>

            {/* Mobile: Donate button with text */}
            <div className="flex lg:hidden items-center gap-2">
              <button 
                onClick={openDonateModal}
                className="btn-premium btn-primary !py-2 !px-4 !text-[13px] group shrink-0 shadow-md"
              >
                <FaHeart className="text-xs group-hover:scale-110 transition-transform" />
                <span>Donate</span>
              </button>
            </div>
          </div>

          {/* Mobile Navigation - Full width grid so all links are visible */}
          <div className="grid lg:hidden grid-cols-5 pb-2 pt-1 border-t border-gray-100">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[10px] font-bold uppercase tracking-wide no-underline text-center py-2 flex flex-col items-center gap-0.5 transition-all ${
                  location.pathname === link.path
                    ? 'text-maroon'
                    : 'text-temple-brown/50 hover:text-maroon'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="block w-1 h-1 rounded-full bg-maroon" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  )
}
