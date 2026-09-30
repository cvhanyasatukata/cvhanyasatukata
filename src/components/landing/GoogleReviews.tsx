"use client";

import React, { useState, useEffect } from "react";
import { Star, MapPin, ExternalLink, RefreshCw } from "lucide-react";

interface Review {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url?: string;
}

interface GoogleReviewsProps {
  mapsLink?: string;
  placeId?: string;
  apiKey?: string;
}

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({
  mapsLink = "https://maps.app.goo.gl/KrjugLTQ99t8xb6e7",
  placeId = "",
  apiKey = "",
}) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Default reviews jika API tidak tersedia
  const defaultReviews: Review[] = [
    {
      author_name: "Customer Terpuji",
      rating: 5,
      text: "Layanan terbaik! CV Hanya Satu Kata selalu memberikan hasil yang profesional dan tepat waktu.",
      relative_time_description: "2 minggu yang lalu",
    },
    {
      author_name: "Pengguna Setia",
      rating: 5,
      text: "Kualitas material dan alat berat sangat terjamin. Harga kompetitif dan pengiriman tepat waktu.",
      relative_time_description: "1 bulan yang lalu",
    },
    {
      author_name: "Klien Profesional",
      rating: 4,
      text: "Tim kerja yang responsif dan kompeten. Cocok untuk proyek konstruksi skala besar maupun kecil.",
      relative_time_description: "2 bulan yang lalu",
    },
  ];

  const fetchReviews = async () => {
    if (!placeId || !apiKey) {
      // Tanpa API key, gunakan default reviews
      setReviews(defaultReviews);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews&key=${apiKey}`
      );
      const data = await response.json();

      if (data.status === "OK" && data.result?.reviews) {
        setReviews(data.result.reviews);
      } else {
        // Fallback ke default reviews
        setReviews(defaultReviews);
        setError("Tidak dapat memuat review dari Google Maps");
      }
    } catch (err) {
      setReviews(defaultReviews);
      setError("Gagal memuat review, menampilkan review default");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [placeId, apiKey]);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${
              star <= rating
                ? "fill-amber-400 text-amber-400"
                : "text-slate-300"
            }`}
          />
        ))}
      </div>
    );
  };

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

        {/* Reviews Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-sky-600 animate-spin" />
            <span className="ml-3 text-slate-600">Memuat review...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {reviews.map((review, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-1 mb-3">
                  {renderStars(review.rating)}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">
                  &quot;{review.text}&quot;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                  <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                    <span className="text-sky-700 font-bold text-sm">
                      {review.author_name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {review.author_name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {review.relative_time_description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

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

        {error && (
          <p className="text-center text-xs text-slate-500 mt-4">
            {error}
          </p>
        )}
      </div>
    </section>
  );
};