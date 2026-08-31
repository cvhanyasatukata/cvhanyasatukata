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
import { showSuccess } from "@/utils/toast";
import { Sparkles, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

interface LeadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedPlan?: string;
}

export const LeadDialog: React.FC<LeadDialogProps> = ({
  open,
  onOpenChange,
  selectedPlan = "Starter",
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    showSuccess(`Selamat ${name || "Kak"}! Akses akun Anda sedang kami persiapkan.`);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center mb-2">
                <Sparkles className="h-5 w-5" />
              </div>
              <DialogTitle className="text-xl">Mulai Uji Coba Gratis 14 Hari</DialogTitle>
              <DialogDescription>
                Daftar sekarang untuk mencoba paket <span className="font-semibold text-foreground">{selectedPlan}</span> tanpa kartu kredit.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 pt-3">
              <div className="space-y-1.5">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  placeholder="Contoh: Budi Santoso"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Email Kerja / Bisnis</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nama@perusahaan.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">Nomor WhatsApp (Opsional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="081234567890"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="pt-3">
                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                  Buat Akun & Coba Sekarang
                </Button>
                <p className="text-[11px] text-center text-muted-foreground mt-2">
                  Dengan mendaftar, Anda menyetujui Ketentuan Layanan & Kebijakan Privasi kami.
                </p>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <DialogTitle className="text-2xl font-bold">Pendaftaran Berhasil!</DialogTitle>
            <p className="text-sm text-muted-foreground">
              Link aktivasi dan akses demo dashboard telah dikirimkan ke <strong className="text-foreground">{email}</strong>.
            </p>
            <div className="pt-4">
              <Button onClick={handleClose} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                Selesai & Buka Dashboard
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};