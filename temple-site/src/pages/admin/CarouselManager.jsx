import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { carouselApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function CarouselManager() {
  const { data: slides, refetch } = useSupabaseQuery(() => carouselApi.getAllAdmin(), [])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ image_url: '', caption_title: '', caption_subtitle: '', is_active: true })

  const openNew = () => { setForm({ image_url: '', caption_title: '', caption_subtitle: '', is_active: true }); setEditing(null); setShowForm(true) }
  const openEdit = (s) => { setForm({ image_url: s.image_url, caption_title: s.caption_title, caption_subtitle: s.caption_subtitle, is_active: s.is_active }); setEditing(s); setShowForm(true) }
  const close = () => { setShowForm(false); setEditing(null) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editing) { await carouselApi.update(editing.id, form) }
      else { await carouselApi.create({ ...form, sort_order: (slides?.length || 0) + 1 }) }
      toast.success('Saved!'); close(); refetch()
    } catch { toast.error('Failed') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return
    try { await carouselApi.delete(id); toast.success('Deleted!'); refetch() } catch { toast.error('Failed') }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Hero Carousel</h2>
        </div>
        <button onClick={openNew} className="bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-8 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"><FaPlus /> Add Slide</button>
      </div>

      <div className="space-y-4">
        {slides?.map((s, i) => (
          <div key={s.id} className="temple-card p-4 flex flex-col md:flex-row gap-4 items-start">
            <img src={s.image_url} alt={s.caption_title} className="w-full md:w-40 h-24 object-cover rounded-lg shrink-0" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-warm-gray">Slide {i + 1}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${s.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {s.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <h3 className="tamil font-bold text-maroon text-sm">{s.caption_title}</h3>
              <p className="tamil text-warm-gray text-xs">{s.caption_subtitle}</p>
            </div>
            <div className="flex gap-2 shrink-0 p-2">
              <button onClick={() => openEdit(s)} className="w-10 h-10 rounded-full bg-[#D4A017]/10 text-[#B38510] flex items-center justify-center hover:bg-[#D4A017]/20 hover:text-[#6B0F1A] transition-colors shadow-sm" title="Edit"><FaEdit /></button>
              <button onClick={() => handleDelete(s.id)} className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 hover:text-red-700 transition-colors shadow-sm" title="Delete"><FaTrash /></button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={close}>
            <motion.div 
              initial={{ scale: 0.9 }} 
              animate={{ scale: 1 }} 
              exit={{ scale: 0.9 }} 
              className="bg-white rounded-[20px] w-full max-w-lg shadow-[0_8px_32px_rgba(107,15,26,0.08)] overflow-hidden" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#FAF7F2] px-8 py-6 border-b border-[#D4A017]/20 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#6B0F1A]">{editing ? 'Edit Slide' : 'Add Slide'}</h3>
                <button onClick={close} className="text-[#4A2C2A]/50 hover:text-[#6B0F1A] transition-colors"><FaTimes size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6" style={{ padding: '24px' }}>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Image URL</label>
                  <input 
                    value={form.image_url} 
                    onChange={(e) => setForm({...form, image_url: e.target.value})} 
                    className="temple-input w-full mt-2" 
                    required 
                  />
                  {form.image_url && (
                    <img 
                      src={form.image_url} 
                      alt="Preview" 
                      className="mt-4 w-full h-32 object-cover rounded-[16px] border border-[#D4A017]/20" 
                    />
                  )}
                </div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Caption Title (Tamil)</label>
                  <input 
                    value={form.caption_title} 
                    onChange={(e) => setForm({...form, caption_title: e.target.value})} 
                    className="temple-input tamil w-full mt-2" 
                  />
                </div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Caption Subtitle (Tamil)</label>
                  <input 
                    value={form.caption_subtitle} 
                    onChange={(e) => setForm({...form, caption_subtitle: e.target.value})} 
                    className="temple-input tamil w-full mt-2" 
                  />
                </div>
                <label className="flex items-center gap-3 text-[#4A2C2A] font-bold cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={form.is_active} 
                    onChange={(e) => setForm({...form, is_active: e.target.checked})} 
                    className="accent-[#D4A017] w-5 h-5 rounded-md" 
                  /> 
                  Active
                </label>
                <div className="pt-4 flex gap-4 w-full">
                  <button type="submit" className="flex-1 bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-6 py-3 rounded-full font-bold shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg hover:-translate-y-0.5 transition-all">Save</button>
                  <button type="button" onClick={close} className="flex-1 bg-[#FAF7F2] border-2 border-[#D4A017]/20 text-[#6B0F1A] px-6 py-3 rounded-full font-bold hover:bg-[#FDFBF7] hover:border-[#D4A017]/40 transition-all">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
