import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaCamera, FaImages } from 'react-icons/fa'
import { SectionTitle, PageHero } from '../components/UIComponents'
import { useSupabaseQuery } from '../hooks/useSupabaseQuery'
import { galleryApi, galleryCategoriesApi } from '../services/api'

export default function Gallery() {
  const { data: images } = useSupabaseQuery(() => galleryApi.getAll(), [])
  const { data: categories } = useSupabaseQuery(() => galleryCategoriesApi.getAll(), [])
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeCategory === 'all' ? images : images?.filter((img) => img.category_id === activeCategory)

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #FFF9F0 0%, #FFFCF8 30%, #FFF5E6 100%)' }}>
      <PageHero title="படத்தொகுப்பு" english="Gallery" />

      {/* Subtle radial glow */}
      <section className="relative pt-16 md:pt-24 pb-24 md:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 container-custom">
          <SectionTitle tamil="திருவிழா மற்றும் கலாச்சார நிகழ்வுகள்" english="Moments & Memories" subtitle="கோவில் திருவிழாக்கள் மற்றும் பூஜைகளின் தொகுப்பு" />
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-20 md:mb-28 mt-12 md:mt-20 border-b border-gold/10 pb-2">
            <button 
              onClick={() => setActiveCategory('all')} 
              className={`px-2 py-3 text-sm md:text-base font-bold tracking-wide transition-colors relative ${activeCategory === 'all' ? 'text-maroon' : 'text-temple-brown/50 hover:text-maroon'}`}
            >
              All
              {activeCategory === 'all' && <motion.div layoutId="activeCategory" className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />}
            </button>
            
            {categories?.map((cat) => (
              <button 
                key={cat.id} 
                onClick={() => setActiveCategory(cat.id)} 
                className={`px-2 py-3 text-sm md:text-base font-bold transition-colors tamil relative ${activeCategory === cat.id ? 'text-maroon' : 'text-temple-brown/50 hover:text-maroon'}`}
              >
                {cat.name}
                {activeCategory === cat.id && <motion.div layoutId="activeCategory" className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            <AnimatePresence mode="popLayout">
              {filtered?.map((img, i) => (
                <motion.div key={img.id} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: i * 0.05 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square" onClick={() => setLightbox(img)}>
                  <img src={img.image_url} alt={img.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="tamil text-white text-xs font-medium">{img.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered?.length === 0 && (
            <div className="text-center py-16">
              <FaImages className="text-4xl block mb-3 mx-auto text-warm-gray" />
              <p className="tamil text-warm-gray">இந்த வகையில் படங்கள் இல்லை</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lightbox-overlay" onClick={() => setLightbox(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="relative max-w-4xl max-h-[90vh] mx-4" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setLightbox(null)} className="absolute -top-10 right-0 text-white text-xl hover:text-saffron"><FaTimes /></button>
              <img src={lightbox.image_url} alt={lightbox.title} className="max-w-full max-h-[85vh] rounded-xl object-contain" />
              {lightbox.title && <p className="tamil text-white text-center mt-3 text-sm">{lightbox.title}</p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
