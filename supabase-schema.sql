-- =========================================================================
-- SKRIP DATABASE SUPABASE UNTUK PT HANYA SATU KATA (HSK)
-- Jalankan skrip ini di: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- =========================================================================

-- 1. TABEL PENDAFTARAN SKK BNSP
CREATE TABLE IF NOT EXISTS public.skk_applicants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reg_number VARCHAR(50) UNIQUE,
    name VARCHAR(255) NOT NULL,
    nik VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    skema VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'Menunggu' CHECK (status IN ('Menunggu', 'Terverifikasi', 'Lulus Uji', 'Ditolak')),
    no_registrasi VARCHAR(100),
    masa_berlaku VARCHAR(100),
    catatan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. TABEL PESANAN & PENGADAAN LEVERANSIER
CREATE TABLE IF NOT EXISTS public.leveransier_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_code VARCHAR(50) UNIQUE,
    client_name VARCHAR(255) NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    volume VARCHAR(100) NOT NULL,
    value_estimation VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Diproses' CHECK (status IN ('Draft', 'Diproses', 'Terkirim', 'Selesai')),
    contact_phone VARCHAR(50),
    delivery_location TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. TABEL DAFTAR PROYEK KONSTRUKSI
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    location VARCHAR(255) NOT NULL,
    image_url TEXT,
    description TEXT,
    progress_percentage INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. TABEL LOWONGAN KERJA & PELAMAR
CREATE TABLE IF NOT EXISTS public.job_applicants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_title VARCHAR(255) NOT NULL,
    candidate_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    cv_url TEXT,
    status VARCHAR(50) DEFAULT 'Pending Review',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- AKTIFKAN ROW LEVEL SECURITY (RLS) DENGAN AKSES PUBLIK / ANON
ALTER TABLE public.skk_applicants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leveransier_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applicants ENABLE ROW LEVEL SECURITY;

-- Kebijakan Akses: Izinkan Read & Insert untuk anonim / publik
CREATE POLICY "Allow public read skk_applicants" ON public.skk_applicants FOR SELECT USING (true);
CREATE POLICY "Allow public insert skk_applicants" ON public.skk_applicants FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update skk_applicants" ON public.skk_applicants FOR UPDATE USING (true);
CREATE POLICY "Allow public delete skk_applicants" ON public.skk_applicants FOR DELETE USING (true);

CREATE POLICY "Allow public read leveransier_orders" ON public.leveransier_orders FOR SELECT USING (true);
CREATE POLICY "Allow public insert leveransier_orders" ON public.leveransier_orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update leveransier_orders" ON public.leveransier_orders FOR UPDATE USING (true);

CREATE POLICY "Allow public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public read job_applicants" ON public.job_applicants FOR SELECT USING (true);
CREATE POLICY "Allow public insert job_applicants" ON public.job_applicants FOR INSERT WITH CHECK (true);

-- DATA AWAL CONTOH (SEED DATA)
INSERT INTO public.skk_applicants (reg_number, name, nik, email, phone, skema, status, no_registrasi, masa_berlaku)
VALUES 
('SKK-2024-001', 'Ir. Muhammad Rizky, S.T.', '1171012304910002', 'm.rizky@gmail.com', '081269012345', 'Pelaksana Lapangan Pekerjaan Gedung', 'Terverifikasi', 'BNSP-LPJK-2024-88921', '30 Agustus 2024 s/d 30 Agustus 2029'),
('SKK-2024-002', 'Zulfikar A.Md.', '1171021408890001', 'zulfikar@gmail.com', '085277112233', 'Ahli K3 Konstruksi (Muda)', 'Menunggu', NULL, NULL),
('SKK-2024-003', 'Cut Sarah Maulida, S.T.', '1171035511940003', 'cut.sarah@gmail.com', '081398765432', 'Quantity Surveyor & Estimator', 'Lulus Uji', 'BNSP-LPJK-2024-99142', '28 Agustus 2024 s/d 28 Agustus 2029')
ON CONFLICT (reg_number) DO NOTHING;

INSERT INTO public.leveransier_orders (order_code, client_name, item_name, volume, value_estimation, status)
VALUES
('PO-HSK-881', 'PT Nusa Bangun Raya', 'Batu Pecah Agregat A & Pasir Pasang', '120 Dump Truck (840 m³)', 'Rp 185.000.000', 'Diproses'),
('PO-HSK-882', 'Dinas PUPR Wilayah I', 'Besi Beton Ulir SNI Dia. 16mm & 12mm', '35 Ton', 'Rp 440.000.000', 'Terkirim'),
('PO-HSK-883', 'CV Mega Pratama Aceh', 'Sewa Excavator PC200 + Operator', '200 Jam Kerja', 'Rp 65.000.000', 'Diproses')
ON CONFLICT (order_code) DO NOTHING;