import { Guest, Wish } from '../types';
import { defaultGuests } from '../data/defaultGuests';
import { weddingData } from '../data/weddingInfo';

const GUESTS_KEY = 'tam_anh_wedding_guests_v2';
const WISHES_KEY = 'tam_anh_wedding_wishes_v2';

export function getStoredGuests(): Guest[] {
  try {
    const raw = localStorage.getItem(GUESTS_KEY);
    if (!raw) {
      localStorage.setItem(GUESTS_KEY, JSON.stringify(defaultGuests));
      return defaultGuests;
    }
    const parsed: Guest[] = JSON.parse(raw);
    return parsed.map((g) => ({
      ...g,
      pronoun: g.pronoun || 'bạn',
    }));
  } catch {
    return defaultGuests;
  }
}

export function saveStoredGuests(guests: Guest[]): void {
  try {
    localStorage.setItem(GUESTS_KEY, JSON.stringify(guests));
  } catch (e) {
    console.error('Failed to save guests', e);
  }
}

export function getStoredWishes(): Wish[] {
  try {
    const raw = localStorage.getItem(WISHES_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStoredWishes(wishes: Wish[]): void {
  try {
    localStorage.setItem(WISHES_KEY, JSON.stringify(wishes));
  } catch (e) {
    console.error('Failed to save wishes', e);
  }
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 50);
}

export function getCoupleWeTerm(pronoun: string, customSelfPronoun?: string): string {
  const custom = (customSelfPronoun || '').trim();
  if (custom) return custom;

  const normalized = (pronoun || 'bạn').trim().toLowerCase();
  if (/(^|\s)(cô|chú|bác|ông|bà|co|chu|bac|ong|ba)(\s|\/|$)/.test(normalized)) {
    return 'chúng con';
  }
  if (/(^|\s)(anh|chị|chi)(\s|\/|$)/.test(normalized)) {
    return 'chúng em';
  }
  if (/(^|\s)em(\s|\/|$)/.test(normalized)) {
    return 'anh chị';
  }
  return 'chúng mình';
}

export function getCoupleSelfTerm(pronoun: string, customSelfPronoun?: string): string {
  const custom = (customSelfPronoun || '').trim();
  if (custom) {
    const lower = custom.toLowerCase();
    if (lower === 'chúng mình') return 'hai đứa mình';
    if (lower === 'chúng em') return 'hai đứa em';
    if (lower === 'chúng con') return 'hai đứa con';
    if (lower === 'chúng cháu') return 'hai đứa cháu';
    return custom;
  }

  const normalized = (pronoun || 'bạn').trim().toLowerCase();
  if (/(^|\s)(cô|chú|bác|ông|bà|co|chu|bac|ong|ba)(\s|\/|$)/.test(normalized)) {
    return 'hai đứa con';
  }
  if (/(^|\s)(anh|chị|chi)(\s|\/|$)/.test(normalized)) {
    return 'hai đứa em';
  }
  if (/(^|\s)em(\s|\/|$)/.test(normalized)) {
    return 'anh chị';
  }
  return 'hai đứa mình';
}

export function capitalizeFirst(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function generateInviteUrl(guest: Guest): string {
  const origin = window.location.origin;
  const p = encodeURIComponent(guest.pronoun || 'bạn');
  const s = guest.selfPronoun ? `&s=${encodeURIComponent(guest.selfPronoun)}` : '';
  const basePath = guest.side === 'bride' ? '/nha-gai' : '/';
  return `${origin}${basePath}?to=${guest.slug}&p=${p}${s}`;
}

export function generateZaloMessage(guest: Guest): string {
  const inviteUrl = generateInviteUrl(guest);
  const pronoun = guest.pronoun || 'bạn';

  if (guest.side === 'bride') {
    return `💌 ${guest.salutation || 'Kính gửi'} ${guest.name},\n\nGia đình Ông ${weddingData.brideParents.father} & Bà ${weddingData.brideParents.mother} trân trọng kính mời ${pronoun} đến dự lễ ${weddingData.brideParents.ceremonyTitle} chung vui cùng hai cháu ${weddingData.couple.bride.shortName} & ${weddingData.couple.groom.shortName}.\n\n🗓 Thời gian: ${weddingData.event.fullDateStr}\n📍 Địa điểm: ${weddingData.event.venueName} — ${weddingData.event.address}\n🗺 Bản đồ chỉ đường: ${weddingData.event.googleMapsUrl}\n\nThiệp mời điện tử kính gửi ${guest.name} tại đây:\n👉 ${inviteUrl}\n\nSự hiện diện của ${pronoun} là niềm vinh hạnh lớn cho gia đình chúng tôi! ❤️`;
  }

  return `💌 ${guest.salutation || 'Gửi'} ${guest.name},\n\nHành trình 10 Years Love Story của ${weddingData.couple.groom.shortName} & ${weddingData.couple.bride.shortName} sắp bước sang một chương mới hạnh phúc hơn – chương của "Vợ và Chồng".\n\n🗓 Thời gian: ${weddingData.event.fullDateStr}\n📍 Địa điểm: ${weddingData.event.venueName} — ${weddingData.event.address}\n🗺 Bản đồ chỉ đường: ${weddingData.event.googleMapsUrl}\n\nThiệp mời điện tử dành riêng cho ${guest.name} tại đây:\n👉 ${inviteUrl}\n\nSự hiện diện của ${pronoun} là mảnh ghép hoàn hảo nhất cho ngày vui của ${getCoupleWeTerm(pronoun, guest.selfPronoun)}! ❤️`;
}
