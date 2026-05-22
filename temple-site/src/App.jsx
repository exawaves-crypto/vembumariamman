import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { FaSpinner } from 'react-icons/fa'
// Layouts
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import { FloatingWhatsApp } from './components/UIComponents'

// Public Pages
import Home from './pages/Home'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Donors from './pages/Donors'
import Contact from './pages/Contact'

// Admin Pages
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import NoticesManager from './pages/admin/NoticesManager'
import DonorsManager from './pages/admin/DonorsManager'
import GalleryManager from './pages/admin/GalleryManager'
import CarouselManager from './pages/admin/CarouselManager'
import FestivalsManager from './pages/admin/FestivalsManager'
import TimingsManager from './pages/admin/TimingsManager'
import DonationManager from './pages/admin/DonationManager'
import MessagesManager from './pages/admin/MessagesManager'

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-sacred"><FaSpinner className="animate-spin text-4xl text-saffron" /></div>
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="donors" element={<Donors />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Admin Auth */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="notices" element={<NoticesManager />} />
            <Route path="donors" element={<DonorsManager />} />
            <Route path="gallery" element={<GalleryManager />} />
            <Route path="carousel" element={<CarouselManager />} />
            <Route path="festivals" element={<FestivalsManager />} />
            <Route path="timings" element={<TimingsManager />} />
            <Route path="donations" element={<DonationManager />} />
            <Route path="messages" element={<MessagesManager />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" toastOptions={{ 
        className: 'font-body text-sm',
        style: { background: '#FFF8E1', color: '#4E342E', border: '1px solid rgba(212, 175, 55, 0.3)' }
      }} />
    </AuthProvider>
    <FloatingWhatsApp />
    </>
  )
}
