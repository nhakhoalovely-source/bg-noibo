// Service worker tối giản của app Lovely Đối tác (chỉ phục vụ doitac.html).
// Không lưu đệm gì: luôn lấy bản mới từ mạng, nên không có chuyện kẹt bản cũ.
// Có nó thì Chrome / Samsung Internet trên Android nhận đây là app cài được và bật hộp "Cài đặt" 1 chạm.
const OFFLINE = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  + '<title>Lovely Đối tác</title><body style="margin:0;font-family:system-ui,sans-serif;background:#0B5E63;color:#fff;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px">'
  + '<div><h2 style="margin:0 0 8px">Không có kết nối mạng</h2><p style="margin:0 0 18px;opacity:.85">Kiểm tra Wi‑Fi hoặc 4G rồi thử lại.</p>'
  + '<button onclick="location.reload()" style="border:0;border-radius:999px;background:#E2C07F;color:#073F43;font-weight:700;font-size:15px;padding:12px 22px">Thử lại</button></div></body>';
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
