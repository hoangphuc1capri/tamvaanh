import { Guest, Wish } from '../types';
import { getStoredGuests, saveStoredGuests, getStoredWishes, saveStoredWishes } from './storage';

export async function fetchGuests(): Promise<Guest[]> {
  try {
    const res = await fetch('/api/guests');
    if (res.ok) {
      const data: Guest[] = await res.json();
      saveStoredGuests(data);
      return data;
    }
  } catch {
    // Fallback to localStorage
  }
  return getStoredGuests();
}

export async function saveGuest(guest: Guest): Promise<void> {
  const localGuests = getStoredGuests();
  const existingIdx = localGuests.findIndex((g) => g.id === guest.id);
  const updatedGuests =
    existingIdx >= 0
      ? localGuests.map((g) => (g.id === guest.id ? guest : g))
      : [guest, ...localGuests];
  saveStoredGuests(updatedGuests);

  try {
    await fetch('/api/guests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(guest),
    });
  } catch {
    // Saved locally
  }
}

export async function deleteGuest(id: string): Promise<void> {
  const localGuests = getStoredGuests().filter((g) => g.id !== id);
  saveStoredGuests(localGuests);

  try {
    await fetch(`/api/guests/${id}`, { method: 'DELETE' });
  } catch {
    // Deleted locally
  }
}

export async function fetchWishes(): Promise<Wish[]> {
  try {
    const res = await fetch('/api/wishes');
    if (res.ok) {
      const data: Wish[] = await res.json();
      saveStoredWishes(data);
      return data;
    }
  } catch {
    // Fallback to localStorage
  }
  return getStoredWishes();
}

export async function sendWish(wish: Wish): Promise<void> {
  const localWishes = [wish, ...getStoredWishes()];
  saveStoredWishes(localWishes);

  try {
    await fetch('/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(wish),
    });
  } catch {
    // Saved locally
  }
}

export async function likeWish(id: string): Promise<void> {
  const localWishes = getStoredWishes().map((w) =>
    w.id === id ? { ...w, likes: w.likes + 1 } : w
  );
  saveStoredWishes(localWishes);

  try {
    await fetch('/api/wishes?action=like', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action: 'like' }),
    });
  } catch {
    // Updated locally
  }
}

export async function deleteWish(id: string): Promise<void> {
  const localWishes = getStoredWishes().filter((w) => w.id !== id);
  saveStoredWishes(localWishes);

  try {
    await fetch(`/api/wishes?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch {
    // Deleted locally
  }
}
