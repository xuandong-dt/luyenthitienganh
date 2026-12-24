// Phát file nghe theo từng đoạn (HTTP Range), để không vượt giới hạn dung lượng phản hồi của Vercel.
import { docDoanAmThanh } from '../lib/server.js';

export default async function handler(req, res) {
  try {
    const id = (req.query && req.query.id) || new URL(req.url, 'http://x').searchParams.get('id');
    const d = await docDoanAmThanh(id, req.headers.range);
    if (!d) { res.statusCode = 404; res.end('Không tìm thấy file nghe'); return; }
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', d.loai);
    res.setHeader('Cache-Control', 'private, max-age=86400');
    if (d.khongHopLe) { res.statusCode = 416; res.setHeader('Content-Range', 'bytes */' + d.tong); res.end(); return; }
    res.setHeader('Content-Length', String(d.buf.length));
    if (d.coRange || d.b < d.tong - 1) { res.statusCode = 206; res.setHeader('Content-Range', `bytes ${d.a}-${d.b}/${d.tong}`); }
    else res.statusCode = 200;
    res.end(d.buf);
  } catch (e) {
    console.error('audio', e);
    res.statusCode = 500; res.end('Lỗi máy chủ');
  }
}
