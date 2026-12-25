// Kết nối cơ sở dữ liệu Postgres (Neon) và tự tạo bảng ở lần chạy đầu.
import { LoiND } from './loi.js';

let _q = null;
let _khoiTao = null;

async function taoKetNoi() {
  if (process.env.PGLITE) { // chỉ dùng khi chạy thử trên máy
    const goi = '@electric-sql/pglite'; // tên để trong biến để Vercel không đóng gói thư viện này
    const { PGlite } = await import(goi);
    const db = new PGlite(process.env.PGLITE === 'memory' ? undefined : process.env.PGLITE);
    return async (text, params) => (await db.query(text, params)).rows;
  }
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new LoiND('Chưa kết nối cơ sở dữ liệu. Vào Vercel → dự án → Storage → tạo cơ sở dữ liệu Neon (Postgres), kết nối vào dự án rồi Redeploy.');
  const { neon } = await import('@neondatabase/serverless');
  const sql = neon(url);
  return (text, params) => sql.query(text, params);
}

const BANG = [
  `CREATE TABLE IF NOT EXISTS cai_dat (khoa text PRIMARY KEY, gia_tri text)`,
  `CREATE TABLE IF NOT EXISTS hoc_sinh (
     ma_hs text PRIMARY KEY, ho_ten text NOT NULL, lop text NOT NULL, khoi int NOT NULL,
     mat_khau text NOT NULL DEFAULT '', email text NOT NULL DEFAULT '', google_sub text NOT NULL DEFAULT '',
     ngay_tao double precision NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS phien (
     token text PRIMARY KEY, vai_tro text NOT NULL, ma_hs text NOT NULL DEFAULT '', het_han double precision NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS de_thi (
     ma_de text PRIMARY KEY, tieu_de text NOT NULL, khoi int NOT NULL, lop text NOT NULL DEFAULT '',
     thoi_gian int NOT NULL DEFAULT 0, bat_dau double precision NOT NULL DEFAULT 0, ket_thuc double precision NOT NULL DEFAULT 0,
     so_lan int NOT NULL DEFAULT 0, tron_cau boolean NOT NULL DEFAULT true, tron_da boolean NOT NULL DEFAULT true,
     hien_da text NOT NULL DEFAULT 'ngay', trang_thai text NOT NULL DEFAULT 'nhap', noi_dung jsonb NOT NULL,
     van_ban text NOT NULL DEFAULT '', thang_diem double precision NOT NULL DEFAULT 10, ngay_tao double precision NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS bai_lam (
     ma_bai text PRIMARY KEY, ma_de text NOT NULL, ma_hs text NOT NULL, ho_ten text NOT NULL DEFAULT '', lop text NOT NULL DEFAULT '',
     lan_thu int NOT NULL DEFAULT 1, bat_dau double precision NOT NULL, nop_luc double precision NOT NULL DEFAULT 0,
     cau_truc jsonb NOT NULL, tra_loi jsonb NOT NULL DEFAULT '{}'::jsonb, ket_qua jsonb, diem double precision,
     nhan_xet text NOT NULL DEFAULT '', trang_thai text NOT NULL DEFAULT 'dang_lam', gv_sua boolean NOT NULL DEFAULT false)`,
  `CREATE INDEX IF NOT EXISTS bai_lam_de ON bai_lam (ma_de)`,
  `CREATE INDEX IF NOT EXISTS bai_lam_hs ON bai_lam (ma_hs)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS bai_lam_dang ON bai_lam (ma_de, ma_hs) WHERE trang_thai IN ('dang_lam', 'dang_cham')`,
  `CREATE TABLE IF NOT EXISTS dem_sai (khoa text PRIMARY KEY, so int NOT NULL, het_han double precision NOT NULL)`,
  // phiên bản 2: cấu hình chống gian lận, giám sát khi làm bài, file nghe
  `ALTER TABLE de_thi ADD COLUMN IF NOT EXISTS cau_hinh jsonb NOT NULL DEFAULT '{}'::jsonb`,
  `ALTER TABLE bai_lam ADD COLUMN IF NOT EXISTS giam_sat jsonb NOT NULL DEFAULT '{}'::jsonb`,
  `CREATE TABLE IF NOT EXISTS am_thanh (
     id text PRIMARY KEY, ten text NOT NULL DEFAULT '', loai text NOT NULL DEFAULT 'audio/mpeg', kich_thuoc int NOT NULL,
     kich_phan int NOT NULL, so_phan int NOT NULL, xong boolean NOT NULL DEFAULT false, ngay_tao double precision NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS am_thanh_phan (id text NOT NULL, stt int NOT NULL, du_lieu text NOT NULL, PRIMARY KEY (id, stt))`,
  // phiên bản 3: bài nói của học sinh
  `ALTER TABLE am_thanh ADD COLUMN IF NOT EXISTS chu text NOT NULL DEFAULT ''`,
  `ALTER TABLE am_thanh ADD COLUMN IF NOT EXISTS ma_bai text NOT NULL DEFAULT ''`
];
const PHIEN_BAN = 3;

async function khoiTaoBang() {
  try {
    const r = await _q(`SELECT gia_tri FROM cai_dat WHERE khoa = 'PHIEN_BAN_CSDL'`, []);
    if (r[0] && Number(r[0].gia_tri) >= PHIEN_BAN) return;
  } catch (e) { /* chưa có bảng: tạo mới bên dưới */ }
  for (const lenh of BANG) await _q(lenh, []); // các lệnh đều chạy lại được nhiều lần
  await _q(`INSERT INTO cai_dat (khoa, gia_tri) VALUES ('PHIEN_BAN_CSDL', $1) ON CONFLICT (khoa) DO UPDATE SET gia_tri = EXCLUDED.gia_tri`, [String(PHIEN_BAN)]);
}

/** Chạy một câu lệnh SQL, trả về mảng các dòng. */
export async function q(text, params = []) {
  if (!_q) _q = await taoKetNoi();
  if (!_khoiTao) _khoiTao = khoiTaoBang().catch(e => { _khoiTao = null; throw e; });
  await _khoiTao;
  return _q(text, params);
}
