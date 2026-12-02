import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { getCoupleSelfTerm, getCoupleWeTerm } from '../utils/storage';

interface FooterProps {
  pronoun: string;
  selfPronoun?: string;
  isBrideParents?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  pronoun,
  selfPronoun,
  isBrideParents = false,
}) => {
  const p = pronoun || (isBrideParents ? 'Quý khách' : 'bạn');

  return (
    <footer className="relative overflow-hidden bg-[#1B090D] text-[#FAF6F2]">
      <div className="relative aspect-[3/3.4] w-full">
        <img
          src="/photos/VHH_6702.jpg"
          alt="Thank you"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#140609]/90 via-[#140609]/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-6 px-6 text-center">
          <p className="text-sm sm:text-[15px] text-[#FAF6F2]/95 leading-relaxed max-w-sm mx-auto">
            {isBrideParents ? (
              <>
                Gia đình Ông {weddingData.brideParents.father} &amp; Bà {weddingData.brideParents.mother} rất hân hạnh được đón tiếp <strong>{p}</strong> đến chung vui trong ngày trọng đại của hai cháu. Sự hiện diện của <strong>{p}</strong> là niềm vinh hạnh lớn cho gia đình chúng tôi!
              </>
            ) : (
              <>
                Hẹn gặp <strong>{p}</strong> trong ngày đặc biệt nhất của {getCoupleWeTerm(p, selfPronoun)}. Sẽ thật hạnh phúc khi có <strong>{p}</strong> ở đó, cùng sẻ chia niềm vui và chứng kiến khoảnh khắc ý nghĩa này của {getCoupleSelfTerm(p, selfPronoun)}.
              </>
            )}
          </p>

          <p className="font-cursive text-5xl text-[#FAF6F2] mt-3">Thank you!</p>

          <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-center gap-3 text-[10px] tracking-[0.2em] uppercase text-white/55">
            <span>{weddingData.hashtag}</span>
            <span>·</span>
            <a href="/admin" className="hover:text-[#F5B7B7] transition-colors">
              Quản Trị
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
