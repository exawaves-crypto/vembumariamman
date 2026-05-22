import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaHome, FaBullhorn, FaUsers, FaImages, FaSlidersH, FaCalendarAlt, FaClock, FaDonate, FaEnvelopeOpenText, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa'
import { GiTempleDoor } from 'react-icons/gi'
import { useAuth } from '../context/AuthContext'
import useAppStore from '../store/appStore'

const adminLinks = [
  { path: '/admin', label: 'Dashboard', icon: FaTachometerAlt, exact: true },
  { path: '/admin/notices', label: 'Notice Board', icon: FaBullhorn },
  { path: '/admin/donors', label: 'Donors', icon: FaUsers },
  { path: '/admin/gallery', label: 'Gallery', icon: FaImages },
  { path: '/admin/carousel', label: 'Hero Carousel', icon: FaSlidersH },
  { path: '/admin/festivals', label: 'Festivals', icon: FaCalendarAlt },
  { path: '/admin/timings', label: 'Temple Timings', icon: FaClock },
  { path: '/admin/donations', label: 'Donation Details', icon: FaDonate },
  { path: '/admin/messages', label: 'Messages', icon: FaEnvelopeOpenText },
]

export default function AdminLayout() {
  const { logout, user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const { adminSidebarOpen, toggleAdminSidebar, closeAdminSidebar } = useAppStore()

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-soft-white flex">
      {/* Sidebar Overlay (mobile) */}
      <AnimatePresence>
        {adminSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={closeAdminSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`w-72 bg-[#F8F3E7] border-r border-[#D4A017]/20 flex flex-col h-full lg:h-screen lg:sticky lg:top-0 shadow-[4px_0_24px_rgba(74,44,42,0.05)] lg:shadow-none fixed lg:static z-50 transform transition-transform duration-300 pt-6 ${
        adminSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="flex items-center gap-4 border-b border-[#D4A017]/20 relative" style={{ padding: '24px', marginBottom: '24px' }}>
          {/* Subtle gold ornamental divider at bottom of header */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4A017]/40 to-transparent" />
          <div className="w-12 h-12 rounded-[16px] bg-gradient-to-br from-[#6B0F1A] to-[#4A2C2A] flex items-center justify-center text-[#D4A017] text-2xl shrink-0 shadow-[0_4px_16px_rgba(107,15,26,0.25)] border border-[#D4A017]/30">
            <GiTempleDoor />
          </div>
          <div>
            <h2 className="text-[#6B0F1A] font-bold text-xl tracking-wide leading-tight">Admin Portal</h2>
            <p className="text-[#4A2C2A]/60 font-semibold text-[10px] uppercase tracking-[0.25em] mt-1">Management</p>
          </div>
          <button onClick={closeAdminSidebar} className="lg:hidden ml-auto text-[#4A2C2A]/60 hover:text-[#6B0F1A] p-2 bg-[#6B0F1A]/5 rounded-xl">
            <FaTimes />
          </button>
        </div>

        <nav className="py-4 flex-1 overflow-y-auto">
          {adminLinks.map((link) => {
            const isActive = link.exact
              ? location.pathname === link.path
              : location.pathname.startsWith(link.path)
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeAdminSidebar}
                className={`flex items-center gap-4 transition-all duration-400 no-underline relative overflow-hidden ${
                  isActive 
                    ? 'bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] shadow-[0_8px_16px_rgba(107,15,26,0.15)] border border-[#D4A017]/20 transform translate-x-2' 
                    : 'text-[#4A2C2A]/80 hover:bg-[#6B0F1A]/5 hover:text-[#6B0F1A] border border-transparent hover:translate-x-1'
                }`}
                style={{
                  margin: '8px 20px',
                  padding: '14px 18px',
                  borderRadius: '16px',
                  fontSize: '15px',
                  fontWeight: '600'
                }}
              >
                {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#D4A017] hidden lg:block" />}
                <link.icon className={`text-xl shrink-0 ${isActive ? 'text-[#D4A017]' : 'text-[#D4A017]/80 group-hover:text-[#6B0F1A]'}`} />
                <span className="tracking-wide">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="relative border-t border-[#D4A017]/20" style={{ padding: '24px' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4A017]/40 to-transparent" />
          <Link to="/" className="flex items-center gap-4 transition-all duration-300 no-underline text-[#4A2C2A]/80 hover:bg-[#6B0F1A]/5 hover:text-[#6B0F1A] border border-transparent hover:translate-x-1" 
             style={{ padding: '14px 18px', borderRadius: '16px', fontSize: '15px', fontWeight: '600', marginBottom: '8px' }} 
             onClick={closeAdminSidebar}>
            <FaHome className="text-xl shrink-0 text-[#D4A017]/80" /> View Website
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-4 transition-all duration-300 no-underline w-full text-[#6B0F1A]/80 hover:bg-red-50 hover:text-red-700 text-left justify-start border border-transparent hover:translate-x-1"
             style={{ padding: '14px 18px', borderRadius: '16px', fontSize: '15px', fontWeight: '600' }}>
            <FaSignOutAlt className="text-xl shrink-0 text-red-400" /> Logout
          </button>
          <p className="text-[#4A2C2A]/40 text-xs mt-4 px-5 font-medium">{user?.email}</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 min-h-screen flex flex-col bg-soft-white">
        {/* Top bar */}
        <header className="bg-white border-b border-[#D4A017]/15 flex items-center gap-4 sticky top-0 z-50 shadow-[0_2px_10px_rgba(74,44,42,0.02)] w-full relative" style={{ padding: '24px 32px' }}>
          <button onClick={toggleAdminSidebar} className="lg:hidden text-[#6B0F1A] text-2xl p-2 hover:bg-[#6B0F1A]/5 rounded-xl transition-colors shrink-0">
            <FaBars />
          </button>
          <div className="h-6 w-1 rounded-full bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] hidden lg:block shrink-0" />
          <h1 className="text-[#4A2C2A] font-bold text-xl tracking-tight truncate">
            {adminLinks.find(l => l.exact ? location.pathname === l.path : location.pathname.startsWith(l.path))?.label || 'Dashboard'}
          </h1>
        </header>

        <main className="flex-1 min-w-0 overflow-x-hidden" style={{ padding: 'clamp(16px, 3vw, 32px)' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
