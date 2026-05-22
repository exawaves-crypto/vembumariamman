import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaCopy, FaCheckCircle, FaMobileAlt, FaUniversity, FaHeart } from 'react-icons/fa'
import { GiLotus } from 'react-icons/gi'
import { useState, useEffect } from 'react'
import useAppStore from '../store/appStore'
import { donationApi } from '../services/api'
import { useSupabaseQuery } from '../hooks/useSupabaseQuery'
import { QRCodeCanvas } from 'qrcode.react'

export default function DonateModal() {
  const { donateModalOpen, closeDonateModal } = useAppStore()
  const [copied, setCopied] = useState('')
  const { data: details, loading } = useSupabaseQuery(() => donationApi.get(), [donateModalOpen])

  const copyToClipboard = (text, label) => {
    if (!text) return
    navigator.clipboard.writeText(text)
    setCopied(label)
    setTimeout(() => setCopied(''), 2000)
  }

  if (!donateModalOpen) return null

  const upiUri = details?.upi_id 
    ? `upi://pay?pa=${details.upi_id}&pn=${encodeURIComponent(details.account_holder || 'Vembu Mari Amman Kovil Trust')}&cu=INR`
    : ''

  const upiApps = [
    { name: 'Google Pay', pkg: 'com.google.android.apps.nbu.paisa.user', scheme: 'googlepay://', number: details?.gpay_number },
    { name: 'PhonePe', pkg: 'com.phonepe.app', scheme: 'phonepe://', number: details?.phonepe_number },
    { name: 'Paytm', pkg: 'net.one97.paytm', scheme: 'paytmmp://', number: details?.paytm_number }
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-maroon-dark/60 backdrop-blur-sm"
        onClick={closeDonateModal}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-maroon-dark px-8 py-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-50%] left-[-20%] w-[100%] h-[200%] bg-gold rotate-45" />
            </div>
            
            <button
              onClick={closeDonateModal}
              className="absolute top-4 right-4 text-white bg-white/20 hover:bg-white/30 transition-colors p-2.5 rounded-full z-10"
            >
              <FaTimes />
            </button>
            
            <h2 className="tamil-serif text-gold-light text-3xl font-bold tracking-wide">நன்கொடை</h2>
            <p className="text-white/70 text-xs font-medium uppercase tracking-[0.2em] mt-2">Support our Temple</p>
          </div>

          <div className="space-y-6 overflow-y-auto custom-scrollbar" style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-gold/20 border-t-gold rounded-full animate-spin" />
                <p className="text-temple-brown/40 text-sm font-medium">Fetching details...</p>
              </div>
            ) : (
              <>
                {/* UPI Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FaMobileAlt className="text-saffron" />
                    <h3 className="font-bold text-temple-brown text-sm uppercase tracking-wider">UPI Payment</h3>
                  </div>
                  
                  <div className="group relative bg-cream-dark/50 border border-gold/10 rounded-2xl p-6 hover:border-gold/30 transition-all">
                    <div className="flex items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0 flex-1">
                        <span className="text-[10px] text-temple-brown/50 uppercase font-bold tracking-widest">UPI ID</span>
                        <p className="text-maroon font-bold text-base font-mono truncate">{details?.upi_id || 'Not Available'}</p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(details?.upi_id, 'upi')}
                        className="shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white text-saffron shadow-sm hover:shadow-md hover:scale-105 transition-all"
                      >
                        {copied === 'upi' ? <FaCheckCircle className="text-green-500" /> : <FaCopy />}
                      </button>
                    </div>
                  </div>

                  {details?.upi_id && (
                    <div className="bg-white border border-gold/20 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 shadow-inner">
                      <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <QRCodeCanvas 
                          value={upiUri}
                          size={180}
                          level="H"
                          includeMargin={true}
                          className="mx-auto"
                        />
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-bold text-temple-brown/40 uppercase tracking-widest mb-1">Scan to Pay with any App</p>
                        <p className="text-xs text-maroon font-medium italic">Secure & Direct Temple Support</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3">
                    {upiApps.map((app) => (
                      <a 
                        key={app.name} 
                        href={upiUri}
                        className="bg-cream/30 border border-gold/10 rounded-2xl p-4 text-center transition-all hover:bg-gold/10 hover:border-gold/30 no-underline group flex flex-col items-center justify-center gap-1"
                      >
                        <div className="w-10 h-10 rounded-full bg-white mx-auto flex items-center justify-center text-maroon text-base font-bold shadow-sm group-hover:scale-110 transition-transform">
                          {app.name[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-temple-brown/80 uppercase tracking-tight">{app.name}</span>
                          <span className="text-[10px] font-mono text-saffron-dark font-bold">{app.number || '---'}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Bank Details */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 mb-2">
                    <FaUniversity className="text-maroon" />
                    <h3 className="font-bold text-temple-brown text-sm uppercase tracking-wider">Bank Transfer</h3>
                  </div>
                  
                  <div className="bg-soft-white border border-gray-100 rounded-2xl p-2 space-y-1">
                    {[
                      { label: 'Bank', value: details?.bank_name },
                      { label: 'Account Name', value: details?.account_holder },
                      { label: 'Account No', value: details?.account_number },
                      { label: 'IFSC Code', value: details?.ifsc_code },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center p-4 rounded-xl hover:bg-white transition-colors">
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-temple-brown/40 uppercase font-bold tracking-widest">{item.label}</span>
                          <p className="font-bold text-temple-brown text-sm">{item.value || '---'}</p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(item.value, item.label)}
                          className="text-saffron/40 hover:text-saffron transition-colors p-2"
                        >
                          {copied === item.label ? <FaCheckCircle className="text-green-500" /> : <FaCopy />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tamil blessing */}
                <div className="pt-4 text-center">
                  <FaHeart className="text-sacred-red/20 text-2xl mx-auto mb-4" />
                  <p className="tamil font-medium text-temple-brown/60 text-sm italic leading-relaxed px-4">
                    "கொடுப்பவன் கை சுருங்காது, தருமம் செய்வோர் தழைப்பர்"
                  </p>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
