import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp, FaCheckCircle } from 'react-icons/fa'
import { GiLotus } from 'react-icons/gi'
import { SectionTitle, PageHero } from '../components/UIComponents'
import { contactApi } from '../services/api'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.message) {
      toast.error('Please fill all fields')
      return
    }
    setSubmitting(true)
    try {
      const { error } = await contactApi.create(form)
      if (error) throw error
      setSubmitted(true)
      setForm({ name: '', phone: '', message: '' })
      toast.success('Message sent successfully!')
    } catch (err) {
      toast.error('Failed to send message')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #FFF9F0 0%, #FFFCF8 30%, #FFF5E6 100%)' }}>
      <PageHero title="தொடர்பு கொள்ள" english="Contact Us" />

      {/* Subtle radial glow */}
      <section className="relative pt-16 md:pt-24 pb-24 md:pb-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
          <SectionTitle 
            tamil="தொடர்பு விவரங்கள்" 
            english="Get in Touch" 
            subtitle="உங்களைத் தொடர்பு கொள்ள நாங்கள் தயாராக உள்ளோம்" 
          />

          {/* Ornamental divider */}
          <div className="flex items-center justify-center gap-3 mb-16 md:mb-24">
            <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#D4AF37]/30" />
            <GiLotus className="text-[#D4AF37]/30 text-xl" />
            <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#D4AF37]/30" />
          </div>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            
            {/* Contact Info Side */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              className="space-y-10"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-b from-[#D4AF37]/5 to-[#D4AF37]/10 rounded-[2.5rem] blur-2xl pointer-events-none" />
                <div 
                  className="relative bg-[#FFFDF9] rounded-[2rem] overflow-hidden"
                  style={{
                    padding: 'clamp(40px, 5vw, 80px)',
                    border: '3.5px solid rgba(212,175,55,0.2)',
                    boxShadow: '0 30px 80px -20px rgba(62,39,35,0.1), 0 8px 30px -10px rgba(212,175,55,0.06)'
                  }}
                >
                  <h3 className="tamil font-bold text-2xl md:text-3xl text-[#5A1A1A] mb-8 flex items-center gap-4">
                    <span className="w-1.5 h-10 bg-gradient-to-b from-[#D4AF37] to-[#B8860B] rounded-full shadow-sm" />
                    கோவில் தொடர்பு விவரங்கள்
                  </h3>
                  
                  <div className="space-y-6 mb-10">
                    {[
                      { icon: FaMapMarkerAlt, label: 'Address', value: '11th St, Toovipuram, Thoothukudi, Tamil Nadu 628001' },
                      { icon: FaPhone, label: 'Phone', value: '+91 98765 43210' },
                      { icon: FaEnvelope, label: 'Email', value: 'info@vembumariamman.org' },
                    ].map((item) => (
                      <div key={item.label} className="group flex items-center gap-5 p-4 rounded-2xl hover:bg-[#D4AF37]/5 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFE0B2] to-[#D4AF37]/25 flex items-center justify-center text-[#8B4513] shrink-0 border-2 border-[#D4AF37]/20 shadow-[0_4px_12px_rgba(212,175,55,0.1)] group-hover:scale-110 transition-transform duration-300">
                          <item.icon className="text-lg" />
                        </div>
                        <div>
                          <p className="text-[10px] text-[#D4AF37] font-black uppercase tracking-[0.2em] mb-1">{item.label}</p>
                          <p className="text-[#3E2723] font-semibold text-base leading-relaxed break-all sm:break-normal">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a 
                    href="https://wa.me/919876543210" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-6 rounded-2xl font-black text-base transition-all duration-300 shadow-[0_12px_30px_-8px_rgba(37,211,102,0.4)] hover:shadow-[0_20px_40px_-8px_rgba(37,211,102,0.5)] hover:-translate-y-1"
                  >
                    <FaWhatsapp className="text-xl" /> Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Map Container */}
              <div className="relative group mt-8">
                <div className="absolute -inset-3 bg-[#D4AF37]/8 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div 
                  className="relative rounded-[1.5rem] overflow-hidden bg-white p-3 shadow-lg"
                  style={{ border: '2.5px solid rgba(212,175,55,0.18)' }}
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.8!2d78.12!3d8.81!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sThoothukudi!5e0!3m2!1sen!2sin!4v1"
                    width="100%" height="280" style={{ border: 0, borderRadius: '1rem' }} allowFullScreen="" loading="lazy" title="Temple Location"
                  />
                </div>
              </div>
            </motion.div>

            {/* Contact Form Side */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-b from-[#D4AF37]/5 to-[#D4AF37]/10 rounded-[2.5rem] blur-2xl pointer-events-none" />
                <div 
                  className="relative bg-[#FFFDF9] rounded-[2rem] overflow-hidden"
                  style={{
                    padding: 'clamp(40px, 5vw, 80px)',
                    border: '3.5px solid rgba(212,175,55,0.2)',
                    boxShadow: '0 30px 80px -20px rgba(62,39,35,0.1), 0 8px 30px -10px rgba(212,175,55,0.06)'
                  }}
                >
                  <div className="mb-10 text-center">
                    <h3 className="tamil font-bold text-2xl md:text-3xl text-[#5A1A1A] mb-3">செய்தி அனுப்புங்கள்</h3>
                    <p className="text-[11px] text-[#D4AF37] font-black uppercase tracking-[0.3em]">Send us a message</p>
                    <div className="flex justify-center gap-2 mt-5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/30" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/15" />
                    </div>
                  </div>

                  {submitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-16"
                    >
                      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-green-100 shadow-sm">
                        <FaCheckCircle className="text-[#28a745] text-5xl" />
                      </div>
                      <h4 className="tamil text-2xl md:text-3xl font-bold text-[#5A1A1A] mb-4">செய்தி அனுப்பப்பட்டது!</h4>
                      <p className="text-[#3E2723]/60 text-base mb-10 leading-relaxed max-w-sm mx-auto">உங்கள் செய்தி வெற்றிகரமாக அனுப்பப்பட்டது. நாங்கள் விரைவில் தொடர்பு கொள்வோம்.</p>
                      <button 
                        onClick={() => setSubmitted(false)} 
                        className="px-10 py-5 rounded-2xl border-2 border-[#D4AF37]/30 text-[#D4AF37] font-black text-lg hover:bg-[#D4AF37]/8 transition-all duration-300"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="space-y-3">
                        <label className="text-[12px] font-black text-[#D4AF37] uppercase tracking-[0.2em] ml-2">Name / பெயர்</label>
                        <input 
                          type="text" 
                          value={form.name} 
                          onChange={(e) => setForm({ ...form, name: e.target.value })} 
                          className="w-full bg-white border-2 border-[#D4AF37]/15 rounded-xl py-3.5 px-5 text-[#3E2723] text-base focus:outline-none focus:border-[#D4AF37]/50 transition-all placeholder:text-[#3E2723]/20 shadow-sm" 
                          placeholder="Your full name" 
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[12px] font-black text-[#D4AF37] uppercase tracking-[0.2em] ml-2">Phone / தொலைபேசி</label>
                        <input 
                          type="tel" 
                          value={form.phone} 
                          onChange={(e) => setForm({ ...form, phone: e.target.value })} 
                          className="w-full bg-white border-2 border-[#D4AF37]/15 rounded-xl py-3.5 px-5 text-[#3E2723] text-base focus:outline-none focus:border-[#D4AF37]/50 transition-all placeholder:text-[#3E2723]/20 shadow-sm" 
                          placeholder="+91 ..." 
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[12px] font-black text-[#D4AF37] uppercase tracking-[0.2em] ml-2">Message / செய்தி</label>
                        <textarea 
                          rows="5" 
                          value={form.message} 
                          onChange={(e) => setForm({ ...form, message: e.target.value })} 
                          className="w-full bg-white border-2 border-[#D4AF37]/15 rounded-xl py-3.5 px-5 text-[#3E2723] text-base focus:outline-none focus:border-[#D4AF37]/50 transition-all placeholder:text-[#3E2723]/20 shadow-sm resize-none tamil" 
                          placeholder="Write your message here..." 
                        />
                      </div>
                      <button 
                        type="submit" 
                        disabled={submitting} 
                        className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-3 mt-3 transition-all duration-300 shadow-[0_12px_30px_-10px_rgba(212,175,55,0.4)] hover:shadow-[0_16px_40px_-10px_rgba(212,175,55,0.5)] hover:-translate-y-1 cursor-pointer disabled:opacity-70"
                      >
                        {submitting ? '⏳ Sending...' : <>📨 Send Message</>}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom lotus ornament */}
          <div className="flex items-center justify-center gap-3 mt-24 md:mt-32">
            <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#D4AF37]/20" />
            <GiLotus className="text-[#D4AF37]/20 text-lg" />
            <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#D4AF37]/20" />
          </div>
        </div>
      </section>
    </div>

  )
}
