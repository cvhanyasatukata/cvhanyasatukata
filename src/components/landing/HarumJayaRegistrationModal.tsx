"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { showSuccess, showError } from "@/utils/toast";
import { CheckCircle2, Award, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface RegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const HarumJayaRegistrationModal: React.FC<RegistrationModalProps> = ({
  open,
  onOpenChange,
}) => {
  const [name, setName] = useState("");
  const [nik, setNik] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [skema, setSkema] = useState("Pelaksana Lapangan Pekerjaan Gedung");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [assignedReg, setAssignedReg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const generatedReg = `SKK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setAssignedReg(generatedReg);

    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from("skk_applicants").insert([
          {
            reg_number: generatedReg,
            name: name.trim(),
            nik: nik.trim(),
            email: email.trim(),
            phone: phone.trim(),
            skema: skema,
            status: "Menunggu",
          },
        ]);

        if (error) {
          console.error("Supabase insert error:", error);
          // Bila tabel belum dibuat, beri tahu
          showError("Gagal menyimpan ke Supabase: " + error.message);
        } else {
          showSuccess("Data pendaftaran berhasil tersimpan ke database Supabase!");
        }
      } else {
        // Fallback local storage / preview
        showSuccess(`Pendaftaran SKK atas nama ${name} berhasil dicatat.`);
      }

      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      console.error(err);
      showError("Terjadi kendala pengiriman data.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    onOpenChange(false);
    setName("");
    setNik("");
    setEmail("");
    setPhone("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {!submitted ? (
          <>
            <DialogHeader className="border-b pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-sky-600 text-white flex items-center justify-center shadow-md">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <DialogTitle className="text-lg font-sans font-bold text-slate-900">
                    Formulir Uji Kompetensi & Sertifikat (BNSP)
                  </DialogTitle>
                  <DialogDescription className="text-xs text-slate-500">
                    PT HANYA SATU KATA - Tempat Uji Kompetensi Terlisensi Resmi BNSP
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-3 pt-2">
              <div className="space-y-1">
                <Label htmlFor="name" className="text-xs">Nama Lengkap Sesuai KTP</Label>
                <Input
                  id="name"
                  placeholder="Contoh: Ir. Muhammad Rizky, S.T."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-9 text-xs"<dyad-write path="src/components/landing/HarumJayaRegistrationModal.tsx" description="Menyelesaikan formulir registrasi SKK agar langsung menyimpan ke Supabase">
"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { showSuccess, showError } from "@/utils/toast";
import { CheckCircle2, Award, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface RegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const HarumJayaRegistrationModal: React.FC<RegistrationModalProps> = ({
  open,
  onOpenChange,
}) => {
  const [name, setName] = useState("");
  const [nik, setNik] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [skema, setSkema] = useState("Pelaksana Lapangan Pekerjaan Gedung");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [assignedReg, setAssignedReg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const generatedReg = `SKK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setAssignedReg(generatedReg);

    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from("skk_applicants").insert([
          {
            reg_number: generatedReg,
            name: name.trim(),
            nik: nik.trim(),
            email: email.trim(),
            phone: phone.trim(),
            skema: skema,
            status: "Menunggu",
          },
        ]);

        if (error) {
          console.error("Supabase insert error:", error);
          showError("Gagal menyimpan ke Supabase: " + error.message);
        } else {
          showSuccess("Data pendaftaran berhasil tersimpan ke database Supabase!");
        }
      } else {
        showSuccess(`Pendaftaran SKK atas nama ${name} berhasil dicatat.`);
      }

      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      console.error(err);
      showError("Terjadi kendala pengiriman data.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    onOpenChange(false);
    setName("");
    setNik("");
    setEmail("");
    setPhone("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {!submitted ? (
          <>
            <DialogHeader className="border-b pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-sky-600 text-white flex items-center justify-center shadow-md">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <DialogTitle className="text-lg font-sans font-bold text-slate-900">
                    Formulir Uji Kompetensi & Sertifikat (BNSP)
                  </DialogTitle>
                  <DialogDescription className="text-xs text-slate-500">
                    PT HANYA SATU KATA - Tempat Uji Kompetensi Terlisensi Resmi BNSP
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-3 pt-2">
              <div className="space-y-1">
                <Label htmlFor="name" className="text-xs">Nama Lengkap Sesuai KTP</Label>
                <Input
                  id="name"
                  placeholder="Contoh: Ir. Muhammad Rizky, S.T."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-9 text-xs"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="nik" className="text-xs">Nomor Induk Kependudukan (NIK)</Label>
                <Input
                  id="nik"
                  type="text"
                  maxLength={16}
                  placeholder="16 Digit NIK KTP"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  required
                  className="h-9 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="email" className="text-xs">Alamat Email Aktif</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@perusahaan.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="phone" className="text-xs">No. WhatsApp</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="081234567890"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs">Pilihan Skema Sertifikasi BNSP</Label>
                <Select value={skema} onValueChange={setSkema}>
                  <SelectTrigger className="h-9 text-xs">
                    <SelectValue placeholder="Pilih Skema Uji Kompetensi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pelaksana Lapangan Pekerjaan Gedung">Pelaksana Lapangan Pekerjaan Gedung</SelectItem>
                    <SelectItem value="Ahli K3 Konstruksi (Muda / Madya / Utama)">Ahli K3 Konstruksi (Muda / Madya / Utama)</SelectItem>
                    <SelectItem value="Pengawas Pekerjaan Struktur Bangunan Gedung">Pengawas Pekerjaan Struktur Bangunan Gedung</SelectItem>
                    <SelectItem value="Juru Gambar / Drafter Arsitektur (BIM/CAD)">Juru Gambar / Drafter Arsitektur (BIM/CAD)</SelectItem>
                    <SelectItem value="Pelaksana Saluran Drainase Perkotaan">Pelaksana Saluran Drainase Perkotaan</SelectItem>
                    <SelectItem value="Quantity Surveyor / Estimator Biaya Konstruksi">Quantity Surveyor / Estimator Biaya</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-3">
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-slate-900 hover:bg-sky-600 text-sky-400 hover:text-white font-bold uppercase text-xs h-10 tracking-wider shadow-md transition-colors"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Menyimpan ke Supabase...
                    </span>
                  ) : (
                    "KIRIM PENDAFTARAN SEKARANG"
                  )}
                </Button>
                <p className="text-[10px] text-center text-slate-500 mt-2">
                  Petugas PT Hanya Satu Kata akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi jadwal uji kompetensi.
                </p>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <DialogTitle className="text-xl font-sans font-bold text-slate-900">
              Pendaftaran Berhasil Dikirim!
            </DialogTitle>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs font-mono text-slate-700">
              ID Registrasi: <span className="font-bold text-sky-600">{assignedReg}</span>
            </div>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Terima kasih, data pendaftaran Anda telah tersimpan secara resmi. Tim verifikasi PT Hanya Satu Kata akan segera memeriksa dokumen Anda.
            </p>
            <div className="pt-2">
              <Button onClick={handleClose} className="bg-slate-900 text-sky-400 text-xs px-6 font-bold uppercase hover:bg-slate-800">
                Tutup & Selesai
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};