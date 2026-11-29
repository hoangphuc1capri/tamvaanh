import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Guest } from '../../types';
import { generateInviteUrl } from '../../utils/storage';
import { X, Download, ExternalLink, QrCode } from 'lucide-react';

interface QRCodeModalProps {
  guest: Guest;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({ guest, onClose }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const inviteUrl = generateInviteUrl(guest);

  useEffect(() => {
    QRCode.toDataURL(inviteUrl, {
      width: 440,
      margin: 2,
      color: {
        dark: '#7B111E',
        light: '#FAF6F2',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error(err));
  }, [inviteUrl]);

  const downloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = `QR-Thiep-Cuoi-${guest.slug}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A0A0F]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-[#FAF6F2] rounded-3xl shadow-2xl p-6 sm:p-7 border border-[#C8A97E]/60 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white text-[#6E5D5E] hover:text-[#7B111E] transition-colors"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center gap-1.5 mt-1">
          <QrCode className="w-3.5 h-3.5 text-[#A98A6C]" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#A98A6C] font-semibold">
            Mã QR Thiệp Riêng
          </span>
        </div>

        <h3 className="font-editorial text-2xl font-semibold text-[#7B111E] mt-1">
          {guest.salutation} {guest.name}
        </h3>
        <p className="text-xs text-[#6E5D5E] mt-0.5">
          {guest.group} · Xưng hô: <strong className="text-[#2B1F20]">{guest.pronoun}</strong>
        </p>

        {/* QR Image */}
        <div className="my-5 p-3.5 bg-white rounded-2xl shadow-inner border border-[#E6DCD8] inline-block mx-auto">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR Code" className="w-52 h-52 mx-auto rounded-lg" />
          ) : (
            <div className="w-52 h-52 flex items-center justify-center text-xs text-[#8C7A7B]">
              Đang tạo mã QR...
            </div>
          )}
        </div>

        <p className="text-[11px] font-mono text-[#8C7A7B] truncate mb-5 px-2">{inviteUrl}</p>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={downloadQR}
            className="py-2.5 px-4 rounded-full bg-[#7B111E] hover:bg-[#5E0C16] text-white text-xs tracking-wider uppercase font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải Ảnh QR</span>
          </button>

          <a
            href={inviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 rounded-full bg-white text-[#7B111E] border border-[#E6DCD8] hover:border-[#7B111E] text-xs tracking-wider uppercase font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Mở Thiệp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
