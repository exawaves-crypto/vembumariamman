import { FaEnvelope, FaEnvelopeOpen, FaTrash } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { contactApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function MessagesManager() {
  const { data: messages, refetch } = useSupabaseQuery(() => contactApi.getAll(), [])

  const handleMarkRead = async (id) => {
    try {
      await contactApi.markRead(id)
      refetch()
    } catch {
      toast.error('Failed to update')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return
    try {
      await contactApi.delete(id)
      toast.success('Deleted!')
      refetch()
    } catch {
      toast.error('Failed to delete')
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Contact Messages</h2>
        </div>
      </div>

      <div className="space-y-4">
        {messages?.map((msg) => (
          <div key={msg.id} className={`bg-white rounded-[20px] border border-[#D4A017]/15 shadow-[0_2px_12px_rgba(74,44,42,0.02)] transition-all hover:shadow-[0_8px_24px_rgba(74,44,42,0.06)] overflow-hidden ${!msg.is_read ? 'border-l-4 border-l-[#D4A017]' : ''}`}>
            <div style={{ padding: '24px' }}>
              <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-bold text-[#6B0F1A] text-xl">{msg.name}</span>
                    {!msg.is_read && <span className="bg-[#D4A017] text-[#6B0F1A] text-[10px] uppercase font-bold px-3 py-1 rounded-full">New Message</span>}
                  </div>
                  
                  <div className="flex flex-wrap gap-5 text-sm text-[#4A2C2A]/60 mb-5">
                    <span className="flex items-center gap-2 font-mono"><FaEnvelope className="opacity-40" /> {msg.phone}</span>
                    <span className="flex items-center gap-2 italic">{new Date(msg.created_at).toLocaleString('ta-IN')}</span>
                  </div>
                  
                  <div className="bg-[#FAF7F2] p-6 rounded-[20px] border border-[#D4A017]/10 shadow-inner">
                    <p className="tamil text-[#6B0F1A] leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                  </div>
                </div>
                
                <div className="flex md:flex-col gap-3 shrink-0 w-full md:w-auto mt-4 md:mt-0">
                  {!msg.is_read && (
                    <button onClick={() => handleMarkRead(msg.id)} className="bg-[#FAF7F2] border-2 border-[#D4A017]/20 text-[#6B0F1A] px-6 py-3 rounded-full font-bold hover:bg-[#FDFBF7] hover:border-[#D4A017]/40 transition-all text-sm flex items-center justify-center">
                      <FaEnvelopeOpen className="mr-2" /> Mark Read
                    </button>
                  )}
                  <button onClick={() => handleDelete(msg.id)} className="bg-red-50 text-red-600 hover:bg-red-100 transition-colors rounded-full text-sm font-bold flex items-center justify-center py-3 px-6 border border-red-100">
                    <FaTrash className="mr-2" /> Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {(!messages || messages.length === 0) && (
          <div className="text-center py-12 text-warm-gray">
            <FaEnvelope className="text-4xl mx-auto mb-3 opacity-20" />
            <p>No messages received yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
