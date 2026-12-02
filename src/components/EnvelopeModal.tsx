import React, { useState } from 'react';
import { weddingData } from '../data/weddingInfo';
import { fireWeddingConfetti } from '../utils/confetti';
import { Heart, ArrowRight } from 'lucide-react';

interface EnvelopeModalProps {
  guestName?: string;
  salutation?: string;
  isBrideParents?: boolean;
  onStartOpen?: () => void;
  onOpen: () => void;
}

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({
  guestName,
  salutation,
  isBrideParents = false,
  onStartOpen,
  onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartOpen?.();
    fireWeddingConfetti();
    setTimeout(() => {
      onOpen();
    }, 850);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#2A0A0F]/95 backdrop-blur-md transition-opacity duration-700 p-4 ${
        isOpening ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative w-full max-w-[380px] aspect-[3/4.5] rounded-3xl overflow-hidden shadow-2xl border border-[#C8A97E]/40 bg-[#FAF6F2] flex flex-col justify-between">
        {/* Background Portrait */}
        <img
          src="/photos/VHH_6186_60x90.jpg"
          alt="Minh Tâm & Vân Anh"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F2]/90 via-[#FAF6F2]/75 to-[#7B111E]/95" />

        {/* Top Header */}
        <div className="relative z-10 pt-8 px-6 text-center">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#7B111E] font-semibold">
            {isBrideParents ? 'Gia Đình Nhà Gái · Trân Trọng Kính Mời' : 'Wedding Invitation'}
          </p>
          <div className="font-editorial text-5xl text-[#7B111E] mt-3 leading-none">
            T<span className="italic text-3xl text-[#A98A6C] mx-0.5">&amp;</span>A
          </div>
          {isBrideParents ? (
            <>
              <p className="text-[11px] text-[#3D2E2E] font-semibold tracking-wider mt-2">
                Ông {weddingData.brideParents.father} &amp; Bà {weddingData.brideParents.mother}
              </p>
              <p className="font-editorial text-base text-[#7B111E] tracking-[0.15em] uppercase mt-0.5">
                {weddingData.brideParents.ceremonyTitle} · {weddingData.couple.bride.shortName} &amp; {weddingData.couple.groom.shortName}
              </p>
            </>
          ) : (
            <p className="font-editorial text-lg text-[#2B1F20] tracking-[0.18em] uppercase mt-2">
              {weddingData.couple.groom.shortName} &amp; {weddingData.couple.bride.shortName}
            </p>
          )}
          <p className="text-xs text-[#6E5D5E] tracking-[0.2em] mt-1">17 · 12 · 2026</p>
        </div>

        {/* Center Wax Seal Button */}
        <div className="relative z-10 flex justify-center my-2">
          <button
            onClick={handleOpen}
            className="group relative flex items-center justify-center cursor-pointer focus:outline-none"
            aria-label="Mở thiệp cưới"
          >
            <span className="absolute w-28 h-28 rounded-full border border-[#7B111E]/35 animate-pulse-ring" />
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#9C1A2B] via-[#7B111E] to-[#520912] p-1 shadow-[0_10px_35px_rgba(123,17,30,0.45)] group-hover:scale-105 transition-transform duration-300 border-2 border-[#E5D1B0]/70 flex flex-col items-center justify-center text-[#FAF6F2]">
              <Heart className="w-5 h-5 fill-[#FAF6F2] mb-1" />
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
                Mở Thiệp
              </span>
            </div>
          </button>
        </div>

        {/* Bottom Personalized Guest Card */}
        <div className="relative z-10 px-6 pb-8 text-center text-[#FAF6F2]">
          <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-3.5 mb-4">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#F5B7B7] mb-1">
              {salutation || 'Trân trọng kính mời'}
            </p>
            <p className="font-editorial text-2xl font-semibold truncate">
              {guestName || 'Những Người Thương Yêu'}
            </p>
          </div>

          <button
            onClick={handleOpen}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#FAF6F2]/90 hover:text-white transition-colors"
          >
            <span>Chạm để mở thiệp</span>
            <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
          </button>
        </div>
      </div>
    </div>
  );
};
