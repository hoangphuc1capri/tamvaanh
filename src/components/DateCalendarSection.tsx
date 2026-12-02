import React from 'react';
import { Heart } from 'lucide-react';

const DEC_2026_DAYS = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, null, null, null,
];

interface DateCalendarSectionProps {
  id?: string;
  className?: string;
}

export const DateCalendarSection: React.FC<DateCalendarSectionProps> = ({
  id,
  className = 'bg-[#FAF6F2] pt-2 pb-10',
}) => {
  return (
    <div id={id} className={className}>
      {/* Three-Panel Photo Triptych with 17 · 12 · 26 Overlay */}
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

      {/* December 2026 Calendar with Heart on 17 */}
      <div className="px-6 text-center">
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
    </div>
  );
};
