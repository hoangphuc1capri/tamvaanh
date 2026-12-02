import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { getGoogleCalendarUrl } from '../utils/calendar';
import { MapPin, CalendarPlus, Sparkles } from 'lucide-react';

const TimelineIcon: React.FC<{ type: 'tea' | 'music' | 'rings' | 'feast' }> = ({ type }) => {
  if (type === 'tea') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    );
  }
  if (type === 'music') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    );
  }
  if (type === 'rings') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="14" r="5" />
        <circle cx="15" cy="14" r="5" />
        <path d="M12 4l1.5-2M9 4.5l-1-2M15 4.5l1-2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 22h8M12 15v7M8 2h8l1 6a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4Z" />
    </svg>
  );
};

interface EventCardProps {
  isBrideParents?: boolean;
  showTimeline?: boolean;
}

export const TimelineSection: React.FC = () => {
  const { schedule } = weddingData;

  return (
    <div>
      <div className="text-center mb-6">
        <h3 className="font-cursive text-5xl text-[#7B111E]">Timeline</h3>
        <div className="flex items-center justify-center gap-1.5 mt-1">
          <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
          <p className="text-xs uppercase tracking-[0.24em] text-[#A98A6C] font-semibold">
            Chương Trình Lễ Cưới
          </p>
          <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
        </div>
      </div>

      <div className="space-y-4 max-w-[380px] mx-auto">
        {schedule.map((day, dIdx) => (
          <div
            key={dIdx}
            className={`rounded-3xl p-5 border transition-all ${day.isMainDay
              ? 'bg-gradient-to-b from-white via-[#FAF6F2] to-white border-[#C8A97E]/70 shadow-sm ring-1 ring-[#C8A97E]/25'
              : 'bg-[#FAF6F2]/80 border-[#E6DCD8]'
              }`}
          >
            {/* Day Header */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E6DCD8]">
              <div>
                <span
                  className={`text-xs uppercase tracking-[0.16em] font-semibold ${day.isMainDay ? 'text-[#7B111E]' : 'text-[#6E5D5E]'
                    }`}
                >
                  {day.dayOfWeek}
                </span>
                <h4 className="font-editorial text-xl font-semibold text-[#2B1F20]">
                  {day.dayLabel}
                </h4>
              </div>
              {day.isMainDay && (
                <span className="px-3 py-1 rounded-full bg-[#7B111E] text-white text-[11px] tracking-wider uppercase font-semibold shadow-xs">
                  Tiệc Chính
                </span>
              )}
            </div>

            {/* Day Timeline Events */}
            <div className="space-y-4 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-[#7B111E]/30 before:via-[#C8A97E]/50 before:to-[#7B111E]/30">
              {day.events.map((evt, eIdx) => (
                <div key={eIdx} className="relative flex items-start gap-3.5">
                  {/* Icon Node */}
                  <div className="relative z-10 w-9 h-9 rounded-full bg-white border border-[#C8A97E] shadow-xs flex items-center justify-center shrink-0">
                    <TimelineIcon type={evt.icon} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-0.5 min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-editorial text-lg font-bold text-[#7B111E] shrink-0">
                        {evt.time}
                      </span>
                      <h5 className="font-editorial text-lg font-semibold text-[#2B1F20] truncate">
                        {evt.title}
                      </h5>
                    </div>
                    <p className="text-[13px] text-[#6E5D5E] mt-0.5 leading-snug">
                      {evt.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const EventCard: React.FC<EventCardProps> = ({
  isBrideParents = false,
  showTimeline = true,
}) => {
  const { event, couple, brideParents, groomParents } = weddingData;

  return (
    <section id="event-details" className="px-5 py-10 bg-white border-y border-[#E6DCD8]">
      {isBrideParents && (
        <div className="mb-8 pb-7 border-b border-[#E6DCD8]">
          <div className="text-center mb-5">

            <h3 className="font-editorial text-[26px] sm:text-3xl text-[#7B111E] font-semibold mt-1">
              Đại Diện Hai Bên Gia Đình
            </h3>
            <div className="w-8 h-[1px] bg-[#C8A97E] mx-auto my-2.5" />
            <p className="text-[14px] italic text-[#6E5D5E] max-w-sm mx-auto leading-relaxed">
              &ldquo;Hôn nhân đơm hoa từ tình yêu lứa đôi và kết trái bằng sự gắn bó, đồng lòng vun đắp của hai gia đình.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            {/* Nhà Gái Card */}
            <div className="bg-[#FAF6F2]/60 rounded-2xl px-2 py-3.5 sm:p-3.5 border border-[#7B111E]/55 text-center shadow-xs flex flex-col items-center min-w-0">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C8A97E] shadow-sm mb-3">
                <img
                  src={couple.bride.avatar}
                  alt={couple.bride.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="text-[clamp(9px,2.4vw,11px)] tracking-[0.14em] uppercase text-[#2B1F20] font-semibold whitespace-nowrap">
                {brideParents.familyTitle}
              </p>
              <div className="text-[clamp(9px,2.45vw,12px)] text-[#3D2E2E] mt-1.5 space-y-1 leading-snug w-full">
                <p className="whitespace-nowrap">Thân Phụ: {brideParents.father}</p>
                <p className="whitespace-nowrap">Thân Mẫu: {brideParents.mother}</p>
              </div>
              <div className="w-6 h-[1px] bg-[#E6DCD8] my-2.5" />
              <p className="text-[clamp(9px,2.4vw,11px)] tracking-[0.16em] uppercase text-[#6E5D5E] whitespace-nowrap">
                Cô Dâu
              </p>
              <p className="font-editorial text-[clamp(14px,3.8vw,19px)] text-[#7B111E] font-semibold mt-0.5 leading-tight whitespace-nowrap">
                {couple.bride.name}
              </p>
            </div>

            {/* Nhà Trai Card */}
            <div className="bg-[#FAF6F2]/40 rounded-2xl px-2 py-3.5 sm:p-3.5 border border-[#E6DCD8] text-center shadow-xs flex flex-col items-center min-w-0">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#E6DCD8] shadow-sm mb-3">
                <img
                  src={couple.groom.avatar}
                  alt={couple.groom.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="text-[clamp(9px,2.4vw,11px)] tracking-[0.14em] uppercase text-[#2B1F20] font-semibold whitespace-nowrap">
                {groomParents.familyTitle}
              </p>
              <div className="text-[clamp(9px,2.45vw,12px)] text-[#3D2E2E] mt-1.5 space-y-1 leading-snug w-full">
                <p className="whitespace-nowrap">Thân Phụ: {groomParents.father}</p>
                <p className="whitespace-nowrap">Thân Mẫu: {groomParents.mother}</p>
              </div>
              <div className="w-6 h-[1px] bg-[#E6DCD8] my-2.5" />
              <p className="text-[clamp(9px,2.4vw,11px)] tracking-[0.16em] uppercase text-[#6E5D5E] whitespace-nowrap">
                Chú Rể
              </p>
              <p className="font-editorial text-[clamp(14px,3.8vw,19px)] text-[#7B111E] font-semibold mt-0.5 leading-tight whitespace-nowrap">
                {couple.groom.name}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Couple Editorial Heading */}
      <div className="relative text-center py-4">
        <span className="absolute inset-0 flex items-center justify-center font-editorial text-7xl text-[#7B111E]/5 select-none pointer-events-none">
          &amp;
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#7B111E] tracking-[0.12em] uppercase leading-tight relative">
          {isBrideParents ? (
            <>
              {couple.bride.shortName}
              <br />
              {couple.groom.shortName}
            </>
          ) : (
            <>
              {couple.groom.shortName}
              <br />
              {couple.bride.shortName}
            </>
          )}
        </h2>
        <div className="w-[1px] h-10 bg-[#7B111E]/30 mx-auto my-5" />
      </div>

      {/* Date & Venue Block */}
      <div className="text-center">
        <p className="text-sm tracking-[0.22em] uppercase text-[#7B111E] font-semibold">
          {event.time}, {event.dayOfWeek}
        </p>

        <div className="flex items-center justify-center gap-3 my-3">
          <div className="border-y border-[#7B111E]/40 py-1 px-2.5 text-sm tracking-[0.18em] uppercase text-[#7B111E]">
            THÁNG {event.month}
          </div>
          <div className="font-editorial text-6xl text-[#7B111E] font-semibold leading-none px-1">
            {event.date}
          </div>
          <div className="border-y border-[#7B111E]/40 py-1 px-2.5 text-sm tracking-[0.18em] uppercase text-[#7B111E]">
            NĂM {event.year}
          </div>
        </div>

        <p className="text-sm italic text-[#6E5D5E]">{event.lunarDate}</p>

        <div className="mt-6 space-y-1.5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#6E5D5E]">Tại địa điểm:</p>
          <h3 className="font-editorial text-3xl text-[#7B111E] font-semibold tracking-wide">
            {event.venueName}
          </h3>
          <p className="text-sm text-[#3D2E2E] max-w-xs mx-auto leading-relaxed font-medium">
            {event.address}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <a
            href={event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#7B111E]/40 text-[#7B111E] hover:bg-[#7B111E] hover:text-white text-xs tracking-[0.16em] uppercase font-semibold transition-colors"
          >
            <MapPin className="w-4 h-4" />
            <span>Xem Chỉ Đường</span>
          </a>

          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF6F2] border border-[#E6DCD8] text-[#3D2E2E] hover:border-[#7B111E] text-xs tracking-[0.16em] uppercase font-semibold transition-colors"
          >
            <CalendarPlus className="w-4 h-4 text-[#7B111E]" />
            <span>Lưu Lịch</span>
          </a>
        </div>
      </div>

      {/* Wedding Timeline Section */}
      {showTimeline && (
        <div className="mt-12 pt-8 border-t border-[#E6DCD8]">
          <TimelineSection />
        </div>
      )}
    </section>
  );
};
