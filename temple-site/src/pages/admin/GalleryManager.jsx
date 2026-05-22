import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { galleryApi, galleryCategoriesApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function GalleryManager() {
  const { data: images, refetch } = useSupabaseQuery(() => galleryApi.getAll(), [])
  const { data: categories } = useSupabaseQuery(() => galleryCategoriesApi.getAll(), [])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', image_url: '', category_id: '' })

  const openNew = () => { setForm({ title: '', image_url: '', category_id: categories?.[0]?.id || '' }); setEditing(null); setShowForm(true) }
  const openEdit = (img) => { setForm({ title: img.title, image_url: img.image_url, category_id: img.category_id }); setEditing(img); setShowForm(true) }
  const close = () => { setShowForm(false); setEditing(null) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editing) { await galleryApi.update(editing.id, form) }
      else { await galleryApi.create(form) }
      toast.success(editing ? 'Updated!' : 'Image added!')
      close(); refetch()
    } catch { toast.error('Failed to save') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this image?')) return
    try { await galleryApi.delete(id); toast.success('Deleted!'); refetch() }
    catch { toast.error('Failed') }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Gallery Management</h2>
        </div>
        <button onClick={openNew} className="bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-8 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"><FaPlus /> Add Image</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images?.map((img) => (
          <div key={img.id} className="bg-white rounded-[20px] border border-[#D4A017]/15 shadow-[0_2px_12px_rgba(74,44,42,0.02)] transition-all hover:shadow-[0_8px_24px_rgba(74,44,42,0.06)] overflow-hidden group">
            <div className="aspect-square relative overflow-hidden m-2 rounded-[16px]">
              <img src={img.image_url} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[#6B0F1A]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                <button onClick={() => openEdit(img)} className="w-10 h-10 rounded-full bg-white/90 text-[#D4A017] flex items-center justify-center hover:bg-white hover:text-[#6B0F1A] hover:scale-110 transition-all shadow-lg"><FaEdit /></button>
                <button onClick={() => handleDelete(img.id)} className="w-10 h-10 rounded-full bg-white/90 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white hover:scale-110 transition-all shadow-lg"><FaTrash /></button>
              </div>
            </div>
            <div className="px-6 py-5">
              <p className="tamil text-[#6B0F1A] font-bold text-center truncate">{img.title}</p>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={close}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-white rounded-[20px] w-full max-w-lg shadow-[0_8px_32px_rgba(107,15,26,0.08)] overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="bg-[#FAF7F2] px-8 py-6 border-b border-[#D4A017]/20 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#6B0F1A]">{editing ? 'Edit Image' : 'Add Image'}</h3>
                <button onClick={close} className="text-[#4A2C2A]/50 hover:text-[#6B0F1A] transition-colors"><FaTimes size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6" style={{ padding: '24px' }}>
                <div><label className="temple-label text-[#4A2C2A] font-bold">Title</label><input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="temple-input tamil w-full mt-2" /></div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Image URL</label>
                  <input value={form.image_url} onChange={(e) => setForm({...form, image_url: e.target.value})} className="temple-input w-full mt-2" placeholder="https://..." required />
                  {form.image_url && <img src={form.image_url} alt="Preview" className="mt-4 w-full h-32 object-cover rounded-[16px] border border-[#D4A017]/20" />}
                </div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Category</label>
                  <select value={form.category_id} onChange={(e) => setForm({...form, category_id: e.target.value})} className="temple-input w-full mt-2">
                    {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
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
