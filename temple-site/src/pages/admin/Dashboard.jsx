import { motion } from 'framer-motion'
import { FaBullhorn, FaUsers, FaImages, FaEnvelopeOpenText, FaCalendarAlt, FaPen, FaUserPlus, FaCamera, FaClock } from 'react-icons/fa'
import { GiTempleDoor } from 'react-icons/gi'
import { Link } from 'react-router-dom'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { noticesApi, donorsApi, galleryApi, contactApi } from '../../services/api'

export default function Dashboard() {
  const { data: notices } = useSupabaseQuery(() => noticesApi.getAll(), [])
  const { data: donors } = useSupabaseQuery(() => donorsApi.getAll(), [])
  const { data: gallery } = useSupabaseQuery(() => galleryApi.getAll(), [])
  const { data: messages } = useSupabaseQuery(() => contactApi.getAll(), [])

  const stats = [
    { label: 'Notices', value: notices?.length || 0, icon: FaBullhorn, color: 'bg-gradient-to-br from-[#E27D26] to-[#C96010]', link: '/admin/notices' },
    { label: 'Donors', value: donors?.length || 0, icon: FaUsers, color: 'bg-gradient-to-br from-[#D4A017] to-[#B38510]', link: '/admin/donors' },
    { label: 'Gallery Images', value: gallery?.length || 0, icon: FaImages, color: 'bg-gradient-to-br from-[#6B0F1A] to-[#4A2C2A]', link: '/admin/gallery' },
    { label: 'Messages', value: messages?.length || 0, icon: FaEnvelopeOpenText, color: 'bg-gradient-to-br from-[#4A2C2A] to-[#2D1A19]', link: '/admin/messages' },
  ]

  const unreadMessages = messages?.filter(m => !m.is_read).length || 0

  return (
    <div className="space-y-2">
      <div className="mb-10 lg:mb-12">
        <div className="bg-gradient-to-r from-[#FFFDF9] to-white border border-[#D4A017]/15 rounded-[20px] flex items-center shadow-[0_4px_24px_rgba(74,44,42,0.02)] relative overflow-hidden" style={{ padding: '24px', gap: '24px' }}>
          <div className="w-16 h-16 rounded-[20px] bg-gradient-to-br from-[#6B0F1A] to-[#4A2C2A] text-[#D4A017] flex items-center justify-center text-3xl shadow-[0_4px_16px_rgba(107,15,26,0.25)] border border-[#D4A017]/20 shrink-0 relative z-10">
            <GiTempleDoor />
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#6B0F1A] leading-tight mb-2">Welcome Back!</h2>
            <div className="h-[2px] w-12 bg-gradient-to-r from-[#D4A017] to-transparent mb-2" />
            <p className="text-[#4A2C2A]/60 text-sm sm:text-base font-semibold tracking-wide">Temple Management Dashboard</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-12" style={{ gap: '24px' }}>
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Link to={stat.link} className="bg-white border border-[#D4A017]/15 rounded-[20px] block no-underline group hover:shadow-[0_12px_32px_rgba(107,15,26,0.06)] hover:-translate-y-1 hover:border-[#D4A017]/30 transition-all duration-400 text-center relative overflow-hidden" style={{ padding: '24px' }}>
              <div className="flex flex-col items-center relative z-10" style={{ gap: '16px' }}>
                <div className={`w-16 h-16 rounded-[20px] ${stat.color} flex items-center justify-center text-white text-3xl shadow-[0_4px_16px_rgba(0,0,0,0.15)] transform group-hover:scale-110 transition-transform duration-400 border border-white/10`}>
                  <stat.icon />
                </div>
                <div>
                  <p className="text-4xl lg:text-5xl font-extrabold text-[#4A2C2A] leading-tight tracking-tight mb-2">{stat.value}</p>
                  <p className="text-[#6B0F1A]/70 text-[11px] font-bold uppercase tracking-[0.2em]">{stat.label}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions & Recent Messages */}
      <div className="grid lg:grid-cols-3" style={{ gap: '24px' }}>
        <div className="lg:col-span-2 bg-[#FFFDF9] border border-[#D4A017]/15 rounded-[20px] shadow-[0_4px_24px_rgba(74,44,42,0.02)]" style={{ padding: '24px' }}>
          <div className="flex items-center gap-3 mb-10">
            <div className="h-6 w-1 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
            <h3 className="font-bold text-[#6B0F1A] text-xl tracking-wide">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3" style={{ gap: '24px' }}>
            {[
              { label: 'Add Notice', link: '/admin/notices', icon: <FaPen />, color: 'text-[#E27D26] bg-[#E27D26]/5 border-[#E27D26]/15' },
              { label: 'Add Donor', link: '/admin/donors', icon: <FaUserPlus />, color: 'text-[#B38510] bg-[#D4A017]/10 border-[#D4A017]/25' },
              { label: 'Upload Image', link: '/admin/gallery', icon: <FaCamera />, color: 'text-[#6B0F1A] bg-[#6B0F1A]/5 border-[#6B0F1A]/15' },
              { label: 'Edit Carousel', link: '/admin/carousel', icon: <FaImages />, color: 'text-[#4A2C2A] bg-[#4A2C2A]/5 border-[#4A2C2A]/15' },
              { label: 'Edit Timings', link: '/admin/timings', icon: <FaClock />, color: 'text-[#E27D26] bg-[#E27D26]/5 border-[#E27D26]/15' },
              { label: 'Festivals', link: '/admin/festivals', icon: <FaCalendarAlt />, color: 'text-[#6B0F1A] bg-[#6B0F1A]/5 border-[#6B0F1A]/15' },
            ].map((action) => (
              <Link key={action.label} to={action.link} className={`bg-white border ${action.color.split(' ')[2]} rounded-[20px] text-center transition-all duration-400 no-underline flex flex-col items-center justify-center hover:shadow-[0_8px_20px_rgba(74,44,42,0.06)] hover:-translate-y-1 group`} style={{ padding: '24px', gap: '16px' }}>
                <div className={`w-14 h-14 rounded-[16px] ${action.color.split(' ').slice(0,2).join(' ')} flex items-center justify-center text-2xl transition-transform duration-400 group-hover:scale-110 group-hover:shadow-sm`}>
                  {action.icon}
                </div>
                <span className="text-[#4A2C2A] text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] leading-tight px-1">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Unread Messages */}
        <div className="bg-white border border-[#D4A017]/15 rounded-[20px] shadow-[0_4px_24px_rgba(74,44,42,0.02)] hidden lg:block" style={{ padding: '24px' }}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="h-6 w-1 bg-gradient-to-b from-[#D4A017] to-[#E27D26] rounded-full" />
              <h3 className="font-bold text-[#6B0F1A] text-xl tracking-wide">Recent Messages</h3>
            </div>
            {unreadMessages > 0 && <span className="bg-[#E27D26] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm">{unreadMessages} NEW</span>}
          </div>
          <div className="flex flex-col gap-0 rounded-[16px] overflow-hidden border border-[#D4A017]/10">
            {messages?.slice(0, 4).map((msg, idx) => (
              <div key={msg.id} className={`transition-all ${idx !== 0 ? 'border-t border-[#D4A017]/10' : ''} ${!msg.is_read ? 'bg-[#FFFDF9]' : 'bg-white'}`} style={{ padding: '20px 24px' }}>
                <div className="flex justify-between items-start mb-2">
                  <span className={`font-bold ${!msg.is_read ? 'text-[#6B0F1A]' : 'text-[#4A2C2A]/80'}`}>{msg.name}</span>
                  <span className="text-[#4A2C2A]/40 text-[10px] font-semibold tracking-wider">{new Date(msg.created_at).toLocaleDateString('en-IN')}</span>
                </div>
                <p className="text-[#4A2C2A]/60 text-sm line-clamp-2 leading-relaxed">"{msg.message}"</p>
              </div>
            ))}
            {(!messages || messages.length === 0) && (
              <div className="text-center py-12 px-6 bg-[#FFFDF9]">
                <FaEnvelopeOpenText className="text-4xl mx-auto mb-4 text-[#D4A017]/30" />
                <p className="text-sm font-semibold text-[#4A2C2A]/50">No recent messages.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
