# ⚙️ Texnika Olami

Kompyuter va smartfon qurilmalari haqida **interaktiv o'quv veb-sayti**.
Toza HTML, CSS va JavaScript yordamida yaratilgan — hech qanday kutubxona talab qilinmaydi.

![Texnika Olami](assets/og-image.png)

## ✨ Imkoniyatlar

- 💻 **Kompyuter qismlari** — 6 ta komponent haqida kartochkalar va batafsil ma'lumot (modal)
- 📱 **Smartfon qismlari** — displey, SoC, batareya, kamera va boshqalar
- 🔍 **Taqqoslash jadvali** — kompyuter va smartfon o'rtasidagi farqlar
- 🧠 **Interaktiv test** — 8 savol, natija bahosi bilan
- 🌙 **Tungi / kunduzgi rejim** — tanlov `localStorage`da saqlanadi
- 📊 **O'qish progressi** — sahifa bo'ylab harakatlanish chizig'i
- 📱 **To'liq moslashuvchan** — telefon, planshet va kompyuter uchun
- ♿ **Qulaylik** — klaviatura bilan boshqarish, `skip-link`, `aria` atributlari
- 🚀 **SEO tayyor** — Open Graph, Twitter Card, JSON-LD, sitemap, robots.txt

## 📁 Loyiha tuzilishi

```
asad/
├── index.html          # Asosiy sahifa
├── 404.html            # Xatolik sahifasi
├── css/
│   └── style.css       # Barcha stillar
├── js/
│   └── app.js          # Ma'lumotlar, test, modal, mavzu
├── assets/             # Favicon, ikonkalar, OG rasm
├── vercel.json         # Vercel sozlamalari (kesh, xavfsizlik)
├── site.webmanifest    # PWA manifest
├── robots.txt
├── sitemap.xml
└── package.json
```

## 🖥️ Lokal ishga tushirish

Eng oddiy usul — `index.html` faylini brauzerda ochish.

Yoki lokal server bilan (tavsiya etiladi):

```bash
# Python o'rnatilgan bo'lsa
python -m http.server 3000

# yoki Node.js bilan
npm run dev
```

So'ng brauzerda: `http://localhost:3000`

## ☁️ Vercel'ga joylash (deploy)

Loyiha **statik sayt** sifatida tayyor — Vercel uni qo'shimcha sozlashsiz qabul qiladi.

### 1-variant: GitHub orqali (eng qulay)

1. GitHub'da yangi repository yarating.
2. Loyihani yuklang:
   ```bash
   git init
   git add .
   git commit -m "Texnika Olami loyihasi"
   git branch -M main
   git remote add origin https://github.com/FOYDALANUVCHI/texnika-olami.git
   git push -u origin main
   ```
3. [vercel.com](https://vercel.com) → **Add New → Project** → repozitoriyni tanlang.
4. Sozlamalar:
   - **Framework Preset:** `Other`
   - **Build Command:** bo'sh qoldiring
   - **Output Directory:** bo'sh qoldiring (yoki `.`)
   - **Install Command:** bo'sh qoldiring
5. **Deploy** tugmasini bosing. Tayyor! 🎉

### 2-variant: Vercel CLI orqali

```bash
npm i -g vercel
vercel login
vercel          # preview
vercel --prod   # production
```

### 3-variant: Drag & Drop

[vercel.com/new](https://vercel.com/new) sahifasida loyiha papkasini sudrab tashlang.

## ⚙️ Deploydan keyin almashtirish kerak bo'lgan joylar

Sayt domeni `texnika-olami.vercel.app` deb yozilgan. O'z domeningiz yoki Vercel havolangiz bilan almashtiring:

| Fayl | Qatorlar |
|------|----------|
| `index.html` | `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` |
| `robots.txt` | `Sitemap:` manzili |
| `sitemap.xml` | `<loc>` manzili |

> Masalan, Vercel bergan havola `https://asad-texnika.vercel.app` bo'lsa — hamma joyda shu manzilni ishlating.

## 🎨 Ranglarni o'zgartirish

Barcha ranglar `css/style.css` faylining boshidagi CSS o'zgaruvchilarida:

```css
:root {
  --primary: #4f7cff;   /* asosiy ko'k */
  --primary-2: #22d3ee; /* moviy */
  --accent: #a855f7;    /* binafsha */
  --bg: #080b14;        /* fon */
}
```

Kunduzgi rejim ranglari `html[data-theme="light"]` blokida.

## ➕ Yangi ma'lumot qo'shish

Qurilma kartochkalari `js/app.js` faylidagi massivlarda saqlanadi:

```js
const PC_PARTS = [
  {
    icon: "🧠",
    title: "Protsessor (CPU)",
    tag: "Miya",
    short: "Qisqa tavsif",
    desc: "Batafsil tavsif...",
    specs: [["Parametr", "Qiymat"]]
  }
];
```

Shu massivga yangi obyekt qo'shsangiz — kartochka avtomatik paydo bo'ladi.
Test savollari `QUESTIONS` massivida.

## 📄 Litsenziya

MIT — o'quv maqsadida erkin foydalanish mumkin.
