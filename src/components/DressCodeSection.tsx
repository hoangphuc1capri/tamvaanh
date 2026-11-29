import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export const DressCodeSection: React.FC = () => {
  return (
    <section className="py-8 px-6 bg-[#FAF6F2] text-center">
      <div className="max-w-sm mx-auto bg-white rounded-3xl border border-[#E6DCD8] p-5 shadow-sm">
        <h2 className="font-cursive text-4xl text-[#7B111E] mb-1">Dresscode</h2>
        <div className="flex items-center justify-center gap-1.5 my-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
          <p className="font-editorial text-xl font-semibold text-[#2B1F20]">
            Trang Phục Tự Do &amp; Rạng Rỡ
          </p>
          <Heart className="w-3.5 h-3.5 text-[#7B111E] fill-[#7B111E]" />
        </div>
        <p className="text-xs text-[#6E5D5E] mt-2 leading-relaxed">
          Tụi mình không quy định màu sắc trang phục. Bạn chỉ cần diện bộ đồ cảm thấy tự tin, thoải mái nhất và mang theo nụ cười rạng rỡ đến chung vui cùng chúng mình nhé!
        </p>
      </div>
    </section>
  );
};
