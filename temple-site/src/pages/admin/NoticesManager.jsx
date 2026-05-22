import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaThumbtack, FaTimes } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { noticesApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function NoticesManager() {
  const { data: notices, refetch } = useSupabaseQuery(() => noticesApi.getAll(), [])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', content: '', is_pinned: false })

  const openNew = () => { setForm({ title: '', content: '', is_pinned: false }); setEditing(null); setShowForm(true) }
  const openEdit = (n) => { setForm({ title: n.title, content: n.content, is_pinned: n.is_pinned }); setEditing(n); setShowForm(true) }
  const close = () => { setShowForm(false); setEditing(null) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editing) { await noticesApi.update(editing.id, form) } 
      else { await noticesApi.create(form) }
      toast.success(editing ? 'Notice updated!' : 'Notice created!')
      close(); refetch()
    } catch { toast.error('Failed to save') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this notice?')) return
    try { await noticesApi.delete(id); toast.success('Deleted!'); refetch() }
    catch { toast.error('Failed to delete') }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Notice Board</h2>
        </div>
        <button onClick={openNew} className="bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-8 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"><FaPlus /> Add Notice</button>
      </div>

      <div className="flex flex-col gap-4">
        {notices?.map((n) => (
          <div key={n.id} className="bg-white rounded-[20px] border border-[#D4A017]/15 shadow-[0_2px_12px_rgba(74,44,42,0.02)] transition-all hover:shadow-[0_8px_24px_rgba(74,44,42,0.06)] relative overflow-hidden" style={{ padding: '24px' }}>
            {n.is_pinned && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#6B0F1A]" />}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  {n.is_pinned && <span className="bg-[#6B0F1A]/10 text-[#6B0F1A] px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1"><FaThumbtack /> Pinned</span>}
                  <span className="text-[#4A2C2A]/50 text-xs font-semibold tracking-wide">{new Date(n.created_at).toLocaleDateString('en-IN')}</span>
                </div>
                <h3 className="tamil font-bold text-[#6B0F1A] text-lg leading-tight mb-2">{n.title}</h3>
                <p className="tamil text-[#4A2C2A]/80 text-sm leading-relaxed">{n.content}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(n)} className="w-10 h-10 rounded-full bg-[#D4A017]/10 text-[#B38510] flex items-center justify-center hover:bg-[#D4A017]/20 hover:text-[#6B0F1A] transition-colors"><FaEdit /></button>
                <button onClick={() => handleDelete(n.id)} className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition-colors"><FaTrash /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={close}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-white rounded-[20px] w-full max-w-lg shadow-[0_8px_32px_rgba(107,15,26,0.08)] overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="bg-[#FAF7F2] px-8 py-6 border-b border-[#D4A017]/20 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#6B0F1A]">{editing ? 'Edit Notice' : 'New Notice'}</h3>
                <button onClick={close} className="text-[#4A2C2A]/50 hover:text-[#6B0F1A] transition-colors"><FaTimes size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6" style={{ padding: '24px' }}>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Title (Tamil)</label>
                  <input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="temple-input tamil w-full mt-2" required />
                </div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Content (Tamil)</label>
                  <textarea rows="4" value={form.content} onChange={(e) => setForm({...form, content: e.target.value})} className="temple-input tamil resize-none w-full mt-2" required />
                </div>
                <label className="flex items-center gap-3 text-[#4A2C2A] font-bold cursor-pointer">
                  <input type="checkbox" checked={form.is_pinned} onChange={(e) => setForm({...form, is_pinned: e.target.checked})} className="accent-[#D4A017] w-5 h-5 rounded-md" /> Pin this notice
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
