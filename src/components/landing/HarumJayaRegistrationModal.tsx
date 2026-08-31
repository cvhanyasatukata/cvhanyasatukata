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
import confetti from "canvas-confetti";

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    showSuccess(`Pendaftaran SKK BNSP atas nama ${name} berhasil dikirim!`);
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
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-amber-500 text-white flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <DialogTitle className="text-lg font-serif font-bold text-gray-900">
                    Formulir Pendaftaran Sertifikat Kompetensi (BNSP)
                  </DialogTitle>
                  <DialogDescription className="text-xs text-gray-600">
                    LSP / Tempat Uji Kompetensi PT Harum Jaya Terlisensi Resmi BNSP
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
                    placeholder="email@domain.com"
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
                  className="w-full bg-[#243342] hover:bg-neutral-900 text-amber-400 font-bold uppercase text-xs h-10 tracking-wider shadow"
                >
                  KIRIM PENDAFTARAN SEKARANG
                </Button>
                <p className="text-[10px] text-center text-gray-500 mt-2">
                  Petugas LSP PT Harum Jaya akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi jadwal uji kompetensi.
                </p>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <DialogTitle className="text-xl font-serif font-bold text-gray-900">
              Pendaftaran Berhasil Dikirim!
            </DialogTitle>
            <p className="text-xs text-gray-600 max-w-sm mx-auto">
              Terima kasih, berkas pendaftaran Anda telah tercatat pada sistem registrasi Uji Kompetensi PT Harum Jaya. Tim kami akan segera melakukan verifikasi berkas.
            </p>
            <div className="pt-2">
              <Button onClick={handleClose} className="bg-[#243342] text-amber-400 text-xs px-6 font-bold uppercase">
                Tutup & Kembali
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};