"use client";

import React from "react";
import { Star, MapPin, ExternalLink } from "lucide-react";

interface GoogleReviewsProps {
  mapsLink?: string;
}

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({
  mapsLink = "https://maps.app.goo.gl/KrjugLTQ99t8xb6e7",
}) => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
            ULASAN PELANGGAN
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-slate-900 mt-3">
            Apa Kata Mereka?
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Kepercayaan pelanggan adalah prioritas kami
          </p>
        </div>

        {/* CTA Section */}
        <div className="bg-slate-900 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-sky-600/20 flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-sky-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            Punya Pengalaman dengan Kami?
          </h3>
          <p className="text-slate-400 text-sm mb-6 max-w-lg mx-auto">
            Bagikan pengalaman Anda dengan CV Hanya Satu Kata di Google Maps.
            Ulasan Anda membantu kami terus berkembang dan melayani lebih baik.
          </p>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-sky-600/30"
          >
            <MapPin className="w-5 h-5" />
            Tulis Review di Google Maps
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};