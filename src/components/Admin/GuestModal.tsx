import React, { useState, useEffect } from 'react';
import { Guest, WeddingSide } from '../../types';
import { generateSlug, getCoupleSelfTerm, getCoupleWeTerm } from '../../utils/storage';
import { X, Check } from 'lucide-react';

interface GuestModalProps {
  guest?: Guest | null;
  onSave: (guest: Guest) => void;
  onClose: () => void;
}

const PRONOUN_OPTIONS = ['bạn', 'anh', 'chị', 'em', 'anh/chị', 'cô', 'chú', 'bác', 'hai bạn'];
const SELF_PRONOUN_OPTIONS = [
  'chúng mình',
  'tụi mình',
  'chúng em',
  'hai đứa em',
  'chúng con',
  'hai đứa con',
  'chúng cháu',
  'hai đứa cháu',
  'anh chị',
  'hai vợ chồng',
];
const SALUTATION_OPTIONS = ['Gửi', 'Thân gửi', 'Kính gửi', 'Thân mời', 'Trân trọng kính mời'];
const GROUP_OPTIONS = ['Bạn bè', 'Đồng nghiệp', 'Họ hàng', 'Khách quý'];

export const GuestModal: React.FC<GuestModalProps> = ({ guest, onSave, onClose }) => {
  const [name, setName] = useState('');
  const [salutation, setSalutation] = useState('Gửi');
  const [pronoun, setPronoun] = useState('bạn');
  const [selfPronoun, setSelfPronoun] = useState('');
  const [side, setSide] = useState<WeddingSide>('groom');
  const [group, setGroup] = useState('Bạn bè');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [slug, setSlug] = useState('');

  useEffect(() => {
    if (guest) {
      setName(guest.name);
      setSalutation(guest.salutation || 'Gửi');
      setPronoun(guest.pronoun || 'bạn');
      setSelfPronoun(guest.selfPronoun || '');
      setSide(guest.side === 'bride' ? 'bride' : 'groom');
      setGroup(guest.group || 'Bạn bè');
      setPhone(guest.phone || '');
      setNote(guest.note || '');
      setSlug(guest.slug);
    } else {
      setName('');
      setSalutation('Gửi');
      setPronoun('bạn');
      setSelfPronoun('');
      setSide('groom');
      setGroup('Bạn bè');
      setPhone('');
      setNote('');
      setSlug('');
    }
  }, [guest]);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!guest) {
      setSlug(generateSlug(val));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const autoSlug = generateSlug(name) || `khach-${Date.now().toString().slice(-5)}`;
    const finalSlug = guest ? (slug.trim() || autoSlug) : autoSlug;

    const savedGuest: Guest = {
      id: guest ? guest.id : `g-${Date.now()}`,
      name: name.trim(),
      salutation: salutation.trim() || (side === 'bride' ? 'Kính gửi' : 'Gửi'),
      pronoun: pronoun.trim() || 'bạn',
      selfPronoun: selfPronoun.trim() || undefined,
      side,
      group,
      phone: phone.trim() || undefined,
      note: note.trim() || undefined,
      slug: finalSlug,
      createdAt: guest ? guest.createdAt : Date.now(),
    };

    onSave(savedGuest);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-[#E6DCD8] max-w-lg w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#E6DCD8]">
          <h3 className="font-editorial text-2xl text-[#7B111E] font-semibold">
            {guest ? 'Chỉnh Sửa Khách Mời' : 'Thêm Khách Mời Mới'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Invitation Version Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Phiên bản thiệp mời *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setSide('groom');
                  if (!guest && salutation === 'Kính gửi') setSalutation('Gửi');
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                  side === 'groom'
                    ? 'bg-[#7B111E] text-white border-[#7B111E] shadow-sm'
                    : 'bg-[#FAF6F2] text-[#3D2E2E] border-[#E6DCD8] hover:border-[#7B111E]'
                }`}
              >
                Cô dâu &amp; Chú rể
              </button>
              <button
                type="button"
                onClick={() => {
                  setSide('bride');
                  if (!guest && salutation === 'Gửi') setSalutation('Kính gửi');
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                  side === 'bride'
                    ? 'bg-[#7B111E] text-white border-[#7B111E] shadow-sm'
                    : 'bg-[#FAF6F2] text-[#3D2E2E] border-[#E6DCD8] hover:border-[#7B111E]'
                }`}
              >
                Nhà gái (Bác Phương &amp; Lành)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Lời chào</label>
              <select
                value={salutation}
                onChange={(e) => setSalutation(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-[#FAF6F2]"
              >
                {SALUTATION_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Tên khách mời *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="VD: Chị Lan, Minh Tuấn, Gia đình Anh Hùng..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-[#FAF6F2] focus:outline-none focus:border-[#7B111E]"
              />
            </div>
          </div>

          {/* Dynamic Pronoun Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Cách xưng hô trong lời mời (thay thế chữ in đậm) *
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {PRONOUN_OPTIONS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPronoun(p)}
                  className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                    pronoun === p
                      ? 'bg-[#7B111E] text-white border-[#7B111E]'
                      : 'bg-[#FAF6F2] text-gray-700 border-gray-200 hover:border-[#7B111E]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={pronoun}
              onChange={(e) => setPronoun(e.target.value)}
              placeholder="Hoặc tự nhập cách xưng hô (VD: hai bác, Gia đình cô chú...)"
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#7B111E]"
            />
          </div>

          {/* Couple Self-Pronoun Selector */}
          {side === 'groom' && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Cách tự xưng của cô dâu &amp; chú rể (thay cho &ldquo;chúng mình&rdquo;)
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {SELF_PRONOUN_OPTIONS.map((sp) => {
                  const effective = selfPronoun || getCoupleWeTerm(pronoun || 'bạn');
                  return (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSelfPronoun(sp)}
                      className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                        effective === sp
                          ? 'bg-[#7B111E] text-white border-[#7B111E]'
                          : 'bg-[#FAF6F2] text-gray-700 border-gray-200 hover:border-[#7B111E]'
                      }`}
                    >
                      {sp}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={selfPronoun}
                onChange={(e) => setSelfPronoun(e.target.value)}
                placeholder={`Mặc định tự động: "${getCoupleWeTerm(pronoun || 'bạn')}" — hoặc tự nhập...`}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#7B111E]"
              />
            </div>
          )}

          {/* Live Preview */}
          <div className="p-3.5 rounded-2xl bg-[#FAF6F2] border border-[#E6DCD8] text-xs text-[#3D2E2E] leading-relaxed">
            <p className="font-semibold text-[#7B111E] mb-1">Xem trước lời mời:</p>
            {side === 'bride' ? (
              <p>
                “{salutation} <strong>{name || 'Tên khách'}</strong>, Gia đình Ông Vũ Ngọc Phương &amp; Bà Nguyễn Thị Lành trân trọng kính mời{' '}
                <strong className="text-[#7B111E]">{pronoun || 'Quý khách'}</strong> đến dự lễ Thành Hôn của hai cháu Vân Anh &amp; Minh Tâm...”
              </p>
            ) : (
              <p>
                “{salutation} <strong>{name || 'Tên khách'}</strong>, ... Sự hiện diện và những lời
                chúc phúc của <strong className="text-[#7B111E]">{pronoun || 'bạn'}</strong> chính là
                mảnh ghép hoàn hảo nhất cho ngày vui của{' '}
                <strong className="text-[#7B111E]">{getCoupleWeTerm(pronoun || 'bạn', selfPronoun)}</strong>... Hẹn gặp{' '}
                <strong className="text-[#7B111E]">{pronoun || 'bạn'}</strong> trong ngày đặc biệt nhất
                của <strong className="text-[#7B111E]">{getCoupleSelfTerm(pronoun || 'bạn', selfPronoun)}</strong> nhé!”
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Nhóm khách</label>
              <select
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-[#FAF6F2]"
              >
                {GROUP_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Link thiệp tự động
              </label>
              <div className="w-full px-3 py-2.5 rounded-xl border border-[#E6DCD8] text-xs font-mono text-[#7B111E] bg-[#FAF6F2]/70 truncate">
                {side === 'bride' ? '/nha-gai' : '/'}?to={slug || 'ten-khach-moi'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Số điện thoại (tùy chọn)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09..."
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-[#FAF6F2]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Ghi chú (tùy chọn)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="VD: Bàn số 3..."
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-[#FAF6F2]"
              />
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md"
            >
              <Check className="w-4 h-4" />
              <span>Lưu Khách Mời</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
