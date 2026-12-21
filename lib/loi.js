/** Lỗi có thông báo dành cho người dùng (hiện nguyên văn trên trang). */
export class LoiND extends Error {}
export const loi = m => { throw new LoiND(m); };
