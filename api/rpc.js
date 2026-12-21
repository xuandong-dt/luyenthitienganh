// Điểm vào duy nhất của máy chủ: trang web gửi { fn, args } và nhận { ok, data } hoặc { ok: false, error }.
import { API, LoiND } from '../lib/server.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'Chỉ nhận POST.' }); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const { fn, args } = body || {};
  const f = Object.prototype.hasOwnProperty.call(API, fn) ? API[fn] : null;
  if (!f) { res.status(404).json({ ok: false, error: 'Không có chức năng này.' }); return; }
  try {
    const data = await f(...(Array.isArray(args) ? args : []));
    res.status(200).json({ ok: true, data: data === undefined ? null : data });
  } catch (e) {
    if (e instanceof LoiND) { res.status(200).json({ ok: false, error: e.message }); return; }
    console.error(fn, e);
    res.status(500).json({ ok: false, error: 'Lỗi máy chủ: ' + (e && e.message ? e.message : String(e)) });
  }
}
