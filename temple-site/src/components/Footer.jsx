import { Link } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import { GiTempleDoor } from 'react-icons/gi'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Temple' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/donors', label: 'Donors' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/admin/login', label: 'Admin Login' },
]

const timings = [
  { label: 'காலை திருவிழிப்பு', time: '5:30 AM – 6:00 AM' },
  { label: 'காலை பூஜை', time: '6:00 AM – 7:30 AM' },
  { label: 'உச்சிகால பூஜை', time: '12:00 PM – 12:30 PM' },
  { label: 'மாலை பூஜை', time: '5:30 PM – 6:30 PM' },
  { label: 'இரவு பூஜை', time: '8:00 PM – 8:30 PM' },
]

const socials = [
  { icon: FaFacebook, color: 'hover:bg-blue-600', href: '#' },
  { icon: FaInstagram, color: 'hover:bg-pink-600', href: '#' },
  { icon: FaYoutube, color: 'hover:bg-red-600', href: '#' },
  { icon: FaWhatsapp, color: 'hover:bg-green-600', href: 'https://wa.me/919876543210' },
]

const contactDetails = [
  { icon: FaMapMarkerAlt, text: '11th St, Toovipuram, Thoothukudi, Tamil Nadu 628001' },
  { icon: FaPhone, text: '+91 98765 43210' },
  { icon: FaEnvelope, text: 'info@vembumariamman.org' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-maroon-dark text-white/90">
      {/* Top gold gradient border */}
      <div className="h-1 bg-gradient-to-r from-gold via-saffron to-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-14 pb-28 md:pb-36">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Column 1 – Temple Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold text-xl shadow-lg shrink-0">
                <GiTempleDoor />
              </div>
              <h3 className="tamil-serif text-gold-light font-bold text-base leading-snug">
                வேம்பு மாரி அம்மன்
              </h3>
            </div>
            <p className="tamil text-white/50 text-sm leading-relaxed">
              பக்த அறக்கட்டளை நிர்வாகத்தின் கீழ் இயங்கும் புனிதமான அம்மன் ஆலயம். அனைத்து பக்தர்களையும் அன்புடன் வரவேற்கிறோம்.
            </p>
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sm transition-all duration-300 ${s.color}`}
                >
                  <s.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-gold-light font-bold text-xs uppercase tracking-[0.2em] border-b border-white/10 pb-3">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="flex items-center gap-2 text-white/40 hover:text-gold-light text-sm transition-colors duration-300 no-underline group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/30 group-hover:bg-gold transition-colors shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Temple Timings */}
          <div className="flex flex-col gap-6">
            <h4 className="text-gold-light font-bold text-xs uppercase tracking-[0.2em] border-b border-white/10 pb-3">
              Temple Timings
            </h4>
            <ul className="flex flex-col gap-3">
              {timings.map((t, i) => (
                <li key={i} className="flex items-center justify-between gap-4 text-sm border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <span className="tamil text-white/60 leading-snug">{t.label}</span>
                  <span className="text-gold/70 font-medium whitespace-nowrap shrink-0">{t.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Location */}
          <div className="flex flex-col gap-6">
            <h4 className="text-gold-light font-bold text-xs uppercase tracking-[0.2em] border-b border-white/10 pb-3">
              Location
            </h4>
            <ul className="flex flex-col gap-5">
              {contactDetails.map(({ icon: Icon, text }, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/50">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="text-gold text-xs" />
                  </div>
                  <span className="leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/30 text-[11px] font-medium tracking-wider uppercase">
          <p>© {currentYear} வேம்பு மாரி அம்மன் பக்த அறக்கட்டளை</p>
          <p>Managing Trustee: T. Jeyapaul</p>
          <p>Heritage &amp; Traditions Preserved</p>
        </div>
      </div>
    </footer>
  )
}
