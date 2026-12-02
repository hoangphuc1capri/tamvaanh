import React, { useState, useEffect, useRef } from 'react';
import { VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
  isBrideParents?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  autoPlayTrigger,
  isBrideParents = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioSrc = isBrideParents ? '/nha-gai-music.mp3' : '/nhaccuoithiepcodauchure.mp3';

  const startPlayback = () => {
    if (!audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Autoplay blocked until interaction
      });
  };

  useEffect(() => {
    startPlayback();
    const triggerAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        startPlayback();
      }
    };
    window.addEventListener('click', triggerAudio, { once: true });
    window.addEventListener('touchstart', triggerAudio, { once: true });
    window.addEventListener('scroll', triggerAudio, { once: true });
    return () => {
      window.removeEventListener('click', triggerAudio);
      window.removeEventListener('touchstart', triggerAudio);
      window.removeEventListener('scroll', triggerAudio);
    };
  }, []);

  useEffect(() => {
    if (autoPlayTrigger) {
      startPlayback();
    }
  }, [autoPlayTrigger]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={audioSrc} autoPlay loop playsInline preload="auto" />
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={togglePlay}
          title={isPlaying ? 'Tạm dừng nhạc' : 'Bật nhạc cưới'}
          className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-full backdrop-blur-md shadow-xl transition-all duration-300 border ${
            isPlaying
              ? 'bg-[#181A1D]/90 text-[#FAF8F5] border-[#C8A97E]/60'
              : 'bg-[#FAF8F5]/95 text-[#181A1D] border-[#DED9D2] hover:border-[#C8A97E]'
          }`}
        >
          {isPlaying ? (
            <div className="flex items-end gap-0.5 h-3.5">
              <span className="w-0.5 bg-[#C8A97E] rounded-full animate-[bounce_1s_infinite_100ms] h-full" />
              <span className="w-0.5 bg-[#C8A97E] rounded-full animate-[bounce_1s_infinite_300ms] h-2/3" />
              <span className="w-0.5 bg-[#C8A97E] rounded-full animate-[bounce_1s_infinite_200ms] h-4/5" />
              <span className="w-0.5 bg-[#C8A97E] rounded-full animate-[bounce_1s_infinite_400ms] h-1/2" />
            </div>
          ) : (
            <VolumeX className="w-4 h-4 text-[#C98A78]" />
          )}
          <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
            {isPlaying ? 'Sound On' : 'Bật Nhạc'}
          </span>
        </button>
      </div>
    </>
  );
};
