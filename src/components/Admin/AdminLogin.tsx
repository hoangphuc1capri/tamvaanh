import React, { useState } from 'react';
import { Lock, ArrowRight, ArrowLeft, KeyRound, AlertCircle } from 'lucide-react';
import { weddingData } from '../../data/weddingInfo';

interface AdminLoginProps {
  onSuccess: () => void;
  onBackToHome: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onBackToHome }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'tamvaanh123') {
      sessionStorage.setItem('tamvaanh_admin_auth', 'true');
      onSuccess();
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-[#DED9D2] p-8 sm:p-10 text-center relative overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-[#181A1D] via-[#C8A97E] to-[#C98A78] -mx-10 -mt-10 mb-8" />

        <div className="w-16 h-16 rounded-full bg-[#ECEEF0] border border-[#C8A97E] flex items-center justify-center mx-auto mb-4">
          <Lock className="w-7 h-7 text-[#181A1D]" />
        </div>

        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C98A78] font-semibold">
          Trang Quáº£n Trá»‹
        </span>

        <h2 className="font-editorial text-3xl text-[#181A1D] mt-1 mb-1">
          {weddingData.couple.groom.shortName} &amp; {weddingData.couple.bride.shortName}
        </h2>
        <p className="text-xs text-[#687078] mb-6">
          Nháº­p máº­t kháº©u quáº£n lÃ½ thiá»‡p má»i (máº·c Ä‘á»‹nh: <code className="font-mono">tamvaanh123</code>)
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <KeyRound className="w-4 h-4 text-[#687078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              autoFocus
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Nháº­p máº­t kháº©u..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#DED9D2] focus:outline-none focus:border-[#181A1D] text-sm bg-[#FAF8F5] font-mono"
            />
          </div>

          {error && (
            <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200 text-left">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Máº­t kháº©u khÃ´ng chÃ­nh xÃ¡c. Vui lÃ²ng thá»­ láº¡i!</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-full bg-[#181A1D] hover:bg-[#3D4249] text-[#FAF8F5] text-xs tracking-[0.2em] uppercase font-semibold shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <span>ÄÄƒng Nháº­p</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#DED9D2] flex items-center justify-between text-xs text-[#687078]">
          <button
            onClick={onBackToHome}
            className="hover:text-[#181A1D] flex items-center gap-1 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay láº¡i thiá»‡p cÆ°á»›i</span>
          </button>
          <span className="text-[11px]">{weddingData.monogram}</span>
        </div>
      </div>
    </div>
  );
};

