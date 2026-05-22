import { supabase, isSupabaseConfigured } from './supabase'

// ===== SAMPLE DATA (used when Supabase is not configured) =====
const sampleNotices = [
  { id: '1', title: 'ஆடி திருவிழா அறிவிப்பு', content: 'ஆடி திருவிழா வரும் வெள்ளிக்கிழமை காலை 6 மணிக்கு தொடங்கி நடைபெறும். அனைத்து பக்தர்களும் வருகை தரவும்.', is_pinned: true, created_at: '2026-05-10' },
  { id: '2', title: 'அலங்கார பூஜை', content: 'அம்மன் அலங்கார பூஜை மாலை 6:30 மணிக்கு நடைபெறும். சிறப்பு அர்ச்சனை செய்ய விரும்புவோர் முன்பதிவு செய்யவும்.', is_pinned: false, created_at: '2026-05-09' },
  { id: '3', title: 'அன்னதானம்', content: 'ஒவ்வொரு ஞாயிற்றுக்கிழமையும் மதியம் 12 மணிக்கு அன்னதானம் நடைபெறும். நன்கொடை வழங்க விரும்புவோர் அறக்கட்டளையை தொடர்பு கொள்ளவும்.', is_pinned: false, created_at: '2026-05-08' },
  { id: '4', title: 'கும்பாபிஷேகம் தகவல்', content: 'கோவில் கும்பாபிஷேகம் வரும் மாதம் 15ஆம் தேதி நடைபெற உள்ளது. விரிவான தகவல்கள் விரைவில் அறிவிக்கப்படும்.', is_pinned: true, created_at: '2026-05-07' },
]

const sampleDonors = [
  { id: '1', name: 'முருகேசன்', amount: 50000, date: '2026-04-15', blessing_message: 'அம்மன் அருளால் குடும்பம் நலமாக இருக்க வேண்டுகிறேன்', is_featured: true },
  { id: '2', name: 'லட்சுமி', amount: 25000, date: '2026-04-10', blessing_message: 'கோவில் வளர்ச்சிக்கு என் பங்களிப்பு', is_featured: true },
  { id: '3', name: 'செல்வராஜ்', amount: 20000, date: '2026-03-28', blessing_message: 'அம்மன் கருணை எல்லோருக்கும் கிடைக்கட்டும்', is_featured: false },
  { id: '4', name: 'கமலா', amount: 15000, date: '2026-03-15', blessing_message: 'தெய்வ அருள் பெற நன்கொடை', is_featured: true },
  { id: '5', name: 'ராஜேஷ்', amount: 10000, date: '2026-03-01', blessing_message: 'குடும்ப நலனுக்காக வேண்டி நன்கொடை', is_featured: false },
  { id: '6', name: 'சரஸ்வதி', amount: 10000, date: '2026-02-20', blessing_message: 'அம்மன் திருவருள் பெற', is_featured: false },
  { id: '7', name: 'பாலசுப்ரமணியம்', amount: 8000, date: '2026-02-10', blessing_message: 'கோவில் திருப்பணிக்கு', is_featured: false },
  { id: '8', name: 'மீனாட்சி', amount: 5000, date: '2026-01-25', blessing_message: 'அம்மன் அருள் வேண்டி', is_featured: false },
]

const sampleFestivals = [
  { id: '1', name: 'ஆடி திருவிழா', target_date: '2026-07-15T06:00:00', banner_url: '', is_enabled: true },
  { id: '2', name: 'நவராத்திரி', target_date: '2026-10-02T06:00:00', banner_url: '', is_enabled: true },
  { id: '3', name: 'பொங்கல் விழா', target_date: '2027-01-14T06:00:00', banner_url: '', is_enabled: false },
]

const sampleGalleryCategories = [
  { id: '1', name: 'திருவிழா', slug: 'festivals' },
  { id: '2', name: 'கோவில் நிகழ்வுகள்', slug: 'events' },
  { id: '3', name: 'பூஜை', slug: 'pooja' },
  { id: '4', name: 'அன்னதானம்', slug: 'annadhanam' },
  { id: '5', name: 'அலங்காரம்', slug: 'decorations' },
]

const sampleGallery = [
  { id: '1', title: 'ஆடி திருவிழா 2025', image_url: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600', category_id: '1', sort_order: 1 },
  { id: '2', title: 'தீபாவளி அலங்காரம்', image_url: 'https://images.unsplash.com/photo-1604423043492-41fdbe345d55?w=600', category_id: '5', sort_order: 1 },
  { id: '3', title: 'காலை பூஜை', image_url: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=600', category_id: '3', sort_order: 1 },
  { id: '4', title: 'அன்னதானம்', image_url: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600', category_id: '4', sort_order: 1 },
  { id: '5', title: 'நவராத்திரி கொலு', image_url: 'https://images.unsplash.com/photo-1590650516376-af56f2b6ed4d?w=600', category_id: '1', sort_order: 2 },
  { id: '6', title: 'கோவில் தேரோட்டம்', image_url: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?w=600', category_id: '2', sort_order: 1 },
  { id: '7', title: 'விளக்கு பூஜை', image_url: 'https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=600', category_id: '3', sort_order: 2 },
  { id: '8', title: 'பூ அலங்காரம்', image_url: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600', category_id: '5', sort_order: 2 },
  { id: '9', title: 'கோவில் விழா', image_url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600', category_id: '2', sort_order: 2 },
]

const sampleCarouselSlides = [
  { id: '1', image_url: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=1400', caption_title: 'வேம்பு மாரி அம்மன் கோவில்', caption_subtitle: 'தூத்துக்குடி நகரின் புனிதமான அம்மன் ஆலயம்', sort_order: 1, is_active: true },
  { id: '2', image_url: 'https://images.unsplash.com/photo-1604423043492-41fdbe345d55?w=1400', caption_title: 'அருள்மிகு அம்மன்', caption_subtitle: 'பக்தர்களின் வேண்டுதல்களை நிறைவேற்றும் தெய்வம்', sort_order: 2, is_active: true },
  { id: '3', image_url: 'https://images.unsplash.com/photo-1590650516376-af56f2b6ed4d?w=1400', caption_title: 'திருவிழா சிறப்பு', caption_subtitle: 'ஆண்டு தோறும் நடைபெறும் சிறப்பு திருவிழாக்கள்', sort_order: 3, is_active: true },
]

const sampleTempleTimings = [
  { id: '1', pooja_name: 'காலை திருவிழிப்பு', start_time: '05:30', end_time: '06:00', sort_order: 1 },
  { id: '2', pooja_name: 'காலை பூஜை', start_time: '06:00', end_time: '07:30', sort_order: 2 },
  { id: '3', pooja_name: 'உச்சிகால பூஜை', start_time: '12:00', end_time: '12:30', sort_order: 3 },
  { id: '4', pooja_name: 'மாலை பூஜை', start_time: '17:30', end_time: '18:30', sort_order: 4 },
  { id: '5', pooja_name: 'இரவு பூஜை', start_time: '20:00', end_time: '20:30', sort_order: 5 },
]

let sampleDonationDetails = {
  id: '1',
  upi_id: 'temple@upi',
  qr_image_url: '',
  gpay_number: '9876543210',
  phonepe_number: '9876543210',
  paytm_number: '9876543210',
  bank_name: 'Indian Bank',
  account_number: '1234567890',
  ifsc_code: 'IDIB000T001',
  account_holder: 'Vembu Mari Amman Kovil Trust',
}

const sampleContactMessages = [
  { id: '1', name: 'கார்த்திக்', phone: '9876543210', message: 'கோவில் திருவிழா நாள் தெரிய வேண்டும்', is_read: false, created_at: '2026-05-10' },
  { id: '2', name: 'பிரியா', phone: '9876543211', message: 'அர்ச்சனை முன்பதிவு செய்ய முடியுமா?', is_read: true, created_at: '2026-05-08' },
]

// ===== HELPER: Use sample data or Supabase =====
const withFallback = async (supabaseCall, sampleData) => {
  if (!isSupabaseConfigured()) {
    return { data: sampleData, error: null }
  }
  try {
    return await supabaseCall()
  } catch (err) {
    console.warn('Supabase error, using sample data:', err)
    return { data: sampleData, error: null }
  }
}

// ===== NOTICES API =====
export const noticesApi = {
  getAll: () => withFallback(
    () => supabase.from('notices').select('*').order('is_pinned', { ascending: false }).order('created_at', { ascending: false }),
    sampleNotices
  ),
  create: (notice) => supabase.from('notices').insert(notice).select().single(),
  update: (id, data) => supabase.from('notices').update({ ...data, updated_at: new Date().toISOString() }).eq('id', id).select().single(),
  delete: (id) => supabase.from('notices').delete().eq('id', id),
  togglePin: (id, isPinned) => supabase.from('notices').update({ is_pinned: !isPinned }).eq('id', id).select().single(),
}

// ===== DONORS API =====
export const donorsApi = {
  getAll: () => withFallback(
    () => supabase.from('donors').select('*').order('amount', { ascending: false }),
    sampleDonors
  ),
  getTop5: () => withFallback(
    () => supabase.from('donors').select('*').order('amount', { ascending: false }).limit(5),
    sampleDonors.slice(0, 5)
  ),
  getFeatured: () => withFallback(
    () => supabase.from('donors').select('*').eq('is_featured', true).order('amount', { ascending: false }),
    sampleDonors.filter(d => d.is_featured)
  ),
  create: (donor) => supabase.from('donors').insert(donor).select().single(),
  update: (id, data) => supabase.from('donors').update(data).eq('id', id).select().single(),
  delete: (id) => supabase.from('donors').delete().eq('id', id),
  toggleFeatured: (id, isFeatured) => supabase.from('donors').update({ is_featured: !isFeatured }).eq('id', id).select().single(),
}

// ===== GALLERY API =====
export const galleryApi = {
  getAll: () => withFallback(
    () => supabase.from('gallery').select('*, gallery_categories(name, slug)').order('sort_order'),
    sampleGallery
  ),
  getByCategory: (categoryId) => withFallback(
    () => supabase.from('gallery').select('*').eq('category_id', categoryId).order('sort_order'),
    sampleGallery.filter(g => g.category_id === categoryId)
  ),
  create: (item) => supabase.from('gallery').insert(item).select().single(),
  update: (id, data) => supabase.from('gallery').update(data).eq('id', id).select().single(),
  delete: (id) => supabase.from('gallery').delete().eq('id', id),
}

// ===== GALLERY CATEGORIES API =====
export const galleryCategoriesApi = {
  getAll: () => withFallback(
    () => supabase.from('gallery_categories').select('*').order('sort_order'),
    sampleGalleryCategories
  ),
  create: (cat) => supabase.from('gallery_categories').insert(cat).select().single(),
  update: (id, data) => supabase.from('gallery_categories').update(data).eq('id', id).select().single(),
  delete: (id) => supabase.from('gallery_categories').delete().eq('id', id),
}

// ===== CAROUSEL API =====
export const carouselApi = {
  getAll: () => withFallback(
    () => supabase.from('carousel_slides').select('*').eq('is_active', true).order('sort_order'),
    sampleCarouselSlides
  ),
  getAllAdmin: () => withFallback(
    () => supabase.from('carousel_slides').select('*').order('sort_order'),
    sampleCarouselSlides
  ),
  create: (slide) => supabase.from('carousel_slides').insert(slide).select().single(),
  update: (id, data) => supabase.from('carousel_slides').update(data).eq('id', id).select().single(),
  delete: (id) => supabase.from('carousel_slides').delete().eq('id', id),
}

// ===== FESTIVALS API =====
export const festivalsApi = {
  getAll: () => withFallback(
    () => supabase.from('festivals').select('*').order('target_date'),
    sampleFestivals
  ),
  getActive: () => withFallback(
    () => supabase.from('festivals').select('*').eq('is_enabled', true).gte('target_date', new Date().toISOString()).order('target_date').limit(1),
    sampleFestivals.filter(f => f.is_enabled && new Date(f.target_date) > new Date()).slice(0, 1)
  ),
  create: (fest) => supabase.from('festivals').insert(fest).select().single(),
  update: (id, data) => supabase.from('festivals').update(data).eq('id', id).select().single(),
  delete: (id) => supabase.from('festivals').delete().eq('id', id),
  toggleEnabled: (id, isEnabled) => supabase.from('festivals').update({ is_enabled: !isEnabled }).eq('id', id).select().single(),
}

// ===== CONTACT MESSAGES API =====
export const contactApi = {
  getAll: () => withFallback(
    () => supabase.from('contact_messages').select('*').order('created_at', { ascending: false }),
    sampleContactMessages
  ),
  create: (msg) => {
    if (!isSupabaseConfigured()) {
      return { data: { ...msg, id: Date.now().toString(), created_at: new Date().toISOString() }, error: null }
    }
    return supabase.from('contact_messages').insert(msg).select().single()
  },
  markRead: (id) => supabase.from('contact_messages').update({ is_read: true }).eq('id', id).select().single(),
  delete: (id) => supabase.from('contact_messages').delete().eq('id', id),
}

// ===== TEMPLE TIMINGS API =====
export const timingsApi = {
  getAll: () => withFallback(
    () => supabase.from('temple_timings').select('*').order('sort_order'),
    sampleTempleTimings
  ),
  update: (id, data) => supabase.from('temple_timings').update(data).eq('id', id).select().single(),
  create: (timing) => supabase.from('temple_timings').insert(timing).select().single(),
  delete: (id) => supabase.from('temple_timings').delete().eq('id', id),
}

// ===== DONATION DETAILS API =====
export const donationApi = {
  get: () => withFallback(
    () => supabase.from('donation_details').select('*').single(),
    sampleDonationDetails
  ),
  update: (id, data) => {
    if (!isSupabaseConfigured()) {
      sampleDonationDetails = { ...sampleDonationDetails, ...data, updated_at: new Date().toISOString() }
      return { data: sampleDonationDetails, error: null }
    }
    return supabase.from('donation_details').update({ ...data, updated_at: new Date().toISOString() }).eq('id', id).select().single()
  },
}
