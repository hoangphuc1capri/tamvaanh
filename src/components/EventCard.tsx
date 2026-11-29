import React from 'react';
import { weddingData } from '../data/weddingInfo';
import { getGoogleCalendarUrl } from '../utils/calendar';
import { MapPin, CalendarPlus } from 'lucide-react';

const TimelineIcon: React.FC<{ type: 'bouquet' | 'rings' | 'cutlery' | 'disco' }> = ({ type }) => {
  if (type === 'bouquet') {
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M20 18c-3-4-7-4-8-1s2 6 8 7c6-1 9-4 8-7s-5-3-8 1Z" />
        <path d="M14 23l6 12 6-12M17 16c0-4 6-4 6 0" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'rings') {
    return (
      <svg viewBox="0 0 44 40" className="w-10 h-9 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="17" cy="24" r="8" />
        <circle cx="27" cy="24" r="8" />
        <path d="M22 10l2-3M17 11l-1-3M27 11l1-3" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'cutlery') {
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M14 8v10c0 2 2 3 2 3v11M11 8v6M17 8v6" strokeLinecap="round" />
        <path d="M26 8c2 0 3 3 3 6s-1 5-3 5v13" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9 text-[#7B111E]" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="20" cy="23" r="9" />
      <path d="M20 8v6M11 23h18M20 14c-3 3-3 15 0 18M20 14c3 3 3 15 0 18" strokeLinecap="round" />
    </svg>
  );
};

export const EventCard: React.FC = () => {
  const { event, couple, timeline } = weddingData;

  return (
    <section id="event-details" className="px-6 py-10 bg-white border-y border-[#E6DCD8]">
      {/* Couple Editorial Heading */}
      <div className="relative text-center py-4">
        <span className="absolute inset-0 flex items-center justify-center font-editorial text-7xl text-[#7B111E]/5 select-none pointer-events-none">
          &amp;
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#7B111E] tracking-[0.12em] uppercase leading-tight relative">
          {couple.groom.shortName}
          <br />
          {couple.bride.shortName}
        </h2>
        <div className="w-[1px] h-10 bg-[#7B111E]/30 mx-auto my-5" />
      </div>

      {/* Date & Venue Block */}
      <div className="text-center">
        <p className="text-xs tracking-[0.25em] uppercase text-[#7B111E] font-semibold">
          {event.time}, {event.dayOfWeek}
        </p>

        <div className="flex items-center justify-center gap-3 my-3">
          <div className="border-y border-[#7B111E]/40 py-1 px-2 text-xs tracking-[0.2em] uppercase text-[#7B111E]">
            THÁNG {event.month}
          </div>
          <div className="font-editorial text-5xl text-[#7B111E] font-semibold leading-none px-1">
            {event.date}
          </div>
          <div className="border-y border-[#7B111E]/40 py-1 px-2 text-xs tracking-[0.2em] uppercase text-[#7B111E]">
            NĂM {event.year}
          </div>
        </div>

        <p className="text-xs italic text-[#6E5D5E]">{event.lunarDate}</p>

        <div className="mt-6 space-y-1">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E5D5E]">Tại địa điểm:</p>
          <h3 className="font-editorial text-2xl text-[#7B111E] font-semibold tracking-wide">
            {event.venueName}
          </h3>
          <p className="text-xs text-[#3D2E2E] max-w-xs mx-auto leading-relaxed">
            {event.address}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <a
            href={event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#7B111E]/40 text-[#7B111E] hover:bg-[#7B111E] hover:text-white text-[11px] tracking-[0.18em] uppercase font-semibold transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Xem Chỉ Đường</span>
          </a>

          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6F2] border border-[#E6DCD8] text-[#3D2E2E] hover:border-[#7B111E] text-[11px] tracking-[0.18em] uppercase font-semibold transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-[#7B111E]" />
            <span>Lưu Lịch</span>
          </a>
        </div>
      </div>

      {/* Curved S-Path Timeline */}
      <div className="mt-12 pt-8 border-t border-[#E6DCD8]">
        <h3 className="font-cursive text-5xl text-[#7B111E] text-center mb-6">Timeline</h3>

        <div className="relative max-w-[340px] mx-auto py-4">
          {/* Decorative S-Curve SVG */}
          <svg
            viewBox="0 0 220 340"
            className="w-48 mx-auto h-[320px] pointer-events-none"
            fill="none"
          >
            <path
              d="M 150 15 C 120 75, 45 95, 45 145 C 45 195, 165 205, 165 265 C 165 300, 120 325, 95 335"
              stroke="#7B111E"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <circle cx="143" cy="30" r="3" fill="#7B111E" />
            <circle cx="65" cy="115" r="3" fill="#7B111E" />
            <circle cx="96" cy="192" r="3" fill="#7B111E" />
            <circle cx="155" cy="285" r="3" fill="#7B111E" />
          </svg>

          {/* 4 Timeline Milestones positioned along curve */}
          <div className="absolute inset-0 flex flex-col justify-between py-2">
            {/* 1. Right */}
            <div className="flex items-center justify-end pr-3">
              <div className="text-center">
                <p className="text-xs font-semibold text-[#7B111E]">{timeline[0].time}</p>
                <p className="text-[11px] tracking-wider font-semibold text-[#2B1F20]">
                  {timeline[0].title}
                </p>
                <div className="flex justify-center mt-1">
                  <TimelineIcon type={timeline[0].icon} />
                </div>
              </div>
            </div>

            {/* 2. Right-center */}
            <div className="flex items-center justify-end pr-1">
              <div className="text-center">
                <p className="text-xs font-semibold text-[#7B111E]">{timeline[1].time}</p>
                <p className="text-[11px] tracking-wider font-semibold text-[#2B1F20]">
                  {timeline[1].title}
                </p>
                <div className="flex justify-center mt-1">
                  <TimelineIcon type={timeline[1].icon} />
                </div>
              </div>
            </div>

            {/* 3. Left */}
            <div className="flex items-center justify-start pl-2">
              <div className="text-center">
                <p className="text-xs font-semibold text-[#7B111E]">{timeline[2].time}</p>
                <p className="text-[11px] tracking-wider font-semibold text-[#2B1F20]">
                  {timeline[2].title}
                </p>
                <div className="flex justify-center mt-1">
                  <TimelineIcon type={timeline[2].icon} />
                </div>
              </div>
            </div>

            {/* 4. Center-right bottom */}
            <div className="flex items-center justify-center pl-16">
              <div className="text-center">
                <p className="text-xs font-semibold text-[#7B111E]">{timeline[3].time}</p>
                <p className="text-[11px] tracking-wider font-semibold text-[#2B1F20]">
                  {timeline[3].title}
                </p>
                <div className="flex justify-center mt-1">
                  <TimelineIcon type={timeline[3].icon} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
