import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FaSearch, FaSortAmountDown, FaSortAmountUp, FaPrayingHands, FaStar } from 'react-icons/fa'
import { GiLotus } from 'react-icons/gi'
import { SectionTitle, PageHero } from '../components/UIComponents'
import { useSupabaseQuery } from '../hooks/useSupabaseQuery'
import { donorsApi } from '../services/api'

export default function Donors() {
  const { data: donors } = useSupabaseQuery(() => donorsApi.getAll(), [])
  const [search, setSearch] = useState('')
  const [sortAsc, setSortAsc] = useState(false)

  const filtered = useMemo(() => {
    if (!donors) return []
    let list = donors.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.name.includes(search))
    list.sort((a, b) => sortAsc ? a.amount - b.amount : b.amount - a.amount)
    return list
  }, [donors, search, sortAsc])

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #FFF9F0 0%, #FFFCF8 30%, #FFF5E6 100%)' }}>
      <PageHero title="அறக்கட்டளை நன்கொடையாளர்கள்" english="Our Generous Donors" />

      {/* Faint decorative mandala background */}
      <section className="relative pt-16 md:pt-24 pb-24 md:pb-40">
        {/* Subtle radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-[1200px] mx-auto" style={{ padding: '0 clamp(24px, 5vw, 80px)' }}>

          {/* Search + Sort Controls */}
          <div className="flex flex-row gap-3 md:gap-6 mb-14 md:mb-20 items-center">
            <div className="relative flex-1">
              <FaSearch className="absolute text-[#D4AF37]/40 text-sm" style={{ left: '24px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search donor name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/80 backdrop-blur-sm border-2 border-[#D4AF37]/15 rounded-[20px] text-sm text-[#3E2723] placeholder:text-[#3E2723]/30 focus:outline-none focus:border-[#D4AF37]/40 focus:shadow-[0_4px_20px_rgba(212,175,55,0.12)] transition-all duration-300 shadow-[0_2px_10px_rgba(62,39,35,0.04)]"
                style={{ padding: '16px 24px 16px 56px' }}
              />
            </div>
            <button
              onClick={() => setSortAsc(!sortAsc)}
              className="flex items-center justify-center gap-3 rounded-[20px] border-2 border-[#D4AF37]/15 bg-white/80 backdrop-blur-sm text-[#3E2723]/70 font-semibold text-sm hover:bg-[#D4AF37]/5 hover:border-[#D4AF37]/30 hover:shadow-lg transition-all duration-300 whitespace-nowrap shadow-[0_2px_10px_rgba(62,39,35,0.04)]"
              style={{ padding: '14px 28px' }}
            >
              {sortAsc ? <FaSortAmountUp className="text-[#D4AF37]" /> : <FaSortAmountDown className="text-[#D4AF37]" />}
              Sort by Amount
            </button>
          </div>

          {/* Ornamental divider */}
          <div className="flex items-center justify-center gap-3 mb-14 md:mb-20">
            <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#D4AF37]/30" />
            <GiLotus className="text-[#D4AF37]/30 text-xl" />
            <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#D4AF37]/30" />
          </div>

          {/* ========== PREMIUM DONOR TABLE CONTAINER ========== */}
          <div className="relative">
            {/* Outer glow shadow */}
            <div className="absolute -inset-3 bg-gradient-to-b from-[#D4AF37]/5 to-[#D4AF37]/10 rounded-[2rem] blur-xl pointer-events-none" />

            <div
              className="relative bg-[#FFFDF9] rounded-[28px] overflow-hidden"
              style={{
                border: '3px solid rgba(212,175,55,0.18)',
                boxShadow: '0 25px 80px -20px rgba(62,39,35,0.08), 0 8px 30px -10px rgba(212,175,55,0.06), inset 0 1px 0 rgba(255,255,255,0.8)'
              }}
            >
              {/* Top gold accent bar */}
              <div className="h-1.5 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

              {/* Inner padding wrapper */}
              <div style={{ padding: 'clamp(16px, 4vw, 56px)' }}>
                <div style={{ margin: '0 -2px' }}>
                  <table className="w-full" style={{ borderCollapse: 'separate', borderSpacing: '0 6px' }}>
                    <thead>
                      <tr>
                        <th className="text-left py-4 px-2 sm:px-6 md:px-10 text-[#D4AF37] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.15em] sm:tracking-[0.2em] w-12 sm:w-20">#</th>
                        <th className="text-left py-4 px-2 sm:px-6 md:px-10 text-[#D4AF37] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.15em] sm:tracking-[0.2em]">Name</th>
                        <th className="text-left py-4 px-2 sm:px-6 md:px-10 text-[#D4AF37] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.15em] sm:tracking-[0.2em]">Amount</th>
                        <th className="text-left py-4 px-2 sm:px-6 md:px-10 text-[#D4AF37] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.15em] sm:tracking-[0.2em] hidden md:table-cell">Date</th>
                        <th className="text-left py-4 px-2 sm:px-6 md:px-10 text-[#D4AF37] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.15em] sm:tracking-[0.2em] hidden lg:table-cell">Message</th>
                      </tr>
                      {/* Decorative double gold divider */}
                      <tr>
                        <td colSpan="5" className="px-2 sm:px-6 md:px-10 py-0">
                          <div className="h-[1px] bg-gradient-to-r from-[#D4AF37]/30 via-[#D4AF37]/15 to-[#D4AF37]/30" />
                          <div className="h-[1px] mt-[2px] bg-gradient-to-r from-[#D4AF37]/15 via-[#D4AF37]/8 to-[#D4AF37]/15" />
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((donor, i) => (
                        <motion.tr
                          key={donor.id}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.04 }}
                          className="group transition-all duration-300 hover:shadow-[0_4px_24px_-4px_rgba(212,175,55,0.12)]"
                          style={{
                            background: i % 2 === 0 ? 'rgba(255,250,240,0.6)' : 'transparent',
                            borderRadius: '16px',
                          }}
                        >
                          {/* Rank */}
                          <td className="py-4 sm:py-8 px-2 sm:px-6 md:px-10 first:rounded-l-2xl align-middle">
                            <div className={`w-8 h-8 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-black text-xs sm:text-sm shadow-sm
                              ${i === 0 ? 'bg-gradient-to-br from-[#FFDF00] to-[#996515] text-white shadow-[0_4px_12px_rgba(255,223,0,0.3)]' :
                                i === 1 ? 'bg-gradient-to-br from-[#E8E8E8] to-[#979797] text-white shadow-[0_4px_12px_rgba(151,151,151,0.2)]' :
                                i === 2 ? 'bg-gradient-to-br from-[#FFA07A] to-[#8B4513] text-white shadow-[0_4px_12px_rgba(139,69,19,0.2)]' :
                                'bg-[#FFF5E6] text-[#8B4513] border border-[#D4AF37]/15'}`}>
                              {i + 1}
                            </div>
                          </td>

                          {/* Name */}
                          <td className="py-4 sm:py-8 px-2 sm:px-6 md:px-10 align-middle">
                            <div className="flex items-center gap-2 sm:gap-4">
                              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#FFE0B2] to-[#D4AF37]/20 flex items-center justify-center text-[#8B4513] font-bold text-sm sm:text-lg shrink-0 border-2 border-[#D4AF37]/15 shadow-[0_0_12px_rgba(212,175,55,0.1)]">
                                {donor.name.charAt(0)}
                              </div>
                              <div>
                                <span className="tamil font-bold text-[#5A1A1A] text-[13px] sm:text-[15px] leading-relaxed">{donor.name}</span>
                                {donor.is_featured && <FaStar className="inline ml-1 sm:ml-2 text-[#D4AF37] text-[10px] sm:text-xs" title="Featured" />}
                              </div>
                            </div>
                          </td>

                          {/* Amount */}
                          <td className="py-4 sm:py-8 px-2 sm:px-6 md:px-10 align-middle">
                            <span className="inline-flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-[#FFF8E7] to-[#FFF0C8] border border-[#D4AF37]/25 text-[#8B6914] font-bold text-[11px] sm:text-sm px-3 sm:px-5 py-1.5 sm:py-2 rounded-full shadow-[0_2px_8px_rgba(212,175,55,0.1)]">
                              ₹ {donor.amount.toLocaleString('en-IN')}
                            </span>
                          </td>

                          {/* Date */}
                          <td className="py-4 sm:py-8 px-2 sm:px-6 md:px-10 text-[#3E2723]/45 text-sm tracking-wide hidden md:table-cell align-middle">
                            {new Date(donor.date).toLocaleDateString('en-IN')}
                          </td>

                          {/* Message */}
                          <td className="py-4 sm:py-8 px-2 sm:px-6 md:px-10 last:rounded-r-2xl hidden lg:table-cell align-middle">
                            {donor.blessing_message ? (
                              <span className="tamil text-[#3E2723]/55 text-sm italic flex items-start gap-2 leading-relaxed">
                                <FaPrayingHands className="text-[#D4AF37]/40 shrink-0 mt-0.5" />
                                {donor.blessing_message}
                              </span>
                            ) : (
                              <span className="text-[#3E2723]/15 text-sm">—</span>
                            )}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom gold accent bar */}
              <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
            </div>
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-24">
              <FaSearch className="text-4xl block mb-4 mx-auto text-[#3E2723]/20" />
              <p className="text-[#3E2723]/40 text-base">No donors found matching "{search}"</p>
            </div>
          )}

          {/* Bottom lotus ornament */}
          <div className="flex items-center justify-center gap-3 mt-20 md:mt-28">
            <div className="h-[1px] flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-[#D4AF37]/20" />
            <GiLotus className="text-[#D4AF37]/20 text-lg" />
            <div className="h-[1px] flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-[#D4AF37]/20" />
          </div>

        </div>
      </section>
    </div>
  )
}
