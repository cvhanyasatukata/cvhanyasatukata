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
import { showSuccess } from "@/utils/toast";
import { CheckCircle2, Award } from "lucide-react";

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
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      const confettiModule = await import("canvas-confetti");
      const confetti = confettiModule.default;
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // confetti is optional
    }
    showSuccess(`Pendaftaran Sertifikasi BNSP atas nama ${name} berhasil dikirim!`);
  };

  const handleClose = () => {
    setSubmitted(false);
    onOpenChange(false);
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
                    Formulir Uji Kompetensi &amp; Sertifikat (BNSP)
                  </DialogTitle>
                  <DialogDescription className="text-xs text-slate-500">
                    CV HANYA SATU KATA - Tempat Uji Kompetensi Terlisensi Resmi BNSP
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
                  className="w-full bg-slate-900 hover:bg-sky-600 text-sky-400 hover:text-white font-bold uppercase text-xs h-10 tracking-wider shadow-md transition-colors"
                >
                  KIRIM PENDAFTARAN SEKARANG
                </Button>
                <p className="text-[10px] text-center text-slate-500 mt-2">
                  Petugas CV Hanya Satu Kata akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi jadwal uji kompetensi.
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
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Terima kasih, berkas pendaftaran Anda telah tercatat pada sistem registrasi Uji Kompetensi CV Hanya Satu Kata. Tim kami akan segera melakukan verifikasi berkas.
            </p>
            <div className="pt-2">
              <Button onClick={handleClose} className="bg-slate-900 text-sky-400 text-xs px-6 font-bold uppercase hover:bg-slate-800">
                Tutup &amp; Selesai
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};