# UI/UX Overhaul & Functional Fixes for Amman Temple Website

This plan addresses all 8 points mentioned in the user's prompt to overhaul the UI/UX and fix structural, responsive, and functional issues.

## User Review Required

- **Design System Update**: The spacing and padding will be standardized using a consistent 4px/8px scale. Colors and typography will be refined for a more premium look.
- **Emoji Replacement**: All decorative emojis (🪔, 🎉, ⏳, 🔐) will be replaced with professional SVG icons from `react-icons`.

## Proposed Changes

### 1. Spacing, Padding & Professional UI (CSS & Layouts)

We will standardize padding, margins, and typography to create a premium and modern UI.

#### [MODIFY] `src/index.css`
- Apply a consistent spacing scale.
- Update global font settings and typography hierarchy.
- Ensure consistent container widths and center alignment rules.
- Improve button and card hover effects (subtle transitions, shadows).

#### [MODIFY] `src/App.css`
- Standardize `.section-padding` and `.container-custom` classes.
- Refine animations to prevent overflowing and ensure they are smooth.

### 2. Remove Emojis & Use Professional Icons

We will scan all files for emojis and replace them.

#### [MODIFY] `src/App.jsx`
- Replace 🪔 with a loader icon from `react-icons`.

#### [MODIFY] `src/pages/Home.jsx`
- Replace 🎉 in the festival countdown with `FaStar` or `GiLotus`.
- Improve padding and gap alignment in `HeroCarousel`, `NoticeBoard`, `FestivalCountdown`, and `TempleTimings`.

#### [MODIFY] `src/pages/admin/Login.jsx`
- Replace ⏳ and 🔐 with spinner and lock icons.

### 3. Mobile Responsive First

Ensure that all containers and components work flawlessly on small screens.

#### [MODIFY] `src/components/Navbar.jsx`
- Fix mobile menu padding and spacing.
- Ensure the logo scales correctly without breaking layout.

#### [MODIFY] `src/components/Footer.jsx`
- Adjust grid columns and padding for mobile views.
- Center align elements on mobile.

#### [MODIFY] `src/components/DonateModal.jsx`
- Fix modal width and padding on smaller screens.
- Ensure text scales correctly.

### 4. Temple Timings Format Issue

Currently, the format is generated properly, but the UI display logic needs adjustment to exactly match the requested "Morning: 6:00 AM – 11:00 AM" format.

#### [MODIFY] `src/pages/Home.jsx`
- Update the `TempleTimings` component to display the timing exactly as `[Name]: [Start] – [End]`.
- Improve alignment of the timings list.

### 5. Payment Details Not Updating from Admin Panel

The issue is that the main website doesn't reflect payment detail changes immediately. If the user is on the site and the admin updates it, or if it's falling back to sample data, it gets stale.

#### [MODIFY] `src/services/api.js`
- Update the mock data updater so that if `withFallback` is used (i.e., Supabase is not configured), the local `sampleDonationDetails` object is actually updated, so changes reflect locally.

#### [MODIFY] `src/components/DonateModal.jsx`
- Ensure the query hook refetches correctly every time the modal is opened.

### 6. Admin Panel Redirect Logout Issue

When an admin navigates back to `/` (Home) and then clicks the "Admin Login" link in the footer, they are taken to the `/admin/login` page instead of being redirected to `/admin` since they are already authenticated. This makes it seem like they were logged out.

#### [MODIFY] `src/pages/admin/Login.jsx`
- Add a `useEffect` hook to check `isAuthenticated`. If true, immediately redirect to `/admin`.
- Ensure session persistence behaves correctly when switching between public and admin routes.

## Verification Plan

### Automated/Manual Verification
- **Responsiveness**: Verify the site layout on mobile viewports (e.g., iPhone 12 Pro dimensions) to ensure no horizontal overflow.
- **Admin Session**: Login to the admin panel, navigate to "View Website", then click "Admin Login" in the footer to verify it redirects back to the dashboard.
- **Payment Update**: Update payment details in the admin panel and immediately open the "Donate" modal on the main website to verify the new details appear.
- **Emojis**: Scan the UI to ensure all emojis are replaced with `react-icons`.
