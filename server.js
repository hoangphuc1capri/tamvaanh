import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;
const sql = DATABASE_URL ? neon(DATABASE_URL) : null;

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  // JSON helper
  const sendJson = (data, status = 200) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify(data));
  };

  const getBody = () => {
    return new Promise((resolve) => {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try { resolve(body ? JSON.parse(body) : {}); }
        catch { resolve({}); }
      });
    });
  };

  // CORS headers
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  // --- API Endpoints ---
  if (pathname === '/api/guests' && req.method === 'GET') {
    try {
      const rows = await sql`
        SELECT id, name, salutation, COALESCE(pronoun, 'bạn') as pronoun, self_pronoun as "selfPronoun", side, guest_group as "group", phone, note, slug, created_at as "createdAt"
        FROM guests
        ORDER BY created_at DESC;
      `;
      return sendJson(rows);
    } catch (err) {
      return sendJson({ error: err.message }, 500);
    }
  }

  if (pathname === '/api/guests' && req.method === 'POST') {
    try {
      const b = await getBody();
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
      return sendJson({ success: true, guest: b });
    } catch (err) {
      return sendJson({ error: err.message }, 500);
    }
  }

  if (pathname.startsWith('/api/guests/') && req.method === 'DELETE') {
    try {
      const id = pathname.split('/').pop();
      await sql`DELETE FROM guests WHERE id = ${id};`;
      return sendJson({ success: true, id });
    } catch (err) {
      return sendJson({ error: err.message }, 500);
    }
  }

  if (pathname === '/api/wishes' && req.method === 'GET') {
    try {
      try {
        await sql`
          DELETE FROM wishes 
          WHERE id IN ('w-1', 'w-2', 'w-3') 
             OR guest_name IN ('Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí');
        `;
      } catch (e) {}

      const rows = await sql`
        SELECT id, guest_name as "guestName", content, COALESCE(attendance, 'attending') as attendance, companion, likes, side, created_at as "createdAt"
        FROM wishes
        WHERE id NOT IN ('w-1', 'w-2', 'w-3')
          AND guest_name NOT IN ('Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí')
        ORDER BY created_at DESC;
      `;
      return sendJson(rows);
    } catch (err) {
      return sendJson({ error: err.message }, 500);
    }
  }

  if (pathname === '/api/wishes' && req.method === 'POST') {
    try {
      const b = await getBody();
      if (parsedUrl.searchParams.get('action') === 'like' || b.action === 'like') {
        await sql`UPDATE wishes SET likes = likes + 1 WHERE id = ${b.id};`;
        return sendJson({ success: true });
      }
      await sql`
        INSERT INTO wishes (id, guest_name, content, attendance, companion, likes, side, created_at)
        VALUES (${b.id}, ${b.guestName}, ${b.content}, ${b.attendance || 'attending'}, ${b.companion || null}, ${b.likes || 1}, ${b.side || null}, ${b.createdAt || Date.now()})
        ON CONFLICT (id) DO NOTHING;
      `;
      return sendJson({ success: true, wish: b });
    } catch (err) {
      return sendJson({ error: err.message }, 500);
    }
  }

  if (pathname.startsWith('/api/wishes') && req.method === 'DELETE') {
    try {
      const id = parsedUrl.searchParams.get('id') || pathname.split('/').pop();
      await sql`DELETE FROM wishes WHERE id = ${id};`;
      return sendJson({ success: true, id });
    } catch (err) {
      return sendJson({ error: err.message }, 500);
    }
  }

  if (pathname === '/api/wishes/like' && req.method === 'POST') {
    try {
      const b = await getBody();
      await sql`UPDATE wishes SET likes = likes + 1 WHERE id = ${b.id};`;
      return sendJson({ success: true });
    } catch (err) {
      return sendJson({ error: err.message }, 500);
    }
  }

  // --- Static Files ---
  let filePath = path.join(__dirname, 'dist', pathname === '/' ? 'index.html' : pathname);
  
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // SPA Fallback to index.html
      filePath = path.join(__dirname, 'dist', 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500);
        res.end('Server Error');
      } else {
        if (contentType === 'text/html' && (pathname.toLowerCase().includes('/nha-gai') || parsedUrl.searchParams.get('side') === 'bride')) {
          const brideTitle = 'Thiệp Mời Thành Hôn | Vân Anh &amp; Minh Tâm — 17.12.2026';
          const brideDesc = 'Gia đình Ông Vũ Ngọc Phương &amp; Bà Nguyễn Thị Lành trân trọng kính mời Quý khách đến dự lễ Thành Hôn của hai cháu Vân Anh &amp; Minh Tâm — 11:00, Thứ Năm · 17.12.2026 tại Thôn 16, Hòa Ninh, Lâm Đồng.';
          let html = content.toString('utf-8');
          html = html
            .replace(/<title>[\s\S]*?<\/title>/i, `<title>${brideTitle}</title>`)
            .replace(/<meta name="title" content="[^"]*"\s*\/?>/i, `<meta name="title" content="${brideTitle}" />`)
            .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${brideDesc}" />`)
            .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${brideTitle}" />`)
            .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${brideDesc}" />`)
            .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${brideTitle}" />`)
            .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${brideDesc}" />`);
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          return res.end(html, 'utf-8');
        }
        if (contentType === 'text/html' && (pathname.toLowerCase().includes('/admin') || parsedUrl.searchParams.get('admin') === 'true')) {
          const adminTitle = 'Quản Trị Thiệp Cưới | Minh Tâm &amp; Vân Anh';
          const adminDesc = 'Trang quản lý danh sách khách mời, tạo link thiệp mời cá nhân hóa và theo dõi lời chúc ngày cưới của Minh Tâm &amp; Vân Anh.';
          let html = content.toString('utf-8');
          html = html
            .replace(/<title>[\s\S]*?<\/title>/i, `<title>${adminTitle}</title>`)
            .replace(/<meta name="title" content="[^"]*"\s*\/?>/i, `<meta name="title" content="${adminTitle}" />`)
            .replace(/<meta name="robots" content="[^"]*"\s*\/?>/i, `<meta name="robots" content="noindex, nofollow" />`)
            .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${adminDesc}" />`)
            .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${adminTitle}" />`)
            .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${adminDesc}" />`)
            .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${adminTitle}" />`)
            .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${adminDesc}" />`);
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          return res.end(html, 'utf-8');
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content, 'utf-8');
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

