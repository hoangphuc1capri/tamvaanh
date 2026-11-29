import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, KeyRound, AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';
import { weddingData } from '../../data/weddingInfo';

interface AdminLoginProps {
  onSuccess: () => void;
  onBackToHome: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onBackToHome }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="min-h-screen bg-[#2A0A0F] relative flex items-center justify-center p-4 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#7B111E]/35 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#C8A97E]/20 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md bg-[#FAF6F2] rounded-3xl shadow-2xl border border-[#C8A97E]/45 p-7 sm:p-10 text-center overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-[#7B111E] via-[#C8A97E] to-[#7B111E] -mx-10 -mt-10 mb-7" />

        <div className="w-16 h-16 rounded-full bg-white border border-[#C8A97E] flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Lock className="w-7 h-7 text-[#7B111E]" />
        </div>

        <span className="text-[10px] uppercase tracking-[0.28em] text-[#7B111E] font-semibold">
          Wedding Concierge · Quản Trị
        </span>

        <h2 className="font-editorial text-3xl text-[#2B1F20] mt-1">
          {weddingData.couple.groom.shortName} &amp; {weddingData.couple.bride.shortName}
        </h2>
        <p className="text-xs text-[#6E5D5E] mt-1 mb-6">
          Vui lòng nhập mật khẩu để quản lý danh sách khách mời &amp; lời chúc
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <KeyRound className="w-4 h-4 text-[#A98A6C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              autoFocus
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Nhập mật khẩu..."
              className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#E6DCD8] focus:outline-none focus:border-[#7B111E] text-sm bg-white font-mono text-[#2B1F20]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7A7B] hover:text-[#7B111E]"
              aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs text-[#7B111E] bg-[#F5B7B7]/25 p-3 rounded-xl border border-[#7B111E]/25 text-left">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Mật khẩu không chính xác. Vui lòng thử lại!</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-[#FAF6F2] text-xs tracking-[0.22em] uppercase font-semibold shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <span>Đăng Nhập</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-7 pt-4 border-t border-[#E6DCD8] flex items-center justify-between text-xs text-[#6E5D5E]">
          <button
            onClick={onBackToHome}
            className="hover:text-[#7B111E] flex items-center gap-1.5 font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại thiệp cưới</span>
          </button>
          <span className="text-[11px] font-editorial italic text-[#7B111E]">
            {weddingData.hashtag}
          </span>
        </div>
      </div>
    </div>
  );
};
