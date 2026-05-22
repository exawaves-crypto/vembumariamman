import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaTimes, FaStar } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { donorsApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function DonorsManager() {
  const { data: donors, refetch } = useSupabaseQuery(() => donorsApi.getAll(), [])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', amount: '', date: '', blessing_message: '', is_featured: false })

  const openNew = () => { setForm({ name: '', amount: '', date: new Date().toISOString().split('T')[0], blessing_message: '', is_featured: false }); setEditing(null); setShowForm(true) }
  const openEdit = (d) => { setForm({ name: d.name, amount: d.amount, date: d.date, blessing_message: d.blessing_message || '', is_featured: d.is_featured }); setEditing(d); setShowForm(true) }
  const close = () => { setShowForm(false); setEditing(null) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      const data = { ...form, amount: parseFloat(form.amount) }
      if (editing) { await donorsApi.update(editing.id, data) }
      else { await donorsApi.create(data) }
      toast.success(editing ? 'Donor updated!' : 'Donor added!')
      close(); refetch()
    } catch { toast.error('Failed to save') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this donor?')) return
    try { await donorsApi.delete(id); toast.success('Deleted!'); refetch() }
    catch { toast.error('Failed to delete') }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Donors Management</h2>
        </div>
        <button onClick={openNew} className="bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-8 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"><FaPlus /> Add Donor</button>
      </div>

      <div className="bg-white rounded-[20px] border border-[#D4A017]/15 shadow-[0_2px_12px_rgba(74,44,42,0.02)] overflow-hidden">
        <div className="overflow-x-auto" style={{ padding: '8px 24px 24px 24px' }}>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#D4A017]/20">
                <th className="px-4 py-4 sm:px-6 sm:py-5 text-[#6B0F1A] font-bold tracking-wide">Name</th>
                <th className="px-4 py-4 sm:px-6 sm:py-5 text-[#6B0F1A] font-bold tracking-wide">Amount</th>
                <th className="px-4 py-4 sm:px-6 sm:py-5 text-[#6B0F1A] font-bold tracking-wide">Date</th>
                <th className="px-4 py-4 sm:px-6 sm:py-5 text-[#6B0F1A] font-bold tracking-wide">Featured</th>
                <th className="px-4 py-4 sm:px-6 sm:py-5 text-[#6B0F1A] font-bold tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors?.map((d) => (
                <tr key={d.id} className="border-b border-[#D4A017]/10 hover:bg-[#FFFDF9] transition-colors">
                   <td className="px-4 py-4 sm:px-6 sm:py-5 tamil font-bold text-[#4A2C2A] text-base">{d.name}</td>
                  <td className="px-4 py-4 sm:px-6 sm:py-5 font-bold text-[#6B0F1A] text-base whitespace-nowrap">₹ {d.amount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-4 sm:px-6 sm:py-5 text-[#4A2C2A]/60 text-sm font-semibold">{new Date(d.date).toLocaleDateString('en-IN')}</td>
                  <td className="px-4 py-4 sm:px-6 sm:py-5">{d.is_featured ? <div className="bg-[#D4A017]/10 text-[#B38510] w-8 h-8 rounded-full flex items-center justify-center"><FaStar /></div> : <span className="text-[#4A2C2A]/20">—</span>}</td>
                  <td className="px-4 py-4 sm:px-6 sm:py-5">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(d)} className="w-10 h-10 rounded-full bg-[#D4A017]/10 text-[#B38510] flex items-center justify-center hover:bg-[#D4A017]/20 hover:text-[#6B0F1A] transition-colors"><FaEdit /></button>
                      <button onClick={() => handleDelete(d.id)} className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition-colors"><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {(!donors || donors.length === 0) && (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-[#4A2C2A]/50 font-medium">No donors found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={close}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-white rounded-[20px] w-full max-w-lg shadow-[0_8px_32px_rgba(107,15,26,0.08)] overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="bg-[#FAF7F2] px-8 py-6 border-b border-[#D4A017]/20 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#6B0F1A]">{editing ? 'Edit Donor' : 'Add Donor'}</h3>
                <button onClick={close} className="text-[#4A2C2A]/50 hover:text-[#6B0F1A] transition-colors"><FaTimes size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6" style={{ padding: '24px' }}>
                <div><label className="temple-label text-[#4A2C2A] font-bold">Name (Tamil)</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="temple-input tamil w-full mt-2" required /></div>
                <div><label className="temple-label text-[#4A2C2A] font-bold">Amount (₹)</label><input type="number" value={form.amount} onChange={(e) => setForm({...form, amount: e.target.value})} className="temple-input w-full mt-2" required /></div>
                <div><label className="temple-label text-[#4A2C2A] font-bold">Date</label><input type="date" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} className="temple-input w-full mt-2" /></div>
                <div><label className="temple-label text-[#4A2C2A] font-bold">Blessing Message</label><textarea rows="2" value={form.blessing_message} onChange={(e) => setForm({...form, blessing_message: e.target.value})} className="temple-input tamil resize-none w-full mt-2" /></div>
                <label className="flex items-center gap-3 text-[#4A2C2A] font-bold cursor-pointer"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({...form, is_featured: e.target.checked})} className="accent-[#D4A017] w-5 h-5 rounded-md" /> Featured donor</label>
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
