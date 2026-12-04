# Kolizey sayti (sayt → Telegram bot voronkasi)

Sayt: https://kolizey-uzb.vercel.app

Chindan avtokran sayti asosida qurilgan statik sayt (HTML + CSS + vanilla JS). Vercel'ga push qilinganda avtomatik deploy bo'ladi.

## Ishga tushirish uchun to'ldiriladigan sozlamalar — `site.js` boshidagi `KLZ`

| Kalit | Nima | Qayerdan |
|---|---|---|
| `BOT` | Kolizey bot username (@ siz) | BotFather |
| `FLOW` | `qolip` — bot yo'nalish ID si bilan bir xil | Geron → bot sozlamalari |
| `TRACK` | `https://geron-wheat.vercel.app/api/hook/tgbot/<hook>/track` | Geron → Kolizey → Telegram bot |
| `PIXEL` | Kolizey Pixel (dataset) ID | Meta Events Manager |
| `CALL` | `https://geron-wheat.vercel.app/api/call/<call key>` | Geron (geron_hooks) |
| `PHONE`, `PHONE_TXT` | Kolizey telefoni | Kolizey |

Bo'sh qoldirilgan kalitlar xavfsiz: bot yo'q bo'lsa tugma pastki blokka olib boradi, telefon yo'q bo'lsa qo'ng'iroq tugmalari yashirinadi, Pixel yo'q bo'lsa kuzatuv ishlamaydi.

## Geron'da qilinishi kerak
`app/api/hook/tgbot/[key]/track/route.ts` → `capiContact` ichidagi `event_source_url` Chindan manziliga qattiq yozilgan. Kolizey ulanishidan oldin uni loyiha sayt manzilidan olinadigan qilish kerak (yo'riqnoma 3.3, 7-qadam).
