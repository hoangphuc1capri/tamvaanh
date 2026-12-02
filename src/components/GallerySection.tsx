import React from 'react';
import { Heart } from 'lucide-react';

export const GallerySection: React.FC = () => {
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
              <p className="text-xs italic text-[#6E5D5E] text-center mt-3 leading-snug">
                A collection of memories we&apos;ve shared together
              </p>

              {/* Editorial Quote & Divider filling the left space */}
              <div className="mt-4 pt-3 border-t border-[#E6DCD8] text-center px-1">
                <Heart className="w-3.5 h-3.5 text-[#7B111E] fill-[#7B111E]/20 mx-auto mb-1.5" />
                <p className="font-editorial italic text-[13px] text-[#7B111E] leading-relaxed">
                  &ldquo;Every love story is beautiful, but ours is my favorite.&rdquo;
                </p>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#A98A6C] mt-1.5 font-semibold">
                  17 · 12 · 2026
                </p>
              </div>
            </div>

            {/* Featured Left Portrait Photo */}
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md border border-[#E6DCD8]">
              <img
                src="/photos/moments-forever.jpg"
                alt="Trọn Đời Gắn Kết"
                className="w-full h-full object-cover object-right-top"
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
              <div className="col-span-7 aspect-[3/3.6] rounded-xl overflow-hidden shadow-sm">
                <img
                  src="/photos/VHH_5910.jpg"
                  alt="Minh Tâm & Vân Anh"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="col-span-5 space-y-1.5">
                <p className="font-cursive text-lg text-[#7B111E] text-center">
                  Love you
                </p>
                <div className="aspect-[3/3.8] rounded-xl overflow-hidden shadow-sm">
                  <img
                    src="/photos/VHH_6308.jpg"
                    alt="Minh Tâm & Vân Anh"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="aspect-[4/4.6] rounded-2xl overflow-hidden shadow-md flex-1">
              <img
                src="/photos/VHH_6482.jpg"
                alt="Vũ điệu dưới màn lụa"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
