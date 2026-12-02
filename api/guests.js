import { neon } from '@neondatabase/serverless';

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  // Handle missing DB gracefully
}
const sql = DATABASE_URL ? neon(DATABASE_URL) : null;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const rows = await sql`
        SELECT id, name, salutation, COALESCE(pronoun, 'bạn') as pronoun, self_pronoun as "selfPronoun", side, guest_group as "group", phone, note, slug, created_at as "createdAt"
        FROM guests
        ORDER BY created_at DESC;
      `;
      return res.status(200).json(rows);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const b = req.body;
      await sql`
        INSERT INTO guests (id, name, salutation, pronoun, self_pronoun, side, guest_group, phone, note, slug, created_at)
        VALUES (${b.id}, ${b.name}, ${b.salutation}, ${b.pronoun || 'bạn'}, ${b.selfPronoun || null}, ${b.side || null}, ${b.group || 'Bạn bè'}, ${b.phone || null}, ${b.note || null}, ${b.slug}, ${b.createdAt || Date.now()})
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          salutation = EXCLUDED.salutation,
          pronoun = EXCLUDED.pronoun,
          self_pronoun = EXCLUDED.self_pronoun,
          side = EXCLUDED.side,
          guest_group = EXCLUDED.guest_group,
          phone = EXCLUDED.phone,
          note = EXCLUDED.note,
          slug = EXCLUDED.slug;
      `;
      return res.status(200).json({ success: true, guest: b });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const guestId = id || req.query.id;
      await sql`DELETE FROM guests WHERE id = ${guestId};`;
      return res.status(200).json({ success: true, id: guestId });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}

