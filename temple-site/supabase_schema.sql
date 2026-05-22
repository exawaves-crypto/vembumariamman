-- Run this in your Supabase SQL Editor to set up the database

-- 1. Notices Table
CREATE TABLE notices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_pinned BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Donors Table
CREATE TABLE donors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  blessing_message TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Gallery Categories
CREATE TABLE gallery_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  sort_order INT DEFAULT 0
);

-- Insert default categories
INSERT INTO gallery_categories (name, slug, sort_order) VALUES
('திருவிழா', 'festivals', 1),
('கோவில் நிகழ்வுகள்', 'events', 2),
('பூஜை', 'pooja', 3),
('அன்னதானம்', 'annadhanam', 4),
('அலங்காரம்', 'decorations', 5);

-- 4. Gallery Table
CREATE TABLE gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  image_url TEXT NOT NULL,
  category_id UUID REFERENCES gallery_categories(id),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Carousel Slides
CREATE TABLE carousel_slides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  caption_title TEXT,
  caption_subtitle TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Festivals
CREATE TABLE festivals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  target_date TIMESTAMPTZ NOT NULL,
  banner_url TEXT,
  is_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Contact Messages
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. Temple Timings
CREATE TABLE temple_timings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pooja_name TEXT NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  sort_order INT DEFAULT 0
);

-- Insert default timings
INSERT INTO temple_timings (pooja_name, start_time, end_time, sort_order) VALUES
('காலை திருவிழிப்பு', '05:30', '06:00', 1),
('காலை பூஜை', '06:00', '07:30', 2),
('உச்சிகால பூஜை', '12:00', '12:30', 3),
('மாலை பூஜை', '17:30', '18:30', 4),
('இரவு பூஜை', '20:00', '20:30', 5);

-- 9. Donation Details
CREATE TABLE donation_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  upi_id TEXT,
  qr_image_url TEXT,
  gpay_number TEXT,
  phonepe_number TEXT,
  paytm_number TEXT,
  bank_name TEXT,
  account_number TEXT,
  ifsc_code TEXT,
  account_holder TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Insert default donation details
INSERT INTO donation_details (upi_id, gpay_number, bank_name, account_number, ifsc_code, account_holder)
VALUES ('temple@upi', '9876543210', 'Indian Bank', '1234567890', 'IDIB000T001', 'Vembu Mari Amman Kovil Trust');

-- Security Policies (RLS)
-- Enable RLS on all tables
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE carousel_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE festivals ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE temple_timings ENABLE ROW LEVEL SECURITY;
ALTER TABLE donation_details ENABLE ROW LEVEL SECURITY;

-- Public can read everything except contact messages
CREATE POLICY "Public read access" ON notices FOR SELECT USING (true);
CREATE POLICY "Public read access" ON donors FOR SELECT USING (true);
CREATE POLICY "Public read access" ON gallery_categories FOR SELECT USING (true);
CREATE POLICY "Public read access" ON gallery FOR SELECT USING (true);
CREATE POLICY "Public read access" ON carousel_slides FOR SELECT USING (true);
CREATE POLICY "Public read access" ON festivals FOR SELECT USING (true);
CREATE POLICY "Public read access" ON temple_timings FOR SELECT USING (true);
CREATE POLICY "Public read access" ON donation_details FOR SELECT USING (true);

-- Public can insert contact messages
CREATE POLICY "Public insert access" ON contact_messages FOR INSERT WITH CHECK (true);

-- Authenticated users (Admins) can do everything
CREATE POLICY "Admin full access" ON notices FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON donors FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON gallery_categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON gallery FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON carousel_slides FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON festivals FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON contact_messages FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON temple_timings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON donation_details FOR ALL USING (auth.role() = 'authenticated');
