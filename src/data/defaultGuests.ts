import { Guest, Wish } from '../types';

export const defaultGuests: Guest[] = [
  {
    id: 'guest-1',
    name: 'Chị Lan',
    salutation: 'Gửi',
    pronoun: 'chị',
    group: 'Bạn bè',
    slug: 'chi-lan',
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'guest-2',
    name: 'Hoàng Anh',
    salutation: 'Gửi',
    pronoun: 'bạn',
    group: 'Đồng nghiệp',
    slug: 'hoang-anh',
    createdAt: Date.now() - 86400000 * 2,
  },
];

export const defaultWishes: Wish[] = [];
