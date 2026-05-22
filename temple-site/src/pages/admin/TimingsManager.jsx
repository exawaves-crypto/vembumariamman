import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { timingsApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function TimingsManager() {
  const { data: timings, refetch } = useSupabaseQuery(() => timingsApi.getAll(), [])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ pooja_name: '', start_time: '', end_time: '', sort_order: 0 })

  const openNew = () => { setForm({ pooja_name: '', start_time: '', end_time: '', sort_order: (timings?.length || 0) + 1 }); setEditing(null); setShowForm(true) }
  const openEdit = (t) => { setForm({ pooja_name: t.pooja_name, start_time: t.start_time, end_time: t.end_time, sort_order: t.sort_order }); setEditing(t); setShowForm(true) }
  const close = () => { setShowForm(false); setEditing(null) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editing) { await timingsApi.update(editing.id, form) }
      else { await timingsApi.create(form) }
      toast.success('Saved!'); close(); refetch()
    } catch { toast.error('Failed') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return
    try { await timingsApi.delete(id); toast.success('Deleted!'); refetch() } catch { toast.error('Failed') }
  }

  // Time conversion utilities
  const to12h = (time24) => {
    if (!time24) return { h: '05', m: '00', p: 'AM' }
    const [h, m] = time24.split(':')
    const hour = parseInt(h)
    const period = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return { h: String(displayHour).padStart(2, '0'), m, p: period }
  }

  const to24h = (h, m, p) => {
    let hour = parseInt(h)
    if (p === 'PM' && hour !== 12) hour += 12
    if (p === 'AM' && hour === 12) hour = 0
    return `${String(hour).padStart(2, '0')}:${m}`
  }

  const formatTime = (time24) => {
    const { h, m, p } = to12h(time24)
    return `${h}:${m} ${p}`
  }

  const TimePickerCustom = ({ label, value, onChange }) => {
    const { h, m, p } = to12h(value)
    
    const setPart = (part, newVal) => {
      const current = to12h(value)
      const updated = { ...current, [part]: newVal }
      onChange(to24h(updated.h, updated.m, updated.p))
    }

    return (
      <div>
        <label className="temple-label text-[#4A2C2A] font-bold">{label}</label>
        <div className="flex gap-2 mt-2">
          <select 
            value={h} 
            onChange={(e) => setPart('h', e.target.value)}
            className="w-full bg-white border-1.5 border-[#E0E0E0] rounded-xl py-2 px-1 text-sm font-medium focus:border-[#FF8F00] outline-none transition-all"
          >
            {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <select 
            value={m} 
            onChange={(e) => setPart('m', e.target.value)}
            className="w-full bg-white border-1.5 border-[#E0E0E0] rounded-xl py-2 px-1 text-sm font-medium focus:border-[#FF8F00] outline-none transition-all"
          >
            {['00', '15', '30', '45'].map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <select 
            value={p} 
            onChange={(e) => setPart('p', e.target.value)}
            className="w-full bg-white border-1.5 border-[#E0E0E0] rounded-xl py-2 px-1 text-sm font-medium focus:border-[#FF8F00] outline-none transition-all"
          >
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Temple Timings</h2>
        </div>
        <button onClick={openNew} className="bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-8 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"><FaPlus /> Add Timing</button>
      </div>

      <div className="temple-card p-4 sm:p-6">
        <div className="space-y-0">
          {timings?.map((t) => (
            <div key={t.id} className="flex flex-col sm:flex-row sm:items-center justify-between py-5 border-b border-gold/15 last:border-0 gap-4 sm:gap-0">
              <div className="flex items-center gap-3">
                <span className="text-warm-gray text-xs w-4 shrink-0">{t.sort_order}</span>
                <span className="tamil font-bold text-[#6B0F1A] text-[1.05rem] sm:text-base leading-tight">{t.pooja_name}</span>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-8">
                <div className="flex items-center gap-2 text-[#4A2C2A] font-semibold text-base sm:text-sm bg-[#D4A017]/5 sm:bg-transparent px-3 py-1.5 sm:px-0 sm:py-0 rounded-lg border border-[#D4A017]/10 sm:border-0">
                  <span className="whitespace-nowrap">{formatTime(t.start_time)}</span>
                  <span className="opacity-40 px-1">—</span>
                  <span className="whitespace-nowrap">{formatTime(t.end_time)}</span>
                </div>
                <div className="flex gap-3 shrink-0 self-end sm:self-auto">
                  <button onClick={() => openEdit(t)} className="w-10 h-10 rounded-full bg-[#D4A017]/10 text-[#B38510] flex items-center justify-center hover:bg-[#D4A017]/20 hover:text-[#6B0F1A] transition-colors shadow-sm" title="Edit"><FaEdit /></button>
                  <button onClick={() => handleDelete(t.id)} className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 hover:text-red-700 transition-colors shadow-sm" title="Delete"><FaTrash /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={close}>
            <motion.div 
              initial={{ scale: 0.9 }} 
              animate={{ scale: 1 }} 
              exit={{ scale: 0.9 }} 
              className="bg-white rounded-[20px] w-full max-w-sm shadow-[0_8px_32px_rgba(107,15,26,0.08)] overflow-hidden" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#FAF7F2] px-8 py-6 border-b border-[#D4A017]/20 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#6B0F1A]">{editing ? 'Edit Timing' : 'Add Timing'}</h3>
                <button onClick={close} className="text-[#4A2C2A]/50 hover:text-[#6B0F1A] transition-colors"><FaTimes size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6" style={{ padding: '24px' }}>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Pooja Name (Tamil)</label>
                  <input 
                    value={form.pooja_name} 
                    onChange={(e) => setForm({...form, pooja_name: e.target.value})} 
                    className="temple-input tamil w-full mt-2" 
                    required 
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <TimePickerCustom 
                    label="Start Time" 
                    value={form.start_time} 
                    onChange={(val) => setForm({...form, start_time: val})} 
                  />
                  <TimePickerCustom 
                    label="End Time" 
                    value={form.end_time} 
                    onChange={(val) => setForm({...form, end_time: val})} 
                  />
                </div>
                <div>
                  <label className="temple-label text-[#4A2C2A] font-bold">Sort Order</label>
                  <input 
                    type="number" 
                    value={form.sort_order} 
                    onChange={(e) => setForm({...form, sort_order: parseInt(e.target.value)})} 
                    className="temple-input w-full mt-2" 
                    required 
                  />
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
