import React, { useState, useEffect } from 'react';
import { Guest } from './types';
import { weddingData } from './data/weddingInfo';
import { fetchGuests } from './utils/api';
import { getStoredGuests } from './utils/storage';
import { EnvelopeModal } from './components/EnvelopeModal';
import { AudioPlayer } from './components/AudioPlayer';
import { HeroSection } from './components/HeroSection';
import { EventCard } from './components/EventCard';
import { DressCodeSection } from './components/DressCodeSection';
import { LoveStory3D } from './components/LoveStory3D';
import { GallerySection } from './components/GallerySection';
import { WishesSection } from './components/WishesSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { AdminLogin } from './components/Admin/AdminLogin';
import { Mail } from 'lucide-react';

export const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);

  const [currentGuest, setCurrentGuest] = useState<Guest | null>(null);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [autoPlayMusic, setAutoPlayMusic] = useState(false);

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

    const toSlug = params.get('to');
    const urlPronoun = params.get('p');

    if (toSlug) {
      const localGuests = getStoredGuests();
      const localFound = localGuests.find((g) => g.slug === toSlug);
      if (localFound) {
        setCurrentGuest({
          ...localFound,
          pronoun: urlPronoun || localFound.pronoun || 'bạn',
        });
      } else {
        const displayName = decodeURIComponent(toSlug).replace(/-/g, ' ');
        setCurrentGuest({
          id: 'temp',
          name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
          salutation: 'Gửi',
          pronoun: urlPronoun || 'bạn',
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
          });
        }
      });
    }
  }, []);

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

  const pronoun = currentGuest?.pronoun || 'bạn';

  return (
    <div className="min-h-screen bg-[#EFEAE6] sm:py-6 relative">
      <AudioPlayer autoPlayTrigger={autoPlayMusic} />

      {!isEnvelopeOpen && (
        <EnvelopeModal
          guestName={currentGuest?.name}
          salutation={currentGuest?.salutation}
          onStartOpen={() => setAutoPlayMusic(true)}
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* Mobile-First Centered Editorial Card Shell */}
      <div className="max-w-[460px] mx-auto bg-[#FAF6F2] sm:rounded-[32px] sm:shadow-2xl sm:border sm:border-[#E6DCD8] overflow-hidden relative">
        {/* Compact Sticky Header */}
        <header className="sticky top-0 z-30 bg-[#FAF6F2]/90 backdrop-blur-md border-b border-[#E6DCD8] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-editorial italic text-lg text-[#7B111E] font-semibold shrink-0">
              {weddingData.monogram}
            </span>
            <span className="text-[11px] tracking-[0.15em] uppercase text-[#2B1F20] font-medium truncate">
              {weddingData.couple.groom.shortName} &amp; {weddingData.couple.bride.shortName}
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
        />

        <EventCard />

        <DressCodeSection />

        <LoveStory3D />

        <GallerySection />

        <WishesSection
          initialGuestName={currentGuest?.name}
          pronoun={pronoun}
        />

        <Footer pronoun={pronoun} />
      </div>
    </div>
  );
};

export default App;
