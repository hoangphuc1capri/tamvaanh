import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { getCoupleSelfTerm, getCoupleWeTerm, capitalizeFirst } from '../utils/storage';
import { DateCalendarSection } from './DateCalendarSection';

interface HeroSectionProps {
  guestName?: string;
  salutation?: string;
  pronoun: string;
  selfPronoun?: string;
  isBrideParents?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  guestName,
  salutation,
  pronoun,
  selfPronoun,
  isBrideParents = false,
}) => {
  const p = pronoun || (isBrideParents ? 'Quý khách' : 'bạn');
  const we = getCoupleWeTerm(p, selfPronoun);
  const We = capitalizeFirst(we);
  const greeting = guestName
    ? `${salutation || (isBrideParents ? 'Kính gửi' : 'Gửi')} ${guestName},`
    : isBrideParents
      ? 'Kính gửi Quý Khách,'
      : 'Gửi những người thương yêu,';

  return (
    <section className="bg-[#FAF6F2]">
      {/* 1. Full-Bleed SAVE THE DATE Cover */}
      <div className="relative w-full aspect-[3/4.2] overflow-hidden bg-[#9DA3A8]">
        <img
          src={isBrideParents ? '/photos/nha-gai-cover.jpg' : '/photos/VHH_6526.jpg'}
          alt="Minh Tâm & Vân Anh Save The Date"
          className={`w-full h-full object-cover ${isBrideParents ? 'object-top' : 'object-center'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1415]/80 via-[#1E1415]/15 to-transparent" />

        <div className="absolute inset-x-0 bottom-7 px-6 text-center text-[#FAF6F2]">
          <div className="font-editorial text-5xl sm:text-6xl leading-[0.88] tracking-wide font-light">
            SAVE
          </div>
          <div className="font-cursive text-4xl sm:text-5xl text-[#F5B7B7] -my-2">
            the
          </div>
          <div className="font-editorial text-5xl sm:text-6xl leading-[0.9] tracking-wide font-light">
            DATE
          </div>
          <p className="mt-3 text-sm tracking-[0.28em] uppercase text-[#FAF6F2]/95 font-medium">
            {isBrideParents
              ? `${weddingData.couple.bride.shortName} & ${weddingData.couple.groom.shortName}`
              : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName}`}
          </p>
        </div>
      </div>

      {/* 2. Monogram & Personalized Invitation Letter */}
      <div className="px-5 sm:px-6 pt-10 pb-8 text-center">
        {/* Overlapping Editorial Monogram */}
        <div className="relative inline-flex items-center justify-center mb-5 select-none">
          <span className="font-editorial text-5xl text-[#7B111E] -mr-2">T</span>
          <span className="font-cursive text-3xl text-[#A98A6C] z-10 translate-y-2">&amp;</span>
          <span className="font-editorial text-5xl text-[#7B111E] -ml-2 translate-y-3">A</span>
        </div>

        <p className="text-xs uppercase tracking-[0.24em] text-[#7B111E] font-semibold mb-4">
          {isBrideParents
            ? 'Thiệp Mời Thành Hôn'
            : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName} · Wedding Letter`}
        </p>

        {/* Personalized Letter */}
        <div className="bg-white rounded-3xl border border-[#E6DCD8] p-5 sm:p-6 shadow-sm text-left text-[15px] sm:text-base text-[#3D2E2E] leading-[1.75] space-y-3.5">
          <p className="font-editorial text-2xl text-[#7B111E] font-semibold">
            {greeting}
          </p>
          {isBrideParents ? (
            <>
              <p>
                Gia đình chúng tôi vô cùng vui mừng và hạnh phúc trân trọng báo tin lễ thành hôn của hai cháu:
                <span className="block mt-1.5 font-editorial text-[clamp(13.5px,3.7vw,18px)] font-semibold text-[#7B111E] whitespace-nowrap">
                  {weddingData.couple.bride.name} &amp; {weddingData.couple.groom.name}
                </span>
              </p>
              <p>
                Trân trọng kính mời{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                cùng gia đình bớt chút thời gian quý báu đến dự bữa tiệc thân mật chung vui cùng gia đình chúng tôi nhân ngày trọng đại của hai cháu.
              </p>
              <p>
                Sự hiện diện và những lời chúc phúc tốt đẹp của{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                là niềm vinh hạnh lớn lao, góp phần làm cho ngày vui của gia đình chúng tôi và hai cháu thêm phần trọn vẹn, ấm áp. Gia đình chúng tôi rất hân hạnh được đón tiếp!
              </p>
            </>
          ) : (
            <>
              <p>
                Người ta thường nói 10 năm là một cột mốc dài, nhưng với {we}, 10 năm lại trôi qua thật nhanh vì luôn có nhau đồng hành. {We} đã cùng nhau đi qua những năm tháng tuổi trẻ, cùng trưởng thành, cùng chia sẻ mọi vui buồn.
              </p>
              <p>
                Sắp tới đây, câu chuyện của {we} sẽ chính thức bước sang một chương mới hạnh phúc hơn – chương của <strong>“Vợ và Chồng”</strong>. {We} tin rằng, đám cưới này không phải là cái kết, mà là điểm khởi đầu cho một hành trình trăm năm hạnh phúc phía trước.
              </p>
              <p>
                Sự hiện diện và những lời chúc phúc của{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                chính là mảnh ghép hoàn hảo nhất cho ngày vui của {we}. {We} sẽ thật hạnh phúc khi có{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                ở đó để cùng chia sẻ niềm vui và chứng kiến khoảnh khắc thiêng liêng này. Hẹn gặp{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                trong ngày đặc biệt nhất của {getCoupleSelfTerm(p, selfPronoun)} nhé!
              </p>
            </>
          )}
        </div>
      </div>

      {/* 3 & 4. Photo Triptych & December Calendar (Shown here for Couple version; moved below Dresscode for Nhà Gái) */}
      {!isBrideParents && <DateCalendarSection />}
    </section>
  );
};
