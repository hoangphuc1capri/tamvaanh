import React, { useState } from 'react';
import { weddingData } from '../data/weddingInfo';
import { X, ChevronLeft, ChevronRight, Images, Heart } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const photos = weddingData.gallery;

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % photos.length);
  };

  return (
    <section id="lookbook" className="py-10 px-5 bg-[#FAF6F2]">
      <div>
        {/* Asymmetric Editorial Collage ("OUR Moments") */}
        <div className="grid grid-cols-12 gap-2.5 items-stretch">
          {/* Left Column: Title + Quote + Featured Portrait (balanced height) */}
          <div className="col-span-5 flex flex-col justify-between gap-3 pt-2">
            <div>
              <p className="font-cursive text-xl text-[#7B111E] text-center mb-2">
                Forever
              </p>
              <div className="bg-white rounded-2xl p-3 border border-[#E6DCD8] shadow-sm text-center">
                <div className="font-editorial text-2xl tracking-wider text-[#7B111E] uppercase leading-none">
                  OUR
                </div>
                <div className="font-cursive text-4xl text-[#7B111E] -mt-2">
                  Moments
                </div>
              </div>
              <p className="text-[11px] italic text-[#6E5D5E] text-center mt-3 leading-snug">
                A collection of memories we&apos;ve shared together
              </p>

              {/* Editorial Quote & Divider filling the left space */}
              <div className="mt-4 pt-3 border-t border-[#E6DCD8] text-center px-1">
                <Heart className="w-3.5 h-3.5 text-[#7B111E] fill-[#7B111E]/20 mx-auto mb-1.5" />
                <p className="font-editorial italic text-xs text-[#7B111E] leading-relaxed">
                  &ldquo;Every love story is beautiful, but ours is my favorite.&rdquo;
                </p>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#A98A6C] mt-1.5 font-semibold">
                  17 · 12 · 2026
                </p>
              </div>
            </div>

            {/* Featured Left Portrait Photo */}
            <div
              onClick={() => setSelectedIndex(11)}
              className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md cursor-pointer group border border-[#E6DCD8]"
            >
              <img
                src="/photos/VHH_5904.jpg"
                alt="Trọn Đời Gắn Kết"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B090D]/60 via-transparent to-transparent" />
              <span className="absolute bottom-2 inset-x-2 text-center text-[9px] tracking-[0.2em] uppercase text-[#FAF6F2]/95 font-medium">
                Forever Together
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Photo Grid */}
          <div className="col-span-7 flex flex-col gap-2.5">
            <div className="grid grid-cols-12 gap-2 items-end">
              <div
                onClick={() => setSelectedIndex(2)}
                className="col-span-7 aspect-[3/3.6] rounded-xl overflow-hidden shadow-sm cursor-pointer"
              >
                <img
                  src="/photos/VHH_6165.jpg"
                  alt="Minh Tâm & Vân Anh"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-5 space-y-1.5">
                <p className="font-cursive text-lg text-[#7B111E] text-center">
                  Love you
                </p>
                <div
                  onClick={() => setSelectedIndex(4)}
                  className="aspect-[3/3.8] rounded-xl overflow-hidden shadow-sm cursor-pointer"
                >
                  <img
                    src="/photos/VHH_6308.jpg"
                    alt="Minh Tâm & Vân Anh"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            <div
              onClick={() => setSelectedIndex(3)}
              className="aspect-[4/4.6] rounded-2xl overflow-hidden shadow-md cursor-pointer flex-1"
            >
              <img
                src="/photos/VHH_6482.jpg"
                alt="Vũ điệu dưới màn lụa"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* View All 12 Photos Trigger */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setSelectedIndex(0)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#7B111E]/35 bg-white hover:bg-[#7B111E] hover:text-white text-[#7B111E] text-xs tracking-[0.18em] uppercase font-semibold transition-colors shadow-sm"
          >
            <Images className="w-4 h-4" />
            <span>Xem Toàn Bộ Album ({photos.length} Ảnh)</span>
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && photos[selectedIndex] && (
        <div
          className="fixed inset-0 z-50 bg-[#1B090D]/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Đóng ảnh"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={showPrev}
            className="absolute left-3 sm:left-6 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-md md:max-w-2xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].title}
              className="max-h-[75vh] w-auto rounded-2xl shadow-2xl object-contain"
            />
            <div className="text-center mt-4 text-[#FAF6F2]">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#E5D1B0]">
                {photos[selectedIndex].tag} · {selectedIndex + 1} / {photos.length}
              </p>
              <h4 className="font-editorial text-2xl sm:text-3xl mt-1">{photos[selectedIndex].title}</h4>
              <p className="text-xs sm:text-sm text-white/75 mt-1">{photos[selectedIndex].caption}</p>
            </div>
          </div>

          <button
            onClick={showNext}
            className="absolute right-3 sm:right-6 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
