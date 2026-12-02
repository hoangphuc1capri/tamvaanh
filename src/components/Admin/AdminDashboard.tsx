import React, { useState, useEffect } from 'react';
import { Guest, Wish } from '../../types';
import { generateZaloMessage, generateInviteUrl } from '../../utils/storage';
import { fetchGuests, saveGuest, deleteGuest, fetchWishes, deleteWish } from '../../utils/api';
import { weddingData } from '../../data/weddingInfo';
import { GuestModal } from './GuestModal';
import { QRCodeModal } from './QRCodeModal';
import {
  Users,
  UserPlus,
  Search,
  Copy,
  Check,
  QrCode,
  ExternalLink,
  Edit3,
  Trash2,
  Download,
  ArrowLeft,
  LogOut,
  Heart,
  CalendarCheck2,
  MessageSquareHeart,
  Clock,
  Phone,
  StickyNote,
} from 'lucide-react';

interface AdminDashboardProps {
  onBackToInvitation: () => void;
  onLogout: () => void;
}

type AdminTab = 'guests' | 'wishes';

const GROUP_FILTERS = ['Tất cả', 'Bạn bè', 'Đồng nghiệp', 'Họ hàng', 'Khách quý'];
const ATTENDANCE_FILTERS: Array<{ key: 'all' | 'attending' | 'maybe' | 'declined'; label: string }> = [
  { key: 'all', label: 'Tất cả' },
  { key: 'attending', label: 'Chắc chắn đến' },
  { key: 'maybe', label: 'Đang sắp xếp' },
  { key: 'declined', label: 'Không thể đến' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onBackToInvitation,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('guests');
  const [guests, setGuests] = useState<Guest[]>([]);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [sideFilter, setSideFilter] = useState<'all' | 'groom' | 'bride'>('all');
  const [groupFilter, setGroupFilter] = useState('Tất cả');
  const [attendanceFilter, setAttendanceFilter] = useState<'all' | 'attending' | 'maybe' | 'declined'>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [qrGuest, setQrGuest] = useState<Guest | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchGuests(), fetchWishes()])
      .then(([g, w]) => {
        setGuests(g);
        setWishes(w);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredGuests = guests.filter((g) => {
    const guestSide = g.side === 'bride' ? 'bride' : 'groom';
    const matchesSide = sideFilter === 'all' || guestSide === sideFilter;
    const matchesGroup = groupFilter === 'Tất cả' || g.group === groupFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.group.toLowerCase().includes(q) ||
      g.pronoun.toLowerCase().includes(q);
    return matchesSide && matchesGroup && matchesSearch;
  });

  const filteredWishes = wishes.filter((w) => {
    const wishSide = w.side === 'bride' ? 'bride' : 'groom';
    const matchesSide = sideFilter === 'all' || wishSide === sideFilter;
    const status = w.attendance || 'attending';
    const matchesStatus = attendanceFilter === 'all' || status === attendanceFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      w.guestName.toLowerCase().includes(q) ||
      w.content.toLowerCase().includes(q);
    return matchesSide && matchesStatus && matchesSearch;
  });

  const attendingCount = wishes.filter((w) => (w.attendance || 'attending') === 'attending').length;
  const pendingOrDeclinedCount = wishes.filter(
    (w) => w.attendance === 'maybe' || w.attendance === 'declined'
  ).length;

  const handleSaveGuest = async (guest: Guest) => {
    await saveGuest(guest);
    setGuests((prev) => {
      const idx = prev.findIndex((p) => p.id === guest.id);
      return idx >= 0 ? prev.map((p) => (p.id === guest.id ? guest : p)) : [guest, ...prev];
    });
    setIsModalOpen(false);
    setEditingGuest(null);
  };

  const handleDeleteGuest = async (id: string) => {
    if (!window.confirm('Bạn có chắc muốn xóa khách mời này?')) return;
    await deleteGuest(id);
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  const handleDeleteWish = async (id: string) => {
    if (!window.confirm('Bạn có chắc muốn xóa lời chúc / RSVP này?')) return;
    await deleteWish(id);
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const exportCsv = () => {
    const header = 'Ten,LoiChao,XungHo,Nhom,DienThoai,GhiChu,LinkMoi\n';
    const rows = guests
      .map(
        (g) =>
          `"${g.name}","${g.salutation}","${g.pronoun}","${g.group}","${g.phone || ''}","${g.note || ''}","${generateInviteUrl(g)}"`
      )
      .join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'danh-sach-khach-moi-tam-anh.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const getAttendanceBadge = (status?: Wish['attendance']) => {
    if (status === 'declined') {
      return {
        label: 'Không thể tham dự',
        cls: 'bg-rose-50 text-rose-700 border-rose-200',
      };
    }
    if (status === 'maybe') {
      return {
        label: 'Đang sắp xếp',
        cls: 'bg-amber-50 text-amber-700 border-amber-200',
      };
    }
    return {
      label: 'Chắc chắn tham dự',
      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    };
  };

  return (
    <div className="min-h-screen bg-[#EFEAE6] text-[#2B1F20]">
      {/* Top Editorial Header */}
      <header className="bg-[#FAF6F2]/95 backdrop-blur-md border-b border-[#E6DCD8] px-4 sm:px-6 lg:px-10 py-3.5 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBackToInvitation}
              className="p-2 rounded-full bg-white border border-[#E6DCD8] hover:border-[#7B111E] text-[#7B111E] transition-colors shrink-0"
              title="Quay lại thiệp cưới"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-editorial text-xl sm:text-2xl text-[#7B111E] font-semibold truncate">
                  Wedding Concierge
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Neon DB
                </span>
              </div>
              <p className="text-[11px] text-[#6E5D5E] tracking-wider uppercase truncate">
                {weddingData.couple.groom.shortName} &amp; {weddingData.couple.bride.shortName} · 17 · 12 · 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/nha-gai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full border border-[#C8A97E] bg-white hover:bg-[#FAF6F2] text-[#7B111E] text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Mở bản thiệp Nhà Gái"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Thiệp Nhà Gái</span>
            </a>

            <button
              onClick={exportCsv}
              className="px-3.5 py-2 rounded-full border border-[#E6DCD8] bg-white hover:border-[#7B111E] text-[#2B1F20] text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#7B111E]" />
              <span className="hidden sm:inline">Xuất CSV</span>
            </button>

            <button
              onClick={() => {
                setEditingGuest(null);
                setIsModalOpen(true);
              }}
              className="px-4 py-2 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Thêm Khách</span>
            </button>

            <button
              onClick={onLogout}
              className="p-2 rounded-full bg-white border border-[#E6DCD8] hover:bg-rose-50 hover:border-rose-200 text-[#6E5D5E] hover:text-[#7B111E] transition-colors"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Luxury KPI Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-[#FAF6F2] rounded-2xl p-4 sm:p-5 border border-[#E6DCD8] shadow-sm">
            <div className="flex items-center justify-between text-[#7B111E] mb-2">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#6E5D5E]">
                Khách Mời
              </span>
              <Users className="w-4 h-4 text-[#A98A6C]" />
            </div>
            <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#7B111E]">
              {guests.length}
            </p>
            <p className="text-[11px] text-[#8C7A7B] mt-0.5">Thiệp cá nhân hóa</p>
          </div>

          <div className="bg-[#FAF6F2] rounded-2xl p-4 sm:p-5 border border-[#E6DCD8] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#6E5D5E]">
                Sẽ Tham Dự
              </span>
              <CalendarCheck2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="font-editorial text-3xl sm:text-4xl font-semibold text-emerald-700">
              {attendingCount}
            </p>
            <p className="text-[11px] text-[#8C7A7B] mt-0.5">Xác nhận có mặt</p>
          </div>

          <div className="bg-[#FAF6F2] rounded-2xl p-4 sm:p-5 border border-[#E6DCD8] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#6E5D5E]">
                Đang Sắp Xếp
              </span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B1F20]">
              {pendingOrDeclinedCount}
            </p>
            <p className="text-[11px] text-[#8C7A7B] mt-0.5">Cân nhắc / báo vắng</p>
          </div>

          <div className="bg-[#FAF6F2] rounded-2xl p-4 sm:p-5 border border-[#E6DCD8] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#6E5D5E]">
                Lời Chúc
              </span>
              <MessageSquareHeart className="w-4 h-4 text-[#7B111E]" />
            </div>
            <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#7B111E]">
              {wishes.length}
            </p>
            <p className="text-[11px] text-[#8C7A7B] mt-0.5">Tổng số phản hồi</p>
          </div>
        </div>

        {/* Main Editorial Container */}
        <div className="bg-[#FAF6F2] rounded-3xl border border-[#E6DCD8] shadow-lg p-4 sm:p-6 lg:p-8 space-y-5">
          {/* Tabs & Search Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E6DCD8]">
            <div className="inline-flex p-1 rounded-full bg-white border border-[#E6DCD8] self-start">
              <button
                onClick={() => {
                  setActiveTab('guests');
                  setSearch('');
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'guests'
                    ? 'bg-[#7B111E] text-white shadow-sm'
                    : 'text-[#6E5D5E] hover:text-[#7B111E]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Khách Mời ({guests.length})</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('wishes');
                  setSearch('');
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'wishes'
                    ? 'bg-[#7B111E] text-white shadow-sm'
                    : 'text-[#6E5D5E] hover:text-[#7B111E]'
                }`}
              >
                <MessageSquareHeart className="w-3.5 h-3.5" />
                <span>RSVP &amp; Lời Chúc ({wishes.length})</span>
              </button>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#A98A6C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  activeTab === 'guests'
                    ? 'Tìm tên khách, xưng hô, nhóm...'
                    : 'Tìm tên khách hoặc nội dung lời chúc...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E6DCD8] bg-white text-xs sm:text-sm focus:outline-none focus:border-[#7B111E]"
              />
            </div>
          </div>

          {/* Side + Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { key: 'all' as const, label: 'Tất cả thiệp' },
                { key: 'groom' as const, label: 'Cô dâu & Chú rể' },
                { key: 'bride' as const, label: 'Nhà gái (Bác Phương & Lành)' },
              ].map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSideFilter(s.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    sideFilter === s.key
                      ? 'bg-[#2A0A0F] text-[#E5D1B0] border-[#2A0A0F]'
                      : 'bg-white text-[#6E5D5E] border-[#E6DCD8] hover:border-[#7B111E]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {activeTab === 'guests' ? (
              <div className="flex items-center gap-1.5 flex-wrap">
                {GROUP_FILTERS.map((grp) => (
                  <button
                    key={grp}
                    onClick={() => setGroupFilter(grp)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                      groupFilter === grp
                        ? 'bg-[#7B111E] text-white border-[#7B111E]'
                        : 'bg-white text-[#6E5D5E] border-[#E6DCD8] hover:border-[#7B111E]'
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 flex-wrap">
                {ATTENDANCE_FILTERS.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setAttendanceFilter(f.key)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                      attendanceFilter === f.key
                        ? 'bg-[#7B111E] text-white border-[#7B111E]'
                        : 'bg-white text-[#6E5D5E] border-[#E6DCD8] hover:border-[#7B111E]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Content Area */}
          {loading ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-[#E6DCD8] text-xs text-[#8C7A7B]">
              Đang đồng bộ dữ liệu từ Neon PostgreSQL...
            </div>
          ) : activeTab === 'guests' ? (
            filteredGuests.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-[#E6DCD8]">
                <Users className="w-10 h-10 text-[#7B111E]/35 mx-auto mb-3" />
                <p className="text-sm text-[#6E5D5E]">Chưa có khách mời nào phù hợp.</p>
                <button
                  onClick={() => {
                    setEditingGuest(null);
                    setIsModalOpen(true);
                  }}
                  className="mt-4 px-5 py-2 rounded-full bg-[#7B111E] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Thêm Khách Đầu Tiên</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGuests.map((g) => {
                  const inviteUrl = generateInviteUrl(g);
                  return (
                    <div
                      key={g.id}
                      className="bg-white rounded-2xl p-5 border border-[#E6DCD8] shadow-sm hover:border-[#C8A97E] transition-colors flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className={`inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-semibold ${
                                  g.side === 'bride'
                                    ? 'bg-[#7B111E] text-white'
                                    : 'bg-[#E5D1B0]/40 text-[#5E4831] border border-[#C8A97E]/50'
                                }`}
                              >
                                {g.side === 'bride' ? 'Nhà Gái' : 'CD & CR'}
                              </span>
                              <span className="inline-block text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF6F2] border border-[#E6DCD8] text-[#7B111E] font-semibold">
                                Xưng hô: {g.pronoun} · {g.group}
                              </span>
                            </div>
                            <h3 className="font-editorial text-2xl text-[#2B1F20] font-semibold mt-2 truncate">
                              {g.salutation} {g.name}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => {
                                setEditingGuest(g);
                                setIsModalOpen(true);
                              }}
                              className="p-2 rounded-full hover:bg-[#FAF6F2] text-[#6E5D5E] hover:text-[#7B111E] transition-colors"
                              title="Chỉnh sửa"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteGuest(g.id)}
                              className="p-2 rounded-full hover:bg-rose-50 text-[#8C7A7B] hover:text-rose-600 transition-colors"
                              title="Xóa"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {(g.phone || g.note) && (
                          <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-[#6E5D5E]">
                            {g.phone && (
                              <span className="inline-flex items-center gap-1">
                                <Phone className="w-3 h-3 text-[#A98A6C]" />
                                {g.phone}
                              </span>
                            )}
                            {g.note && (
                              <span className="inline-flex items-center gap-1">
                                <StickyNote className="w-3 h-3 text-[#A98A6C]" />
                                {g.note}
                              </span>
                            )}
                          </div>
                        )}

                        <p className="text-[11px] text-[#8C7A7B] font-mono truncate mt-2">
                          {inviteUrl}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F0EAE6]">
                        <button
                          onClick={() => copyText(`link-${g.id}`, inviteUrl)}
                          className="px-3 py-1.5 rounded-full bg-[#FAF6F2] hover:bg-[#EFE7E2] text-xs font-medium flex items-center gap-1.5 transition-colors"
                        >
                          {copiedId === `link-${g.id}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Đã copy link</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#7B111E]" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => copyText(`zalo-${g.id}`, generateZaloMessage(g))}
                          className="px-3 py-1.5 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                        >
                          {copiedId === `zalo-${g.id}` ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Đã copy tin nhắn</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Lời Mời</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => setQrGuest(g)}
                          className="p-1.5 rounded-full border border-[#E6DCD8] hover:border-[#7B111E] text-[#7B111E] transition-colors"
                          title="Mã QR"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>

                        <a
                          href={inviteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-full border border-[#E6DCD8] hover:border-[#7B111E] text-[#7B111E] transition-colors ml-auto"
                          title="Mở thiệp thử"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : filteredWishes.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-[#E6DCD8]">
              <MessageSquareHeart className="w-10 h-10 text-[#7B111E]/35 mx-auto mb-3" />
              <p className="text-sm text-[#6E5D5E]">Chưa có lời chúc hoặc xác nhận tham dự nào.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredWishes.map((w) => {
                const badge = getAttendanceBadge(w.attendance);
                return (
                  <div
                    key={w.id}
                    className="bg-white rounded-2xl p-5 border border-[#E6DCD8] shadow-sm flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className={`inline-block text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border font-semibold ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                          <h3 className="font-editorial text-2xl text-[#7B111E] font-semibold mt-2">
                            {w.guestName}
                          </h3>
                        </div>

                        <button
                          onClick={() => handleDeleteWish(w.id)}
                          className="p-2 rounded-full hover:bg-rose-50 text-[#8C7A7B] hover:text-rose-600 transition-colors"
                          title="Xóa lời chúc"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-[#3D2E2E] mt-2 leading-relaxed">
                        {w.content}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#F0EAE6] text-[11px] text-[#6E5D5E]">
                      <span>{w.companion || 'Đi một mình'}</span>
                      <span className="inline-flex items-center gap-1 text-[#7B111E] font-medium">
                        <Heart className="w-3.5 h-3.5 fill-[#7B111E]" />
                        {w.likes}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {isModalOpen && (
        <GuestModal
          guest={editingGuest}
          onSave={handleSaveGuest}
          onClose={() => {
            setIsModalOpen(false);
            setEditingGuest(null);
          }}
        />
      )}

      {qrGuest && <QRCodeModal guest={qrGuest} onClose={() => setQrGuest(null)} />}
    </div>
  );
};
