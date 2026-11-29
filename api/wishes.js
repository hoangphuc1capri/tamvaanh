import { neon } from '@neondatabase/serverless';

const DATABASE_URL = process.env.DATABASE_URL;
const sql = DATABASE_URL ? neon(DATABASE_URL) : null;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    try {
      // Purge fake wishes permanently from DB
      try {
        await sql`
          DELETE FROM wishes 
          WHERE id IN ('w-1', 'w-2', 'w-3') 
             OR guest_name IN ('Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí');
        `;
      } catch (e) {
        // ignore delete failure
      }

      const rows = await sql`
        SELECT id, guest_name as "guestName", content, COALESCE(attendance, 'attending') as attendance, companion, likes, side, created_at as "createdAt"
        FROM wishes
        WHERE id NOT IN ('w-1', 'w-2', 'w-3')
          AND guest_name NOT IN ('Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí')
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
      if (req.query.action === 'like' || b.action === 'like') {
        await sql`UPDATE wishes SET likes = likes + 1 WHERE id = ${b.id};`;
        return res.status(200).json({ success: true });
      }

      await sql`
        INSERT INTO wishes (id, guest_name, content, attendance, companion, likes, side, created_at)
        VALUES (${b.id}, ${b.guestName}, ${b.content}, ${b.attendance || 'attending'}, ${b.companion || null}, ${b.likes || 1}, ${b.side || null}, ${b.createdAt || Date.now()})
        ON CONFLICT (id) DO NOTHING;
      `;
      return res.status(200).json({ success: true, wish: b });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const wishId = req.query.id;
      await sql`DELETE FROM wishes WHERE id = ${wishId};`;
      return res.status(200).json({ success: true, id: wishId });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}

