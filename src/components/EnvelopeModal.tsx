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
  const [phase, setPhase] = useState<'closed' | 'opening' | 'fading'>('closed');

  const handleOpen = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    onStartOpen?.();
    fireWeddingConfetti();

    setTimeout(() => {
      setPhase('fading');
    }, 950);

    setTimeout(() => {
      onOpen();
    }, 1400);
  };

  const isOpening = phase !== 'closed';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1F070B]/95 backdrop-blur-md transition-opacity duration-500 p-4 overflow-hidden ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Ambient Radial Glow */}
      <div className="absolute w-96 h-96 rounded-full bg-[#7B111E]/35 blur-3xl pointer-events-none" />

      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleOpen();
        }}
        aria-label="Chạm để mở thư"
        className="relative z-10 w-full max-w-[370px] sm:max-w-[410px] cursor-pointer select-none group focus:outline-none"
      >
        {/* Top Editorial Header Above Sealed Envelope */}
        <div
          className={`text-center mb-6 sm:mb-7 transition-all duration-500 ${
            isOpening ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
          }`}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#E5D1B0] font-semibold">
            {isBrideParents ? 'Thiệp Mời Thành Hôn' : 'Wedding Invitation'}
          </p>

          <div className="font-editorial text-5xl text-[#FAF6F2] mt-2 leading-none">
            T<span className="italic text-3xl text-[#C8A97E] mx-0.5">&amp;</span>A
          </div>

          <p className="font-editorial text-lg sm:text-xl text-[#F5B7B7] tracking-[0.18em] uppercase mt-2">
            {isBrideParents
              ? `${weddingData.couple.bride.shortName} & ${weddingData.couple.groom.shortName}`
              : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName}`}
          </p>

          <p className="text-xs text-[#E5D1B0]/80 tracking-[0.25em] mt-1">17 · 12 · 2026</p>
        </div>

        {/* 3D Physical Envelope */}
        <div className="relative w-full h-[290px] sm:h-[315px] perspective-1600">
          {/* 1. Envelope Inner Back */}
          <div className="absolute inset-0 rounded-2xl bg-[#4A0810] border border-[#C8A97E]/45 shadow-[0_25px_70px_rgba(0,0,0,0.65)]" />

          {/* 2. Ivory Letter Sheet Inside (Hidden inside when closed, slides UP out of envelope on open!) */}
          <div
            className={`absolute inset-x-3.5 top-3 bottom-3 rounded-xl bg-[#FAF6F2] border border-[#C8A97E]/80 shadow-xl px-4 py-3.5 flex flex-col items-center justify-center text-center transition-all duration-700 ease-out ${
              isOpening
                ? '-translate-y-24 sm:-translate-y-28 z-20 opacity-100'
                : 'translate-y-0 z-10 opacity-95'
            }`}
          >
            <div className="w-full h-full rounded-lg border border-[#C8A97E]/45 px-3 py-2 flex flex-col items-center justify-center">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#7B111E] font-semibold">
                {isBrideParents ? 'Thiệp Mời Thành Hôn' : 'Save The Date'}
              </p>
              <div className="font-editorial text-3xl text-[#7B111E] mt-1 leading-none">
                T<span className="italic text-xl text-[#A98A6C] mx-0.5">&amp;</span>A
              </div>
              <p className="font-editorial text-base text-[#2B1F20] font-semibold mt-1">
                {isBrideParents
                  ? `${weddingData.couple.bride.shortName} & ${weddingData.couple.groom.shortName}`
                  : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName}`}
              </p>
              <p className="text-[11px] text-[#8C7A7B] tracking-[0.22em] mt-0.5">17 · 12 · 2026</p>
            </div>
          </div>

          {/* 3. Front Envelope Pocket (Left, Right, Bottom Triangular Flaps) */}
          <div className="absolute inset-0 z-20 rounded-2xl overflow-hidden pointer-events-none">
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-md"
            >
              <polygon points="0,0 205,155 0,300" fill="#7B111E" />
              <polygon points="400,0 195,155 400,300" fill="#6B0E19" />
              <polygon points="0,300 200,132 400,300" fill="#8C1524" />
              <polyline
                points="0,300 200,132 400,300"
                fill="none"
                stroke="#C8A97E"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
            </svg>

            {/* Personalized Guest Address Plaque on Front Pocket (Spacious padding & line spacing) */}
            <div className="absolute inset-x-4 sm:inset-x-5 bottom-4 sm:bottom-5 text-center">
              <div className="bg-[#24060A]/60 backdrop-blur-sm border border-[#E5D1B0]/40 rounded-2xl px-4 py-3.5 sm:py-4 space-y-1.5 shadow-inner">
                {isBrideParents && (
                  <p className="text-xs sm:text-[13px] text-[#E5D1B0] font-medium tracking-wide truncate">
                    Ông {weddingData.brideParents.father} &amp; Bà {weddingData.brideParents.mother}
                  </p>
                )}
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#F5B7B7]">
                  {salutation || 'Trân trọng kính mời'}
                </p>
                <p className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#FAF6F2] pt-0.5 truncate">
                  {guestName || 'Những Người Thương Yêu'}
                </p>
              </div>
            </div>
          </div>

          {/* 4. Top Triangular Envelope Flap (Flips open upward in 3D) */}
          <div
            className={`absolute inset-x-0 top-0 h-[48%] origin-top transition-transform ease-in-out preserve-3d ${
              isOpening ? 'z-10' : 'z-30'
            }`}
            style={{
              transform: isOpening ? 'rotateX(175deg)' : 'rotateX(0deg)',
              transitionDuration: '650ms',
            }}
          >
            <svg
              viewBox="0 0 400 140"
              preserveAspectRatio="none"
              className="w-full h-full backface-hidden drop-shadow-[0_10px_16px_rgba(0,0,0,0.4)]"
            >
              <polygon points="0,0 400,0 200,135" fill="#991A2B" />
              <polyline
                points="0,0 200,135 400,0"
                fill="none"
                stroke="#C8A97E"
                strokeOpacity="0.8"
                strokeWidth="1.8"
              />
            </svg>

            <svg
              viewBox="0 0 400 140"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full backface-hidden"
              style={{ transform: 'rotateX(180deg)' }}
            >
              <polygon points="0,0 400,0 200,135" fill="#540A13" />
            </svg>
          </div>

          {/* 5. Center Wax Seal ("MỞ THIỆP") with Multi-Layer Pulse & Shimmer */}
          <div
            className={`absolute left-1/2 top-[41%] -translate-x-1/2 -translate-y-1/2 z-40 transition-all duration-300 ${
              isOpening ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'
            }`}
          >
            <div className="relative flex items-center justify-center animate-gentle-float">
              <span className="absolute w-24 h-24 rounded-full border border-[#E5D1B0]/65 animate-pulse-ring" />
              <span
                className="absolute w-28 h-28 rounded-full border border-[#F5B7B7]/35 animate-pulse-ring"
                style={{ animationDelay: '1.1s' }}
              />
              <span className="absolute w-20 h-20 rounded-full bg-[#E5D1B0]/25 blur-md animate-pulse" />
              <div className="relative overflow-hidden w-[78px] h-[78px] sm:w-[84px] sm:h-[84px] rounded-full bg-gradient-to-br from-[#C42539] via-[#7B111E] to-[#4A0810] shadow-[0_10px_30px_rgba(200,169,126,0.35),0_8px_24px_rgba(0,0,0,0.55)] group-hover:scale-110 active:scale-95 transition-transform duration-300 border-2 border-[#E5D1B0] flex flex-col items-center justify-center text-[#FAF6F2]">
                <Heart className="w-4 h-4 fill-[#FAF6F2] mb-1 animate-pulse" />
                <span className="text-[10px] tracking-[0.16em] uppercase font-semibold">
                  Mở Thiệp
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prompt */}
        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#E5D1B0] group-hover:text-white transition-colors">
            <span>Chạm để mở thiệp</span>
            <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
          </span>
        </div>
      </div>
    </div>
  );
};
