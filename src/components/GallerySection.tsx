import React, { useState } from 'react';
import { weddingData } from '../data/weddingInfo';
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react';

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
      {/* Asymmetric Editorial Collage ("OUR Moments") */}
      <div className="grid grid-cols-12 gap-2.5 items-start">
        {/* Top Row: Forever + Photo 1 + Photo 2 + Love you */}
        <div className="col-span-5 pt-6">
          <p className="font-cursive text-xl text-[#7B111E] text-center mb-3">Forever</p>
          <div className="bg-white rounded-2xl p-3 border border-[#E6DCD8] shadow-sm text-center">
            <div className="font-editorial text-2xl tracking-wider text-[#7B111E] uppercase leading-none">
              OUR
            </div>
            <div className="font-cursive text-4xl text-[#7B111E] -mt-2">Moments</div>
          </div>
          <p className="text-[11px] italic text-[#6E5D5E] text-center mt-3 leading-snug">
            A collection of memories we&apos;ve shared together
          </p>
        </div>

        <div className="col-span-7 space-y-2.5">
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
              <p className="font-cursive text-lg text-[#7B111E] text-center">Love you</p>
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
            className="aspect-[4/4.6] rounded-2xl overflow-hidden shadow-md cursor-pointer"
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
            className="absolute left-3 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-md w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].title}
              className="max-h-[74vh] w-auto rounded-2xl shadow-2xl object-contain"
            />
            <div className="text-center mt-4 text-[#FAF6F2]">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#E5D1B0]">
                {photos[selectedIndex].tag} · {selectedIndex + 1} / {photos.length}
              </p>
              <h4 className="font-editorial text-2xl mt-1">{photos[selectedIndex].title}</h4>
              <p className="text-xs text-white/75 mt-1">{photos[selectedIndex].caption}</p>
            </div>
          </div>

          <button
            onClick={showNext}
            className="absolute right-3 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
