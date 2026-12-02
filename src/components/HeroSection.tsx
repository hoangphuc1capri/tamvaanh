import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { getCoupleSelfTerm } from '../utils/storage';
import { Heart } from 'lucide-react';

interface HeroSectionProps {
  guestName?: string;
  salutation?: string;
  pronoun: string;
  isBrideParents?: boolean;
}

const DEC_2026_DAYS = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, null, null, null,
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  guestName,
  salutation,
  pronoun,
  isBrideParents = false,
}) => {
  const p = pronoun || (isBrideParents ? 'Quý khách' : 'bạn');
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
          <p className="mt-3 text-xs tracking-[0.3em] uppercase text-[#FAF6F2]/90 font-medium">
            {isBrideParents
              ? `${weddingData.couple.bride.shortName} & ${weddingData.couple.groom.shortName}`
              : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName}`}
          </p>
          {isBrideParents && (
            <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-[#E5D1B0]">
              {weddingData.brideParents.familyTitle} · {weddingData.brideParents.ceremonyTitle}
            </p>
          )}
        </div>
      </div>

      {/* 2. Monogram & Personalized Invitation Letter */}
      <div className="px-6 pt-10 pb-8 text-center">
        {/* Overlapping Editorial Monogram */}
        <div className="relative inline-flex items-center justify-center mb-5 select-none">
          <span className="font-editorial text-5xl text-[#7B111E] -mr-2">T</span>
          <span className="font-cursive text-3xl text-[#A98A6C] z-10 translate-y-2">&amp;</span>
          <span className="font-editorial text-5xl text-[#7B111E] -ml-2 translate-y-3">A</span>
        </div>

        <p className="text-[11px] uppercase tracking-[0.24em] text-[#7B111E] font-semibold mb-4">
          {isBrideParents
            ? `Ông ${weddingData.brideParents.father} & Bà ${weddingData.brideParents.mother}`
            : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName} · Wedding Letter`}
        </p>

        {/* Personalized Letter */}
        <div className="bg-white rounded-3xl border border-[#E6DCD8] p-5 sm:p-6 shadow-sm text-left text-[13px] sm:text-sm text-[#3D2E2E] leading-relaxed space-y-3">
          <p className="font-editorial text-xl text-[#7B111E] font-semibold">
            {greeting}
          </p>
          {isBrideParents ? (
            <>
              <p>
                Gia đình chúng tôi vô cùng vui mừng và hạnh phúc trân trọng báo tin lễ thành hôn của hai cháu:
                <span className="block mt-1 font-editorial text-[16px] sm:text-[17px] font-semibold text-[#7B111E] whitespace-nowrap">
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
                Người ta thường nói 10 năm là một cột mốc dài, nhưng với chúng mình, 10 năm lại trôi qua thật nhanh vì luôn có nhau đồng hành. Chúng mình đã cùng nhau đi qua những năm tháng tuổi trẻ, cùng trưởng thành, cùng chia sẻ mọi vui buồn.
              </p>
              <p>
                Sắp tới đây, câu chuyện của chúng mình sẽ chính thức bước sang một chương mới hạnh phúc hơn – chương của <strong>“Vợ và Chồng”</strong>. Chúng mình tin rằng, đám cưới này không phải là cái kết, mà là điểm khởi đầu cho một hành trình trăm năm hạnh phúc phía trước.
              </p>
              <p>
                Sự hiện diện và những lời chúc phúc của{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                chính là mảnh ghép hoàn hảo nhất cho ngày vui của chúng mình. Chúng mình sẽ thật hạnh phúc khi có{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                ở đó để cùng chia sẻ niềm vui và chứng kiến khoảnh khắc thiêng liêng này. Hẹn gặp{' '}
                <strong className="text-[#7B111E] font-bold underline decoration-[#7B111E]/30 underline-offset-2">
                  {p}
                </strong>{' '}
                trong ngày đặc biệt nhất của {getCoupleSelfTerm(p)} nhé!
              </p>
            </>
          )}
        </div>
      </div>

      {/* 3. Three-Panel Photo Triptych with 17 · 12 · 26 Overlay */}
      <div className="px-4 pb-8">
        <div className="grid grid-cols-3 gap-2">
          {[
            { src: '/photos/VHH_5910.jpg', num: '17' },
            { src: '/photos/VHH_6165.jpg', num: '12' },
            { src: '/photos/VHH_6482.jpg', num: '26' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative aspect-[3/4.6] rounded-xl overflow-hidden bg-[#ECEEF0] shadow-sm"
            >
              <img
                src={item.src}
                alt={`Minh Tâm & Vân Anh ${item.num}`}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-2 inset-x-0 text-center font-editorial text-4xl sm:text-5xl text-white/90 font-light tracking-wider">
                {item.num}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. December 2026 Calendar with Heart on 17 */}
      <div className="px-6 pb-10 text-center">
        <h3 className="font-cursive text-4xl text-[#7B111E] mb-3">December</h3>
        <div className="max-w-[320px] mx-auto">
          <div className="grid grid-cols-7 gap-1 text-[10px] tracking-wider uppercase text-[#8C7A7B] font-semibold pb-2 border-b border-[#E6DCD8]">
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-2 gap-x-1 pt-3 text-xs text-[#3D2E2E]">
            {DEC_2026_DAYS.map((day, i) => {
              const isWeddingDay = day === 17;
              return (
                <div key={i} className="flex items-center justify-center h-7">
                  {day !== null &&
                    (isWeddingDay ? (
                      <div className="relative flex items-center justify-center w-7 h-7">
                        <Heart className="w-7 h-7 text-[#7B111E] fill-[#7B111E]" />
                        <span className="absolute text-[10px] font-bold text-white">17</span>
                      </div>
                    ) : (
                      <span>{day}</span>
                    ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
