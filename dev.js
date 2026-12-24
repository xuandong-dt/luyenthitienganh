// Chạy thử trên máy (không cần Vercel): npm install && npm run dev  → mở http://localhost:3000
// Dữ liệu thử lưu trong thư mục .du-lieu-thu (dùng PGlite thay cho Neon). Lần đầu mở trang sẽ được hỏi tạo mật khẩu giáo viên.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import handler from './api/rpc.js';
import audio from './api/audio.js';

if (fs.existsSync('.env')) for (const l of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
  const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}
if (!process.env.DATABASE_URL && !process.env.POSTGRES_URL && !process.env.PGLITE) process.env.PGLITE = './.du-lieu-thu';
const LOAI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.ico': 'image/x-icon' };

http.createServer(async (req, res) => {
  if (req.url.startsWith('/api/audio')) {
    req.query = Object.fromEntries(new URL(req.url, 'http://x').searchParams);
    return audio(req, res);
  }
  if (req.url.startsWith('/api/rpc')) {
    let s = ''; for await (const c of req) s += c;
    req.body = s;
    res.status = c => { res.statusCode = c; return res; };
    res.json = o => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(o)); };
    return handler(req, res);
  }
  const p = path.join('public', decodeURIComponent(req.url.split('?')[0]) === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith('public') || !fs.existsSync(p)) { res.statusCode = 404; return res.end('Không tìm thấy'); }
  res.setHeader('content-type', LOAI[path.extname(p)] || 'application/octet-stream');
  fs.createReadStream(p).pipe(res);
}).listen(process.env.PORT || 3000, () => console.log('Đang chạy: http://localhost:' + (process.env.PORT || 3000)));
