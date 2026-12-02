export type WeddingSide = 'bride' | 'groom';

export interface Guest {
  id: string;
  name: string;             // e.g. "Chị Lan", "Minh Tuấn", "Gia đình Anh Hùng"
  salutation: string;       // e.g. "Gửi", "Thân gửi", "Kính gửi"
  pronoun: string;          // e.g. "bạn", "chị", "anh", "em", "anh/chị", "cô", "chú", "bác"
  selfPronoun?: string;     // e.g. "chúng mình", "chúng em", "chúng con", "chúng cháu", "anh chị"
  side?: WeddingSide;
  group: string;
  phone?: string;
  note?: string;
  slug: string;
  createdAt: number;
}

export interface Wish {
  id: string;
  guestName: string;
  content: string;
  attendance?: 'attending' | 'declined' | 'maybe';
  companion?: string;
  createdAt: number;
  likes: number;
  side?: WeddingSide;
}

export interface LoveChapter3D {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface GalleryPhoto {
  src: string;
  title: string;
  caption: string;
  concept: 'studio' | 'draped';
  tag: string;
}
