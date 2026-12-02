import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;
const sql = DATABASE_URL ? neon(DATABASE_URL) : null;

function neonApiPlugin() {
  return {
    name: 'neon-api-plugin',
    configureServer(server: any) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        const url = new URL(req.url, `http://${req.headers.host}`);

        if (!url.pathname.startsWith('/api/')) {
          return next();
        }

        const sendJson = (data: any, status = 200) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        };

        if (!sql) {
          return sendJson({ error: 'DATABASE_URL not configured, using local storage' }, 503);
        }

        const getBody = (): Promise<any> => {
          return new Promise((resolve) => {
            let body = '';
            req.on('data', (chunk: any) => { body += chunk; });
            req.on('end', () => {
              try {
                resolve(body ? JSON.parse(body) : {});
              } catch {
                resolve({});
              }
            });
          });
        };

        if (req.method === 'GET' && url.pathname === '/api/guests') {
          try {
            const rows = await sql`
              SELECT id, name, salutation, COALESCE(pronoun, 'bạn') as pronoun, self_pronoun as "selfPronoun", side, guest_group as "group", phone, note, slug, created_at as "createdAt"
              FROM guests
              ORDER BY created_at DESC;
            `;
            return sendJson(rows);
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        if (req.method === 'POST' && url.pathname === '/api/guests') {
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
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        if (req.method === 'DELETE' && url.pathname.startsWith('/api/guests/')) {
          try {
            const id = url.pathname.split('/').pop();
            await sql`DELETE FROM guests WHERE id = ${id};`;
            return sendJson({ success: true, id });
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        if (req.method === 'GET' && url.pathname === '/api/wishes') {
          try {
            const rows = await sql`
              SELECT id, guest_name as "guestName", content, COALESCE(attendance, 'attending') as attendance, companion, likes, side, created_at as "createdAt"
              FROM wishes
              ORDER BY created_at DESC;
            `;
            return sendJson(rows);
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        if (req.method === 'POST' && url.pathname === '/api/wishes') {
          try {
            const b = await getBody();
            if (url.searchParams.get('action') === 'like' || b.action === 'like') {
              await sql`UPDATE wishes SET likes = likes + 1 WHERE id = ${b.id};`;
              return sendJson({ success: true });
            }
            await sql`
              INSERT INTO wishes (id, guest_name, content, attendance, companion, likes, side, created_at)
              VALUES (${b.id}, ${b.guestName}, ${b.content}, ${b.attendance || 'attending'}, ${b.companion || null}, ${b.likes || 1}, ${b.side || null}, ${b.createdAt || Date.now()})
              ON CONFLICT (id) DO NOTHING;
            `;
            return sendJson({ success: true, wish: b });
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        if (req.method === 'DELETE' && url.pathname.startsWith('/api/wishes')) {
          try {
            const id = url.searchParams.get('id') || url.pathname.split('/').pop();
            await sql`DELETE FROM wishes WHERE id = ${id};`;
            return sendJson({ success: true, id });
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), neonApiPlugin()],
  build: {
    outDir: 'dist',
  },
});
