import React, { useState, useEffect } from 'react';
import { Wish } from '../types';
import { fetchWishes, sendWish, likeWish } from '../utils/api';
import { getCoupleWeTerm } from '../utils/storage';
import { Heart, CheckCircle2 } from 'lucide-react';

interface WishesSectionProps {
  initialGuestName?: string;
  pronoun: string;
  selfPronoun?: string;
  isBrideParents?: boolean;
}

export const WishesSection: React.FC<WishesSectionProps> = ({
  initialGuestName,
  pronoun,
  selfPronoun,
  isBrideParents = false,
}) => {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [guestName, setGuestName] = useState(initialGuestName || '');
  const [content, setContent] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'declined' | 'maybe'>('attending');
  const [companion, setCompanion] = useState('Đi một mình');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialGuestName) {
      setGuestName(initialGuestName);
    }
  }, [initialGuestName]);

  useEffect(() => {
    fetchWishes().then(setWishes);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || submitting) return;

    setSubmitting(true);
    const newWish: Wish = {
      id: `w-${Date.now()}`,
      guestName: guestName.trim(),
      content:
        content.trim() ||
        (isBrideParents
          ? 'Chúc mừng hạnh phúc hai cháu Vân Anh & Minh Tâm cùng gia đình!'
          : 'Chúc Minh Tâm & Vân Anh trăm năm hạnh phúc!'),
      attendance,
      companion,
      side: isBrideParents ? 'bride' : 'groom',
      createdAt: Date.now(),
      likes: 1,
    };

    setWishes((prev) => [newWish, ...prev]);
    setContent('');
    await sendWish(newWish);
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const handleLike = async (id: string) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w))
    );
    await likeWish(id);
  };

  const we = getCoupleWeTerm(pronoun || 'bạn', selfPronoun);

  return (
    <section id="rsvp-wishes" className="py-10 px-6 bg-white border-t border-[#E6DCD8]">
      <div className="text-center mb-6">
        <p className="font-editorial italic text-[15px] text-[#7B111E] leading-relaxed max-w-sm mx-auto mb-3">
          {isBrideParents
            ? '“Có những ngày bình thường bỗng hóa thiêng liêng khi có sự hiện diện và lời chúc phúc của những người thân thương.”'
            : `“Trăm năm tình viên mãn, bạc đầu nghĩa phu thê. Cảm ơn vì đã trở thành một phần ký ức rực rỡ trong ngày vui của ${we}.”`}
        </p>
        <div className="w-10 h-[1px] bg-[#E6DCD8] mx-auto mb-3" />
        <p className="text-sm text-[#3D2E2E] leading-relaxed max-w-sm mx-auto">
          {isBrideParents ? (
            <>
              Kính mong{' '}
              <strong className="text-[#7B111E]">{pronoun || 'Quý khách'}</strong> xác nhận sự tham dự để gia đình chúng tôi chuẩn bị đón tiếp được chu đáo nhất. Gia đình xin chân thành cảm ơn!
            </>
          ) : (
            <>
              Vui lòng xác nhận sự tham dự của{' '}
              <strong className="text-[#7B111E]">{pronoun || 'bạn'}</strong> để {we} chuẩn bị đón tiếp một cách chu đáo nhất. Trân trọng cảm ơn!
            </>
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          required
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder="Tên của bạn"
          className="w-full px-4 py-3 rounded-xl border border-[#7B111E]/35 bg-[#FAF6F2]/50 text-sm sm:text-[15px] text-[#2B1F20] placeholder:text-[#8C7A7B] focus:outline-none focus:border-[#7B111E]"
        />

        <textarea
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={
            isBrideParents
              ? 'Gửi lời chúc mừng hạnh phúc đến hai cháu & gia đình'
              : 'Gửi lời chúc đến cô dâu chú rể'
          }
          className="w-full px-4 py-3 rounded-xl border border-[#7B111E]/35 bg-[#FAF6F2]/50 text-sm sm:text-[15px] text-[#2B1F20] placeholder:text-[#8C7A7B] focus:outline-none focus:border-[#7B111E] resize-none"
        />

        <select
          value={attendance}
          onChange={(e) => setAttendance(e.target.value as 'attending' | 'declined' | 'maybe')}
          className="w-full px-4 py-3 rounded-xl border border-[#7B111E]/35 bg-[#FAF6F2]/50 text-sm sm:text-[15px] text-[#2B1F20] focus:outline-none focus:border-[#7B111E]"
        >
          <option value="attending">Xác nhận tham dự: Chắc chắn sẽ đến</option>
          <option value="maybe">Xác nhận tham dự: Đang sắp xếp</option>
          <option value="declined">Rất tiếc không thể tham dự</option>
        </select>

        <select
          value={companion}
          onChange={(e) => setCompanion(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-[#7B111E]/35 bg-[#FAF6F2]/50 text-sm sm:text-[15px] text-[#2B1F20] focus:outline-none focus:border-[#7B111E]"
        >
          <option value="Đi một mình">Tham dự: Đi một mình</option>
          <option value="Đi cùng người thương (+1)">Tham dự: Đi cùng người thương (+1)</option>
          <option value="Đi cùng gia đình (+2)">Tham dự: Đi cùng gia đình (+2)</option>
          <option value="Đi cùng nhóm bạn">Tham dự: Đi cùng nhóm bạn</option>
        </select>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs sm:text-[13px] tracking-[0.22em] uppercase font-semibold shadow-md transition-colors disabled:opacity-60"
        >
          {submitting ? 'Đang Gửi...' : 'Xác Nhận'}
        </button>

        {submitted && (
          <div className="flex items-center justify-center gap-1.5 text-xs text-green-700 bg-green-50 py-2 rounded-xl border border-green-200">
            <CheckCircle2 className="w-4 h-4" />
            <span>Cảm ơn {pronoun || 'bạn'} đã xác nhận &amp; gửi lời chúc!</span>
          </div>
        )}
      </form>

      {/* Recent Wishes */}
      {wishes.length > 0 && (
        <div className="mt-8 pt-6 border-t border-[#E6DCD8] space-y-3 max-h-72 overflow-y-auto pr-1">
          <p className="text-xs uppercase tracking-[0.22em] text-[#7B111E] font-semibold text-center mb-2">
            Lời Chúc Từ Khách Mời ({wishes.length})
          </p>
          {wishes.map((w) => (
            <div
              key={w.id}
              className="bg-[#FAF6F2] rounded-2xl p-4 border border-[#E6DCD8]"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-editorial text-xl text-[#7B111E] font-semibold">
                  {w.guestName}
                </h4>
                <button
                  onClick={() => handleLike(w.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#E6DCD8] text-xs text-[#3D2E2E]"
                >
                  <Heart className="w-3.5 h-3.5 text-[#7B111E] fill-[#7B111E]" />
                  <span>{w.likes}</span>
                </button>
              </div>
              <p className="text-sm text-[#3D2E2E] mt-1.5 leading-relaxed">{w.content}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
