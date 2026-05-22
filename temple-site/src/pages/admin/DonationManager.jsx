import { useState, useEffect } from 'react'
import { FaSave } from 'react-icons/fa'
import { useSupabaseQuery } from '../../hooks/useSupabaseQuery'
import { donationApi } from '../../services/api'
import toast from 'react-hot-toast'

export default function DonationManager() {
  const { data: details, refetch, loading } = useSupabaseQuery(() => donationApi.get(), [])
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (details) {
      setForm(details)
    }
  }, [details])

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form) return
    setSaving(true)
    try {
      await donationApi.update(form.id, form)
      toast.success('Donation details updated!')
      refetch()
    } catch {
      toast.error('Failed to update')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !form) return <div className="p-4 text-center text-warm-gray">Loading...</div>

  return (
    <div className="max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 px-2">
        <div className="flex items-center gap-3 shrink-0">
          <div className="h-8 w-1.5 bg-gradient-to-b from-[#D4A017] to-[#6B0F1A] rounded-full" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#6B0F1A] tracking-wide">Donation Details</h2>
            <p className="text-[#4A2C2A]/60 text-xs sm:text-sm">Update UPI, Bank Account, and QR Code information.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* UPI & Wallets */}
        <div className="bg-white rounded-[20px] border border-[#D4A017]/15 shadow-[0_2px_12px_rgba(74,44,42,0.02)] overflow-hidden">
          <div className="bg-[#FAF7F2] px-8 py-5 border-b border-[#D4A017]/15">
            <h3 className="text-lg font-bold text-[#6B0F1A]">UPI & Digital Wallets</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6" style={{ padding: '24px' }}>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">Primary UPI ID</label>
              <input value={form.upi_id || ''} onChange={(e) => setForm({...form, upi_id: e.target.value})} className="temple-input w-full mt-2" placeholder="temple@upi" />
            </div>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">QR Code Image URL</label>
              <input value={form.qr_image_url || ''} onChange={(e) => setForm({...form, qr_image_url: e.target.value})} className="temple-input w-full mt-2" placeholder="https://..." />
            </div>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">Google Pay Number</label>
              <input value={form.gpay_number || ''} onChange={(e) => setForm({...form, gpay_number: e.target.value})} className="temple-input w-full mt-2" placeholder="Mobile Number" />
            </div>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">PhonePe Number</label>
              <input value={form.phonepe_number || ''} onChange={(e) => setForm({...form, phonepe_number: e.target.value})} className="temple-input w-full mt-2" placeholder="Mobile Number" />
            </div>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">Paytm Number</label>
              <input value={form.paytm_number || ''} onChange={(e) => setForm({...form, paytm_number: e.target.value})} className="temple-input w-full mt-2" placeholder="Mobile Number" />
            </div>
          </div>
        </div>

        {/* Bank Details */}
        <div className="bg-white rounded-[20px] border border-[#D4A017]/15 shadow-[0_2px_12px_rgba(74,44,42,0.02)] overflow-hidden">
          <div className="bg-[#FAF7F2] px-8 py-5 border-b border-[#D4A017]/15">
            <h3 className="text-lg font-bold text-[#6B0F1A]">Bank Transfer Details</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6" style={{ padding: '24px' }}>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">Account Holder Name</label>
              <input value={form.account_holder || ''} onChange={(e) => setForm({...form, account_holder: e.target.value})} className="temple-input w-full mt-2" placeholder="Trust Name" />
            </div>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">Bank Name</label>
              <input value={form.bank_name || ''} onChange={(e) => setForm({...form, bank_name: e.target.value})} className="temple-input w-full mt-2" placeholder="Bank Name" />
            </div>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">Account Number</label>
              <input value={form.account_number || ''} onChange={(e) => setForm({...form, account_number: e.target.value})} className="temple-input w-full mt-2" placeholder="Account Number" />
            </div>
            <div>
              <label className="temple-label text-[#4A2C2A] font-bold">IFSC Code</label>
              <input value={form.ifsc_code || ''} onChange={(e) => setForm({...form, ifsc_code: e.target.value})} className="temple-input w-full mt-2" placeholder="IFSC Code" />
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="bg-gradient-to-r from-[#6B0F1A] to-[#801824] text-[#D4A017] px-10 py-4 rounded-full font-bold shadow-[0_4px_16px_rgba(107,15,26,0.2)] hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0">
          <FaSave className="mr-2 inline" /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
