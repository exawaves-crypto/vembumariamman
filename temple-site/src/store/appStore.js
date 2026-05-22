import { create } from 'zustand'

const useAppStore = create((set) => ({
  // Sidebar
  sidebarOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  closeSidebar: () => set({ sidebarOpen: false }),

  // Donate modal
  donateModalOpen: false,
  openDonateModal: () => set({ donateModalOpen: true }),
  closeDonateModal: () => set({ donateModalOpen: false }),

  // Lightbox
  lightboxOpen: false,
  lightboxImage: null,
  openLightbox: (image) => set({ lightboxOpen: true, lightboxImage: image }),
  closeLightbox: () => set({ lightboxOpen: false, lightboxImage: null }),

  // Admin mobile sidebar
  adminSidebarOpen: false,
  toggleAdminSidebar: () => set((s) => ({ adminSidebarOpen: !s.adminSidebarOpen })),
  closeAdminSidebar: () => set({ adminSidebarOpen: false }),
}))

export default useAppStore
