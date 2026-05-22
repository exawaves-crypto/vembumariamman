import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { festivalsApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function FestivalsManager() {
  const { data: festivals, refetch } = useSupabaseQuery(() => festivalsApi.getAll(), [])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', target_date: '', banner_url: '', is_enabled: true })

  const openNew = () => { setForm({ name: '', target_date: '', banner_url: '', is_enabled: true }); setEditing(null); setShowForm(true) }
  const openEdit = (f) => { 
    // Format date for datetime-local input
    const dateStr = f.target_date ? new Date(f.target_date).toISOString().slice(0, 16) : ''
    setForm({ name: f.name, target_date: dateStr, banner_url: f.banner_url || '', is_enabled: f.is_enabled }); 
    setEditing(f); setShowForm(true) 
  }
  const close = () => { setShowForm(false); setEditing(null) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      const data = { ...form, target_date: new Date(form.target_date).toISOString() }
      if (editing) { await festivalsApi.update(editing.id, data) }
      else { await festivalsApi.create(data) }
      toast.success('Saved!'); close(); refetch()
    } catch { toast.error('Failed') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return
    try { await festivalsApi.delete(id); toast.success('Deleted!'); refetch() } catch { toast.error('Failed') }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Festivals Countdown</h2>
        </div>
        <button onClick={openNew} className="bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-8 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"><FaPlus /> Add Festival</button>
      </div>

      <div className="space-y-4">
        {festivals?.map((f) => {
          const date = new Date(f.target_date)
          const isPast = date < new Date()
          return (
            <div key={f.id} className={`temple-card p-4 ${!f.is_enabled ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${f.is_enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      {f.is_enabled ? 'Enabled' : 'Disabled'}
                    </span>
                    {isPast && <span className="text-xs text-red-500">Past Date</span>}
                  </div>
                  <h3 className="tamil font-bold text-maroon text-lg">{f.name}</h3>
                  <p className="text-warm-gray text-sm mt-1">{date.toLocaleString('ta-IN')}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => openEdit(f)} className="w-10 h-10 rounded-full bg-[#D4A017]/10 text-[#B38510] flex items-center justify-center hover:bg-[#D4A017]/20 hover:text-[#6B0F1A] transition-colors shadow-sm" title="Edit"><FaEdit /></button>
                  <button onClick={() => handleDelete(f.id)} className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 hover:text-red-700 transition-colors shadow-sm" title="Delete"><FaTrash /></button>
                </div>
              </div>
            </div>
          )
        })}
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
                <h3 className="text-xl font-bold text-[#6B0F1A]">{editing ? 'Edit Festival' : 'Add Festival'}</h3>
                <button onClick={close} className="text-[#4A2C2A]/50 hover:text-[#6B0F1A] transition-colors"><FaTimes size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6" style={{ padding: '24px' }}>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Festival Name (Tamil)</label>
                  <input 
                    value={form.name} 
                    onChange={(e) => setForm({...form, name: e.target.value})} 
                    className="temple-input tamil w-full mt-2" 
                    required 
                  />
                </div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Target Date & Time</label>
                  <input 
                    type="datetime-local" 
                    value={form.target_date} 
                    onChange={(e) => setForm({...form, target_date: e.target.value})} 
                    className="temple-input w-full mt-2" 
                    required 
                  />
                </div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Banner Image URL (Optional)</label>
                  <input 
                    value={form.banner_url} 
                    onChange={(e) => setForm({...form, banner_url: e.target.value})} 
                    className="temple-input w-full mt-2" 
                    placeholder="https://..." 
                  />
                </div>
                <label className="flex items-center gap-3 text-[#4A2C2A] font-bold cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={form.is_enabled} 
                    onChange={(e) => setForm({...form, is_enabled: e.target.checked})} 
                    className="accent-[#D4A017] w-5 h-5 rounded-md" 
                  /> 
                  Enable Countdown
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
