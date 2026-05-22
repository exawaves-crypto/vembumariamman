import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaThumbtack, FaArrowRight, FaHeart, FaCalendarAlt, FaQuoteLeft, FaPrayingHands, FaRupeeSign, FaBell } from 'react-icons/fa'
import { GiLotus, GiIncense } from 'react-icons/gi'
import { SectionTitle } from '../components/UIComponents'
import { useSupabaseQuery, useCountdown } from '../hooks/useSupabaseQuery'
import { carouselApi, noticesApi, festivalsApi, donorsApi, timingsApi } from '../services/api'
import useAppStore from '../store/appStore'
import { formatTimeAMPM, formatCurrency } from '../utils/formatters'


function HeroCarousel() {
  const { data: slides } = useSupabaseQuery(() => carouselApi.getAll(), [])
  const [current, setCurrent] = useState(0)
  const openDonateModal = useAppStore((s) => s.openDonateModal)

  const nextSlide = useCallback(() => {
    if (slides?.length) setCurrent((c) => (c + 1) % slides.length)
  }, [slides])

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide])

  if (!slides?.length) {
    return (
      <div className="h-[70vh] md:h-[85vh] bg-maroon-dark flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-gradient-to-b from-maroon/20 to-transparent" />
        <div className="text-center text-white relative z-10 px-4">
          <h2 className="tamil-serif text-2xl md:text-6xl lg:text-7xl text-gold-light font-bold mb-6 leading-snug">வேம்பு மாரி அம்மன் கோவில்</h2>
          <p className="tamil text-white/50 text-lg md:text-2xl tracking-widest uppercase">பக்த அறக்கட்டளை</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-[70vh] md:h-[85vh] overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.div 
          key={current} 
          initial={{ opacity: 0, scale: 1.1 }} 
          animate={{ opacity: 1, scale: 1 }} 
          exit={{ opacity: 0 }} 
          transition={{ duration: 1.2, ease: "easeOut" }} 
          className="absolute inset-0"
        >
          <img src={slides[current].image_url} alt={slides[current].caption_title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark via-maroon-dark/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center">
        <div className="container-custom w-full text-left">
          <div className="max-w-3xl mt-16 md:mt-24">
            <motion.div 
              key={`c-${current}`} 
              initial={{ opacity: 0, x: -50 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div className="flex items-center gap-4 text-gold mb-6">
                <GiLotus className="text-2xl" />
                <span className="text-xs font-bold uppercase tracking-[0.4em]">Welcome to Peace</span>
              </div>
              <h2 className="tamil-serif text-2xl md:text-6xl lg:text-7xl text-white font-bold mb-6 drop-shadow-2xl leading-snug">{slides[current].caption_title}</h2>
              <p className="tamil text-white/80 text-lg md:text-2xl mb-10 leading-relaxed font-light">{slides[current].caption_subtitle}</p>
              <div className="flex items-center gap-2 md:gap-4 mt-8">
                <button onClick={openDonateModal} className="btn-premium btn-primary !px-3 !py-2 md:!px-8 md:!py-4 !text-[11px] md:!text-base whitespace-nowrap shrink-0">
                  <FaHeart />
                  <span>Donate Now</span>
                </button>
                <Link to="/gallery" className="btn-premium bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-md !px-3 !py-2 md:!px-8 md:!py-4 !text-[11px] md:!text-base whitespace-nowrap shrink-0">
                  <span>View Gallery</span>
                  <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-10 flex justify-center items-center gap-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <button onClick={() => slides?.length && setCurrent((c) => (c - 1 + slides.length) % slides.length)} className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 backdrop-blur-md border border-white/10 transition-all"><FaChevronLeft /></button>
        <div className="flex gap-4">
          {slides.map((_, i) => (<button key={i} onClick={() => setCurrent(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? 'bg-gold w-10' : 'bg-white/30 w-3'}`} />))}
        </div>
        <button onClick={nextSlide} className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 backdrop-blur-md border border-white/10 transition-all"><FaChevronRight /></button>
      </div>
    </div>
  )
}

function NoticeBoard() {
  const { data: notices } = useSupabaseQuery(() => noticesApi.getAll(), [])
  return (
    <section id="notices" className="section-padding bg-soft-white relative overflow-hidden pt-24 md:pt-32">
      <div className="absolute top-0 right-0 w-64 h-64 bg-cream-dark/50 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="container-custom relative z-10">
        <SectionTitle tamil="அறிவிப்பு பலகை" english="Notice Board" subtitle="கோவில் அறிவிப்புகள் மற்றும் முக்கிய செய்திகள்" />
        <div className="flex justify-center w-full mt-12 md:mt-20">
          <div className="max-w-4xl w-full space-y-6">
            {notices?.map((notice, i) => (
            <motion.div 
              key={notice.id} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.1 }} 
              className={`notice-card-premium ${notice.is_pinned ? 'pinned' : ''}`}
            >
              <div className="flex items-start gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${notice.is_pinned ? 'bg-maroon/10 text-maroon' : 'bg-saffron/10 text-saffron'}`}>
                  {notice.is_pinned ? <FaThumbtack /> : <GiIncense />}
                </div>
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-temple-brown/40 text-[11px] font-bold uppercase tracking-wider">{new Date(notice.created_at).toLocaleDateString('ta-IN')}</span>
                    {notice.is_pinned && <span className="bg-maroon/10 text-maroon text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Important</span>}
                  </div>
                  <h3 className="tamil font-bold text-maroon text-xl mb-2">{notice.title}</h3>
                  <p className="tamil text-temple-brown/70 text-base leading-relaxed">{notice.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FestivalCountdown() {
  const { data: festivals } = useSupabaseQuery(() => festivalsApi.getActive(), [])
  const festival = festivals?.[0]
  const timeLeft = useCountdown(festival?.target_date || '2026-12-31')
  if (!festival) return null

  const units = [
    { value: timeLeft.days, label: 'நாட்கள்', sub: 'Days' },
    { value: timeLeft.hours, label: 'மணி', sub: 'Hours' },
    { value: timeLeft.minutes, label: 'நிமிடம்', sub: 'Mins' },
    { value: timeLeft.seconds, label: 'விநாடி', sub: 'Secs' },
  ]

  return (
    <section className="section-padding bg-maroon-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
      
      <div className="container-custom text-center relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-2 rounded-full text-gold-light text-xs font-bold uppercase tracking-[0.3em] mb-8">
            <FaCalendarAlt />
            <span>Upcoming Festival</span>
          </div>
          <h2 className="tamil-serif text-2xl md:text-5xl lg:text-6xl text-gold-light font-bold mb-6 leading-snug">{festival.name}</h2>
          <p className="tamil text-white/40 text-lg mb-12">திருவிழா தொடங்க இன்னும்</p>
          
          {timeLeft.expired ? (
            <div className="bg-gold-gradient p-1 rounded-3xl inline-block shadow-gold animate-glow-pulse">
              <div className="bg-maroon-dark px-12 py-6 rounded-[22px]">
                <p className="tamil text-gold-light text-3xl font-bold flex items-center justify-center gap-4"><GiLotus className="animate-pulse" /> திருவிழா தொடங்கிவிட்டது! <GiLotus className="animate-pulse" /></p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-3 md:gap-8 mt-12 md:mt-20 max-w-xl mx-auto">
              {units.map((item) => (
                <motion.div 
                  key={item.label} 
                  className="bg-white/5 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/10 shadow-2xl"
                  whileHover={{ y: -10, borderColor: 'rgba(197, 160, 40, 0.4)' }}
                >
                  <span className="text-gold-light text-3xl md:text-6xl font-bold block mb-2">{String(item.value).padStart(2, '0')}</span>
                  <div className="space-y-1">
                    <span className="tamil text-white/60 text-[10px] md:text-sm block">{item.label}</span>
                    <span className="text-[8px] md:text-[10px] text-white/20 uppercase font-bold tracking-widest block">{item.sub}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function TempleTimings() {
  const { data: timings } = useSupabaseQuery(() => timingsApi.getAll(), [])
  return (
    <section className="section-padding bg-cream relative">
      <div className="container-custom">
        <SectionTitle tamil="பூஜை நேரங்கள்" english="Temple Timings" subtitle="தினசரி பூஜை மற்றும் தரிசன நேரங்கள்" />
        <div className="flex justify-center w-full mt-12 md:mt-20">
          <div className="max-w-3xl w-full">
            <div className="temple-card p-8 md:p-12 relative w-full">
            <div className="relative z-10 space-y-2">
              {timings?.map((t, i) => (
                <motion.div 
                  key={t.id} 
                  initial={{ opacity: 0, x: -20 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: i * 0.1 }} 
                  className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-6 border-b border-gold/10 last:border-0 group"
                >
                  <div className="flex items-center gap-4 md:gap-6 w-full md:w-1/2">
                    <div className="shrink-0 w-10 h-10 rounded-xl bg-saffron/10 text-saffron flex items-center justify-center group-hover:bg-saffron group-hover:text-white transition-all duration-300">
                      <GiIncense />
                    </div>
                    <span className="tamil font-bold text-temple-brown text-base md:text-lg">{t.pooja_name}</span>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 text-maroon font-bold text-sm md:text-lg pl-14 md:pl-0 w-full md:w-1/2 md:justify-center">
                    <span>{formatTimeAMPM(t.start_time)}</span>
                    <span className="text-gold/40">–</span>
                    <span>{formatTimeAMPM(t.end_time)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

function TopDonors() {
  const { data: donors } = useSupabaseQuery(() => donorsApi.getFeatured(), [])
  const featuredDonors = donors || []

  return (
    <section className="section-padding bg-cream relative overflow-hidden flex flex-col items-center">
      {/* Traditional Background Texture & Glowing Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-saffron/5 via-cream to-cream pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-multiply pointer-events-none"></div>

      <div className="container-custom relative z-10 w-full max-w-6xl flex flex-col items-center">
        {/* Decorative Header */}
        <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <div className="flex items-center gap-4 text-gold mb-4 justify-center">
             <FaBell className="text-xl animate-pulse" />
             <GiLotus className="text-3xl" />
             <FaBell className="text-xl animate-pulse" />
          </div>
          <h2 className="tamil-serif text-[1.3rem] md:text-5xl text-maroon font-bold mb-3 drop-shadow-sm tracking-wide text-center">சிறந்த நன்கொடையாளர்கள்</h2>
          <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-gold to-transparent mb-4"></div>
          <p className="tamil text-temple-brown/80 text-sm md:text-xl font-medium tracking-wide text-center">கோவிலுக்கு அதிக நன்கொடை வழங்கிய நல் உள்ளங்கள்</p>
        </div>

        {/* Featured Donors Grid */}
        {featuredDonors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full pb-10">
            {featuredDonors.map((donor, index) => (
              <motion.div
                key={donor.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-[#FFFCF8] rounded-3xl border border-[#EFE6D2] shadow-[0_20px_50px_-12px_rgba(62,39,35,0.06)] hover:shadow-[0_30px_60px_-12px_rgba(62,39,35,0.12)] transition-all duration-700 hover:-translate-y-2 flex flex-col px-8 pb-10 pt-10"
              >
                {/* Subtle Top Gold Bar */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent rounded-t-3xl" />

                <div className="flex flex-col items-center text-center h-full">
                  {/* Top Donor Badge */}
                  <div className="mb-6 flex flex-col items-center gap-1.5">
                    <GiLotus className="text-[#D4AF37] text-2xl opacity-80" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D4AF37]/80">
                      Top Donor
                    </span>
                  </div>

                  {/* Donor Name */}
                  <h3 className="tamil-serif font-bold text-[#3E2723] text-[28px] leading-snug mb-2">
                    {donor.name}
                  </h3>

                  {/* Elegant divider */}
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-5 opacity-40"></div>

                  {/* Amount */}
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <FaRupeeSign className="text-[#D4AF37] text-sm" />
                    <span className="font-serif font-medium text-[#6E1111] text-[24px] tracking-wide">
                      {donor.amount.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Blessing Message */}
                  {donor.blessing_message && (
                    <div className="w-full mt-auto pt-6 flex flex-col items-center">
                       <FaQuoteLeft className="text-[#D4AF37]/20 text-lg mb-3" />
                       <p className="tamil text-[#3E2723]/70 text-[15px] font-light italic leading-relaxed line-clamp-3 px-2">
                         "{donor.blessing_message}"
                       </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Explore All CTA */}
        <div className="flex justify-end mt-4 relative z-10 w-full mb-8 px-4 md:px-0">
          <Link
            to="/donors"
            className="inline-flex items-center justify-center gap-3 px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#efd581] to-[#D4AF37] text-amber-950 font-bold text-[15px] tracking-wide shadow-[0_8px_20px_-6px_rgba(212,175,55,0.6)] hover:shadow-[0_12px_24px_-6px_rgba(212,175,55,0.8)] hover:-translate-y-1 transition-all duration-300 group border border-[#D4AF37]/50"
          >
            <span>View All Donors</span>
            <FaArrowRight className="text-[12px] group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  )
}


export default function Home() {
  return (
    <div className="animate-fade-up">
      <HeroCarousel />
      <NoticeBoard />
      <FestivalCountdown />
      <TempleTimings />
      <TopDonors />
    </div>
  )
}
