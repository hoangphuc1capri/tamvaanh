import React, { useState, useEffect } from 'react';
import { Guest } from '../../types';
import { generateZaloMessage, generateInviteUrl } from '../../utils/storage';
import { fetchGuests, saveGuest, deleteGuest } from '../../utils/api';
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
} from 'lucide-react';

interface AdminDashboardProps {
  onBackToInvitation: () => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onBackToInvitation,
  onLogout,
}) => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [qrGuest, setQrGuest] = useState<Guest | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    fetchGuests().then(setGuests);
  }, []);

  const filtered = guests.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.group.toLowerCase().includes(search.toLowerCase()) ||
      g.pronoun.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async (guest: Guest) => {
    await saveGuest(guest);
    setGuests((prev) => {
      const idx = prev.findIndex((p) => p.id === guest.id);
      return idx >= 0 ? prev.map((p) => (p.id === guest.id ? guest : p)) : [guest, ...prev];
    });
    setIsModalOpen(false);
    setEditingGuest(null);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc muốn xóa khách mời này?')) return;
    await deleteGuest(id);
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const exportCsv = () => {
    const header = 'Ten,LoiChao,XungHo,Nhom,LinkMoi\n';
    const rows = guests
      .map(
        (g) =>
          `"${g.name}","${g.salutation}","${g.pronoun}","${g.group}","${generateInviteUrl(g)}"`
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

  return (
    <div className="min-h-screen bg-[#FAF6F2] text-[#2B1F20]">
      <header className="bg-white border-b border-[#E6DCD8] px-4 sm:px-6 py-4 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToInvitation}
              className="p-2 rounded-full hover:bg-[#FAF6F2] text-[#7B111E]"
              title="Quay lại thiệp"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-editorial text-xl sm:text-2xl text-[#7B111E] font-semibold">
                Quản Lý Khách Mời · {weddingData.couple.groom.shortName} &amp;{' '}
                {weddingData.couple.bride.shortName}
              </h1>
              <p className="text-xs text-gray-500">
                Tổng cộng {guests.length} khách mời cá nhân hóa
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportCsv}
              className="px-3.5 py-2 rounded-full border border-[#E6DCD8] bg-white hover:bg-[#FAF6F2] text-xs font-semibold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Xuất CSV</span>
            </button>

            <button
              onClick={() => {
                setEditingGuest(null);
                setIsModalOpen(true);
              }}
              className="px-4 py-2 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Thêm Khách</span>
            </button>

            <button
              onClick={onLogout}
              className="p-2 rounded-full hover:bg-red-50 text-gray-500 hover:text-red-600"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên khách, cách xưng hô, nhóm..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-[#E6DCD8] bg-white text-sm focus:outline-none focus:border-[#7B111E]"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#E6DCD8]">
            <Users className="w-10 h-10 text-[#7B111E]/40 mx-auto mb-3" />
            <p className="text-sm text-gray-500">Chưa có khách mời nào phù hợp.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((g) => {
              const inviteUrl = generateInviteUrl(g);
              return (
                <div
                  key={g.id}
                  className="bg-white rounded-2xl p-5 border border-[#E6DCD8] shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF6F2] border border-[#E6DCD8] text-[#7B111E] font-semibold">
                          Xưng hô: {g.pronoun} · {g.group}
                        </span>
                        <h3 className="font-editorial text-2xl text-[#2B1F20] font-semibold mt-2">
                          {g.salutation} {g.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingGuest(g);
                            setIsModalOpen(true);
                          }}
                          className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                          title="Chỉnh sửa"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(g.id)}
                          className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-600"
                          title="Xóa"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 font-mono truncate mt-1">{inviteUrl}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => copyText(`link-${g.id}`, inviteUrl)}
                      className="px-3 py-1.5 rounded-full bg-[#FAF6F2] hover:bg-[#EFE7E2] text-xs font-medium flex items-center gap-1.5"
                    >
                      {copiedId === `link-${g.id}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" />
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
                      className="px-3 py-1.5 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs font-medium flex items-center gap-1.5"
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
                      className="p-1.5 rounded-full border border-[#E6DCD8] hover:bg-[#FAF6F2] text-[#7B111E]"
                      title="Mã QR"
                    >
                      <QrCode className="w-4 h-4" />
                    </button>

                    <a
                      href={inviteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full border border-[#E6DCD8] hover:bg-[#FAF6F2] text-gray-600 ml-auto"
                      title="Mở thử thiệp"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {isModalOpen && (
        <GuestModal
          guest={editingGuest}
          onSave={handleSave}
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
