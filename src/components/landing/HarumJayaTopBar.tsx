"use client";

import React from "react";
import { Facebook, Instagram, Youtube } from "lucide-react";

export const HarumJayaTopBar: React.FC = () => {
  return (
    <div className="bg-[#f3f4f6] border-b border-gray-200 text-xs text-gray-700 hidden sm:block">
      <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center h-9">
        <div className="font-medium">
          PT Harum Jaya Construction <span className="text-[#e27329] font-bold">&</span> Architecture Company
        </div>
        <div className="flex items-center divide-x divide-gray-300">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-200 transition-colors"
            title="Facebook"
          >
            <Facebook className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 text-gray-600 hover:text-pink-600 hover:bg-gray-200 transition-colors"
            title="Instagram"
          >
            <Instagram className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 text-gray-600 hover:text-red-600 hover:bg-gray-200 transition-colors"
            title="YouTube"
          >
            <Youtube className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};