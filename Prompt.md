Create a fully responsive, traditional, spiritual Hindu temple website for:

# Vembu Mari Amman Kovil

Temple Trust Name to Display in Header:

# “வேம்பு மாரி அம்மன் கோவில் பக்த அறக்கட்டளை”

Head of Trust:

# T. Jeyapaul

Temple Address:

# 11th St, Toovipuram, Thoothukudi, Tamil Nadu 628001

---

# IMPORTANT LANGUAGE REQUIREMENT

* Entire website content should mainly be in Tamil
* Navigation menu, buttons, admin controls, form labels, dashboard controls, and system UI should be in English
* Example:

  * Navbar → Home, About, Gallery, Donors, Contact
  * Main Content → Tamil
* Tamil typography must be elegant, readable, and devotional

---

# THEME & DESIGN STYLE

Create a sacred, authentic South Indian Amman temple aesthetic inspired by Tamil Nadu temple traditions.

Website Feel:

* Traditional
* Devotional
* Peaceful
* Spiritually immersive
* Elegant
* Culturally rich

IMPORTANT:

# ONLY LIGHT THEME

Do NOT create dark mode.

Use color palette:

* Saffron → #FF9933
* Gold → #D4AF37
* Deep Maroon → #800000
* Temple Brown → #4E342E
* Cream → #FFF8E1
* Soft White → #FAF9F6

Add:

* Temple bells
* Neem patterns
* Kolam borders
* Ornamental dividers
* Diya glow effects
* Soft gradients
* Traditional textures
* Smooth subtle animations

Avoid:

* Corporate appearance
* Modern SaaS UI
* Neon colors
* Glassmorphism
* Dark theme
* Minimal western design

---

# TECH STACK

Use:

* React + Vite
* Tailwind CSS
* React Router
* Supabase Database
* Supabase Admin Authentication
* Google Drive API for image/file storage
* Framer Motion for animations
* React Query or Zustand for state management

Deploy-ready for:

* Vercel Hosting

---

# STORAGE REQUIREMENTS

Use Google Drive as the primary image/file storage system.

Store:

* Gallery images
* Hero carousel images
* Festival banners
* Donation QR images

Implementation:

* Connect Google Drive API
* Upload files directly to Drive folders
* Store file URLs inside Supabase database

Folder Organization:

* /HeroCarousel
* /Gallery
* /Festivals
* /Donations

Admin should be able to:

* Upload images
* Replace images
* Delete images
* Preview uploaded images
* Change temple timings
* Donation details
* Festival timings


---

# DATABASE REQUIREMENTS

Use Supabase for:

Tables:

* admins
* notices
* donors
* gallery
* gallery_categories
* carousel_slides
* festivals
* contact_messages
* temple_timings
* donation_details

Implement complete CRUD APIs.

---

# AUTHENTICATION

IMPORTANT:

* ONLY Admin Login Required
* Users should NOT login/register

Admin authentication should use Supabase Auth.

Secure:

* Admin routes
* Dashboard pages
* CRUD operations

---

# REQUIRED PAGES

1. Home
2. About
3. Gallery
4. Donors
5. Contact Us

---

# HEADER / NAVBAR

Navbar should be in English:

* Home
* About
* Gallery
* Donors
* Contact

Header Features:

* Temple logo
* Temple trust name in Tamil
* Sticky navbar
* Mobile responsive hamburger menu
* Quick Donate button
* Social media icons
* Temple timings mini bar

---

# HOME PAGE

## HERO SECTION

Create a full-width carousel image slideshow.

Features:

* Auto sliding carousel
* Smooth transitions
* Traditional overlay gradients
* Temple title in Tamil
* Devotional subtitle in Tamil
* “Donate Now” button
* “View Gallery” button

Admin Controls:

* Add slideshow images
* Edit captions
* Delete slides
* Reorder slides

Use placeholder temple images for now.

---

# NOTICE BOARD SECTION

Create a traditional styled notice board section.

Purpose:

* Temple announcements
* Festival updates
* Pooja timings
* Important notices

Admin CRUD:

* Create notice
* Edit notice
* Delete notice
* Pin important notices

Use Tamil sample notices like:

* “ஆடி திருவிழா வரும் வெள்ளிக்கிழமை நடைபெறும்.”
* “அம்மன் அலங்கார பூஜை மாலை 6:30 மணிக்கு.”

Design:

* Traditional temple notice card style
* Scrollable announcements
* Elegant borders

---

# FESTIVAL COUNTDOWN SECTION

Create a beautiful editable festival countdown section.

Features:

* Live countdown timer
* Days / Hours / Minutes / Seconds
* Traditional festive design
* Decorative temple visuals
* Animated glow effects

Admin Controls:

* Add festival
* Edit festival name
* Edit target date & time
* Upload festival banner
* Enable/disable countdown
* Delete festival

Example Tamil heading:

# “ஆடி திருவிழா தொடங்க இன்னும்”

Store countdown data dynamically in Supabase.

---

# TOP DONORS SECTION

Display:

# Top 5 Donated Peoples List

Design:

* Golden badge cards
* Temple-inspired widgets
* Traditional styling

Each card includes:

* Donor name
* Donation amount
* Small devotional icon

Add:

* “View All Donors” button linking to Donors page

Use random sample donor data for now.

---

# ABOUT PAGE

## Temple Introduction

Create Tamil placeholder content explaining:

* Temple history
* Spiritual importance
* Devotional traditions

---

## STORY SECTION

Add detailed Tamil story/history section.

Sections:

* Temple Origin
* Goddess History
* Festival Traditions
* Spiritual Importance

Use elegant layouts with temple-style section dividers.

---

## HEAD OF TRUST SECTION

Display:

# T. Jeyapaul

Include:

* Placeholder image
* Role description in Tamil
* Traditional styled profile card

---

# GALLERY PAGE

Create categorized galleries:

* Festivals
* Temple Events
* Pooja
* Annadhanam
* Decorations

Features:

* Masonry/grid layout
* Image lightbox preview
* Smooth hover animations
* Mobile optimized

Admin Controls:

* Upload images
* Delete images
* Edit image titles
* Change categories
* Reorder items

Use cloud image loading optimization.

---

# DONORS PAGE

Create separate donors showcase page.

Features:

* Search donor name
* Filter by amount/date
* Elegant gold-themed cards/table

Each donor item:

* Name
* Amount
* Date
* Blessing message

Admin CRUD:

* Add donor
* Edit donor
* Delete donor
* Highlight featured donors

Use random Tamil donor data.

---

# CONTACT PAGE

Include:

* Temple address
* Embedded Google Maps
* Phone number placeholder
* Email placeholder
* WhatsApp button

Contact Form:

* Name
* Phone
* Message

Users can submit messages.
Only admin can view messages.

---

# DONATION SYSTEM

Create beautiful donation section.

Include:

* UPI QR code
* Google Pay
* PhonePe
* Paytm
* Bank details

Features:

* Traditional donation card design
* QR scan instructions
* Mobile optimized

Admin Controls:

* Upload/change QR code
* Edit UPI ID
* Change payment links

Use placeholder QR for now.

---

# ADMIN DASHBOARD

Create secure responsive admin dashboard.

Dashboard Features:

* Sidebar navigation
* Analytics cards
* Traditional light-themed admin UI
* Responsive layout

Admin CRUD Modules:

* Notice Board
* Donors List
* Gallery
* Hero Carousel
* Festival Countdown
* Temple Timings
* Donation Details
* Contact Messages

Extra Features:

* Drag & drop image uploads
* Image preview modal
* Rich text editor
* Toast notifications
* Loading skeletons

---

# EXTRA FEATURES

Add:

* Temple timings widget
* Daily Tamil devotional quote
* Floating WhatsApp button
* Visitor counter
* SEO optimized Tamil pages
* Lazy loading images
* Smooth page transitions
* Performance optimization
* Accessibility support

Optional:

* Background devotional music toggle
* Floating diya animation

---

# FOOTER

Include:

* Temple name in Tamil
* Address
* Quick links
* Social icons
* Temple timings
* Copyright

Add Tamil devotional footer quote.

---

# CONTENT REQUIREMENTS

For now:

* Use random Tamil placeholder content
* Use placeholder temple images
* Use sample donor data
* Use sample notices/events

But structure everything dynamically and fully admin-manageable.

---

# CODE QUALITY REQUIREMENTS

* Clean component architecture
* Reusable components
* Modular folder structure
* Optimized Vite build
* Environment variable support
* API abstraction layer
* Mobile-first responsive design

Recommended Structure:

/src
/components
/pages
/admin
/layouts
/services
/hooks
/context
/utils

---

# FINAL EXPECTED RESULT

The website should feel:

* Sacred
* Authentic Tamil Hindu temple
* Traditional yet modern
* Spiritually immersive
* Elegant and peaceful
* Easy for temple admins to manage
* Highly dynamic through admin dashboard
* Optimized for mobile and desktop
* Culturally rooted South Indian temple experience
