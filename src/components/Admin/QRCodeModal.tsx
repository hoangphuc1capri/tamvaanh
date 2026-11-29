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
      width: 400,
      margin: 2,
      color: {
        dark: '#183426',
        light: '#FAF7F2'
      }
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-sm bg-[#FAF7F2] rounded-3xl shadow-2xl p-6 border-2 border-vintage-gold/50 text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200/60 text-vintage-textMuted"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center gap-2 mb-1">
          <QrCode className="w-4 h-4 text-vintage-gold" />
          <span className="text-xs uppercase tracking-widest text-vintage-gold font-bold">
            MÃ£ QR Thiá»‡p RiÃªng
          </span>
        </div>

        <h3 className="font-serif text-xl font-bold text-vintage-deepGreen mt-1">
          {guest.name}
        </h3>
        <p className="text-xs text-vintage-ruby font-medium">
          {guest.side === 'bride' ? 'Tiá»‡c NhÃ  GÃ¡i (12/12)' : guest.side === 'groom' ? 'Tiá»‡c NhÃ  Trai (13/12)' : 'KhÃ¡ch Hai Há»'}
        </p>

        {/* QR Image */}
        <div className="my-5 p-4 bg-white rounded-2xl shadow-inner border border-vintage-gold/30 inline-block mx-auto">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR Code" className="w-56 h-56 mx-auto rounded-lg" />
          ) : (
            <div className="w-56 h-56 flex items-center justify-center text-xs text-gray-400">
              Äang táº¡o mÃ£...
            </div>
          )}
        </div>

        <p className="text-xs text-vintage-textMuted line-clamp-1 mb-4 px-2">
          {inviteUrl}
        </p>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={downloadQR}
            className="py-2.5 px-4 rounded-xl bg-vintage-deepGreen text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-vintage-green shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Táº£i áº¢nh QR</span>
          </button>

          <a
            href={inviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 rounded-xl bg-white text-vintage-deepGreen border border-vintage-gold/60 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-vintage-warmBg shadow-sm"
          >
            <ExternalLink className="w-4 h-4 text-vintage-ruby" />
            <span>Má»Ÿ Thiá»‡p</span>
          </a>
        </div>

      </div>
    </div>
  );
};


