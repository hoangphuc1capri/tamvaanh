import React, { useState, useEffect } from 'react';
import { Guest } from './types';
import { weddingData } from './data/weddingInfo';
import { fetchGuests } from './utils/api';
import { getStoredGuests } from './utils/storage';
import { EnvelopeModal } from './components/EnvelopeModal';
import { AudioPlayer } from './components/AudioPlayer';
import { AutoScrollControl } from './components/AutoScrollControl';
import { HeroSection } from './components/HeroSection';
import { EventCard, TimelineSection } from './components/EventCard';
import { DressCodeSection } from './components/DressCodeSection';
import { LoveStory3D } from './components/LoveStory3D';
import { DateCalendarSection } from './components/DateCalendarSection';
import { GallerySection } from './components/GallerySection';
import { WishesSection } from './components/WishesSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { AdminLogin } from './components/Admin/AdminLogin';
import { Mail, CalendarHeart, MapPin, Sparkles, Images, MessageSquareHeart } from 'lucide-react';
import { applySeoMeta } from './utils/seo';

function getCountdown(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [isBrideParentsRoute, setIsBrideParentsRoute] = useState(false);

  const [currentGuest, setCurrentGuest] = useState<Guest | null>(null);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [autoPlayMusic, setAutoPlayMusic] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdown(weddingData.event.timestamp));

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(weddingData.event.timestamp));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const pathname = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);

    if (pathname.includes('/admin') || hash === '#admin' || params.get('admin') === 'true') {
      setIsAdminView(true);
      const isAuth = sessionStorage.getItem('tamvaanh_admin_auth') === 'true';
      setIsAdminAuth(isAuth);
      return;
    }

    if (pathname.includes('/nha-gai') || params.get('side') === 'bride') {
      setIsBrideParentsRoute(true);
    }

    const toSlug = params.get('to');
    const urlPronoun = params.get('p');
    const urlSelfPronoun = params.get('s');

    if (toSlug) {
      const localGuests = getStoredGuests();
      const localFound = localGuests.find((g) => g.slug === toSlug);
      if (localFound) {
        setCurrentGuest({
          ...localFound,
          pronoun: urlPronoun || localFound.pronoun || 'bạn',
          selfPronoun: urlSelfPronoun || localFound.selfPronoun,
        });
      } else {
        const displayName = decodeURIComponent(toSlug).replace(/-/g, ' ');
        setCurrentGuest({
          id: 'temp',
          name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
          salutation: 'Gửi',
          pronoun: urlPronoun || 'bạn',
          selfPronoun: urlSelfPronoun || undefined,
          group: 'Khách quý',
          slug: toSlug,
          createdAt: Date.now(),
        });
      }

      fetchGuests().then((dbGuests) => {
        const dbFound = dbGuests.find((g) => g.slug === toSlug);
        if (dbFound) {
          setCurrentGuest({
            ...dbFound,
            pronoun: urlPronoun || dbFound.pronoun || 'bạn',
            selfPronoun: urlSelfPronoun || dbFound.selfPronoun,
          });
        }
      });
    }
  }, []);

  const isBrideParents = isBrideParentsRoute || currentGuest?.side === 'bride';

  useEffect(() => {
    if (isAdminView) {
      applySeoMeta({
        title: 'Quản Trị Thiệp Cưới | Minh Tâm & Vân Anh',
        description:
          'Trang quản lý danh sách khách mời, tạo link thiệp mời cá nhân hóa và theo dõi lời chúc ngày cưới của Minh Tâm & Vân Anh.',
        robots: 'noindex, nofollow',
        image: '/og-image.jpg',
      });
    } else if (isBrideParents) {
      const baseTitle = currentGuest?.name
        ? `Thiệp Mời Thành Hôn ${currentGuest.salutation || 'Kính gửi'} ${currentGuest.name} | Vân Anh & Minh Tâm`
        : 'Thiệp Mời Thành Hôn | Vân Anh & Minh Tâm — 17.12.2026';
      applySeoMeta({
        title: baseTitle,
        description: `Gia đình Ông ${weddingData.brideParents.father} & Bà ${weddingData.brideParents.mother} trân trọng kính mời ${currentGuest?.name || 'Quý khách'} đến dự lễ Thành Hôn của hai cháu Vân Anh & Minh Tâm — 11:00, Thứ Năm · 17.12.2026.`,
        robots: 'index, follow',
        image: '/og-image.jpg',
      });
    } else if (currentGuest?.name) {
      const guestTitle = `Thiệp Cưới ${currentGuest.salutation || 'Gửi'} ${currentGuest.name} | Minh Tâm & Vân Anh — 17.12.2026`;
      applySeoMeta({
        title: guestTitle,
        description: `Trân trọng kính mời ${currentGuest.name} đến chung vui tại lễ thành hôn của Minh Tâm & Vân Anh — 11:00, Thứ Năm · 17 Tháng 12, 2026.`,
        robots: 'index, follow',
        image: '/og-image.jpg',
      });
    } else {
      applySeoMeta({
        title: 'Thiệp Cưới | Minh Tâm & Vân Anh — 17.12.2026',
        description:
          'Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi tại lễ thành hôn của Minh Tâm & Vân Anh — 11:00, Thứ Năm · 17 Tháng 12, 2026.',
        robots: 'index, follow',
        image: '/og-image.jpg',
      });
    }
  }, [currentGuest, isAdminView, isBrideParents]);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setAutoPlayMusic(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('tamvaanh_admin_auth');
    setIsAdminAuth(false);
    setIsAdminView(false);
    window.location.href = '/';
  };

  if (isAdminView) {
    if (!isAdminAuth) {
      return (
        <AdminLogin
          onSuccess={() => setIsAdminAuth(true)}
          onBackToHome={() => {
            setIsAdminView(false);
            window.location.href = '/';
          }}
        />
      );
    }
    return (
      <AdminDashboard
        onBackToInvitation={() => {
          setIsAdminView(false);
          window.location.href = '/';
        }}
        onLogout={handleLogout}
      />
    );
  }

  const pronoun = currentGuest?.pronoun || (isBrideParents ? 'Quý khách' : 'bạn');
  const selfPronoun = currentGuest?.selfPronoun;

  return (
    <div className="min-h-screen bg-[#EFEAE6] lg:bg-[#1B090D] sm:py-6 lg:py-8 relative">
      {/* Desktop Ambient Velvet & Blurred Portrait Backdrop */}
      <div className="hidden lg:block fixed inset-0 pointer-events-none overflow-hidden">
        <img
          src={isBrideParents ? '/photos/nha-gai-cover.jpg' : '/photos/VHH_6526.jpg'}
          alt=""
          className="w-full h-full object-cover opacity-20 blur-2xl scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B090D]/90 via-[#2A0A0F]/85 to-[#140508]/95" />
      </div>

      {/* Desktop Left Flanking Panel: Couple & Live Countdown */}
      <aside className="hidden xl:flex fixed left-8 2xl:left-16 top-1/2 -translate-y-1/2 z-20 flex-col items-start w-60 text-[#FAF6F2] pointer-events-none select-none">
        <div className="font-editorial text-4xl text-[#E5D1B0] leading-none mb-2">
          T<span className="italic text-2xl text-[#C8A97E] mx-0.5">&amp;</span>A
        </div>
        <p className="text-[10px] tracking-[0.28em] uppercase text-[#F5B7B7] font-semibold">
          {isBrideParents ? 'Thiệp Mời Thành Hôn' : 'Save The Date'}
        </p>
        <h2 className="font-editorial text-2xl text-white mt-1">
          {isBrideParents
            ? `${weddingData.couple.bride.shortName} & ${weddingData.couple.groom.shortName}`
            : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName}`}
        </h2>
        {isBrideParents && (
          <p className="text-[11px] text-[#FAF6F2]/80 mt-0.5">
            Ông {weddingData.brideParents.father} &amp; Bà {weddingData.brideParents.mother}
          </p>
        )}
        <p className="text-xs tracking-[0.22em] text-[#E5D1B0]/90 mt-1">
          17 · 12 · 2026 · 11:00
        </p>

        <div className="w-10 h-[1px] bg-[#C8A97E]/40 my-5" />

        <p className="text-[10px] tracking-[0.22em] uppercase text-[#E5D1B0]/80 mb-2.5">
          Đếm Ngược Ngày Chung Đôi
        </p>
        <div className="grid grid-cols-4 gap-2 w-full">
          {[
            { val: countdown.days, label: 'Ngày' },
            { val: countdown.hours, label: 'Giờ' },
            { val: countdown.minutes, label: 'Phút' },
            { val: countdown.seconds, label: 'Giây' },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl py-2 text-center"
            >
              <div className="font-editorial text-xl font-semibold text-white leading-none">
                {String(item.val).padStart(2, '0')}
              </div>
              <div className="text-[9px] uppercase tracking-wider text-[#E5D1B0] mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Desktop Right Flanking Panel: Quick Navigation */}
      <aside className="hidden xl:flex fixed right-8 2xl:right-16 top-1/2 -translate-y-1/2 z-20 flex-col items-end w-52 text-[#FAF6F2]">
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 w-full space-y-1.5">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#E5D1B0] font-semibold mb-2.5 px-2">
            Mục Lục Thiệp
          </p>
          {[
            { href: '#event-details', label: 'Sự Kiện & Timeline', icon: MapPin },
            {
              href: isBrideParents ? '#wedding-date' : '#story-3d',
              label: isBrideParents ? 'Ngày Trọng Đại' : '3D Love Chapters',
              icon: Sparkles,
            },
            { href: '#lookbook', label: 'Our Moments', icon: Images },
            { href: '#rsvp-wishes', label: 'Xác Nhận & Lời Chúc', icon: MessageSquareHeart },
          ].map((nav) => {
            const Icon = nav.icon;
            return (
              <a
                key={nav.href}
                href={nav.href}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-[#FAF6F2]/85 hover:bg-white/15 hover:text-white transition-colors"
              >
                <Icon className="w-3.5 h-3.5 text-[#E5D1B0] shrink-0" />
                <span>{nav.label}</span>
              </a>
            );
          })}
          <div className="pt-2 mt-2 border-t border-white/15">
            <button
              onClick={() => setIsEnvelopeOpen(false)}
              className="w-full py-2 px-3 rounded-xl bg-[#7B111E] hover:bg-[#9C1A2B] text-white text-[10px] tracking-[0.18em] uppercase font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <CalendarHeart className="w-3.5 h-3.5" />
              <span>Mở Lại Thiệp</span>
            </button>
          </div>
        </div>
      </aside>

      <AudioPlayer autoPlayTrigger={autoPlayMusic} isBrideParents={isBrideParents} />
      <AutoScrollControl active={isEnvelopeOpen} />

      {!isEnvelopeOpen && (
        <EnvelopeModal
          guestName={currentGuest?.name}
          salutation={currentGuest?.salutation}
          isBrideParents={isBrideParents}
          onStartOpen={() => setAutoPlayMusic(true)}
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* Centered Editorial Card Shell (Exact Mobile Layout Framed Elegantly on Desktop) */}
      <div className="max-w-[460px] mx-auto bg-[#FAF6F2] sm:rounded-[32px] sm:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:border sm:border-[#C8A97E]/35 overflow-hidden relative z-10">
        {/* Compact Sticky Header */}
        <header className="sticky top-0 z-30 bg-[#FAF6F2]/90 backdrop-blur-md border-b border-[#E6DCD8] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-editorial italic text-lg text-[#7B111E] font-semibold shrink-0">
              {weddingData.monogram}
            </span>
            <span className="text-[11px] tracking-[0.15em] uppercase text-[#2B1F20] font-medium truncate">
              {isBrideParents
                ? `${weddingData.couple.bride.shortName} & ${weddingData.couple.groom.shortName}`
                : `${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName}`}
            </span>
          </div>

          <button
            onClick={() => setIsEnvelopeOpen(false)}
            className="px-3 py-1 rounded-full bg-white border border-[#E6DCD8] text-[#7B111E] text-[10px] tracking-[0.15em] uppercase flex items-center gap-1.5 hover:bg-[#7B111E] hover:text-white transition-colors shrink-0"
          >
            <Mail className="w-3 h-3" />
            <span>Mở Lại Thiệp</span>
          </button>
        </header>

        <HeroSection
          guestName={currentGuest?.name}
          salutation={currentGuest?.salutation}
          pronoun={pronoun}
          selfPronoun={selfPronoun}
          isBrideParents={isBrideParents}
        />

        <EventCard isBrideParents={isBrideParents} showTimeline={!isBrideParents} />

        {!isBrideParents && <DressCodeSection pronoun={pronoun} selfPronoun={selfPronoun} />}

        {isBrideParents ? (
          <>
            <DateCalendarSection
              id="wedding-date"
              className="bg-[#FAF6F2] py-10 border-t border-[#E6DCD8]"
            />
            <section className="px-6 py-10 bg-white border-t border-[#E6DCD8]">
              <TimelineSection />
            </section>
          </>
        ) : (
          <LoveStory3D />
        )}

        <GallerySection />

        <WishesSection
          initialGuestName={currentGuest?.name}
          pronoun={pronoun}
          selfPronoun={selfPronoun}
          isBrideParents={isBrideParents}
        />

        <Footer pronoun={pronoun} selfPronoun={selfPronoun} isBrideParents={isBrideParents} />
      </div>
    </div>
  );
};

export default App;
