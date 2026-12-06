/* بيعمل صورة المعاينة (Open Graph) 1200×630 → site/assets/img/og-image.jpg
   من لوجو واسم وسطر تعريفي الموقع (data.js). التشغيل: node tools/make-og.js  (محتاج playwright) */
const fs = require("fs"), path = require("path");
const {chromium} = require("playwright");
const root = path.join(__dirname, "..", "site");
const txt = fs.readFileSync(path.join(root, "data/data.js"), "utf8");
const S = JSON.parse(txt.replace(/^\/\*[\s\S]*?\*\/\s*/, "").replace(/^window\.STUDIO_DATA\s*=\s*/, "").replace(/;\s*$/, "")).site;
const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const font = n => fs.readFileSync(path.join(root, "assets/fonts", n + ".woff2"), "base64");
const logo = fs.readFileSync(path.join(root, S.logo || "assets/img/logo.svg"), "base64");
// الصورة الشخصية: بتتاخد زي ما هي من غير أي تعديل (بس بتتصغّر للعرض). لو الأصل الكبير موجود في originals/ بنستخدمه عشان الجودة.
const big = path.join(__dirname, "..", "originals", "photo-v22-original.jpg");
const photoFile = fs.existsSync(big) ? big : path.join(root, S.photo || "assets/img/photo.jpg");
const photo = fs.readFileSync(photoFile).toString("base64");
const A1 = S.accent || "#FDC713", A2 = S.accent2 || "#F58220";
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Cairo;font-weight:200 1000;src:url(data:font/woff2;base64,${font("cairo-arabic")})}
@font-face{font-family:Cairo;font-weight:200 1000;src:url(data:font/woff2;base64,${font("cairo-latin")});unicode-range:U+0000-00FF}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:radial-gradient(900px 500px at 85% 0%,${A1}2b,transparent 60%),radial-gradient(700px 420px at 0% 100%,${A2}26,transparent 60%),#0c0c10;color:#f4f4f6;font-family:Cairo,sans-serif;display:flex;align-items:center;justify-content:center;gap:64px;padding:0 80px;direction:ltr}
.ring{flex:none;padding:10px;border-radius:50px;background:#15151b;border:1px solid #2a2a33;box-shadow:0 26px 44px -20px rgba(0,0,0,.7),0 3px 8px rgba(0,0,0,.35)}
.ring img{display:block;width:420px;height:420px;border-radius:40px;object-fit:cover}
.txt{flex:1;display:flex;flex-direction:column;gap:18px;align-items:flex-start;text-align:left}
.txt .logo{width:190px;height:auto}
h1{font-size:76px;font-weight:800;line-height:1.05;letter-spacing:-.01em;white-space:nowrap}
h1 b{background:linear-gradient(90deg,${A1},${A2});-webkit-background-clip:text;color:transparent}
.role{font-size:34px;font-weight:700;color:#e9e9ee}
.tag{direction:rtl;text-align:left;font-size:30px;font-weight:600;color:#b9b9c4;line-height:1.5}
</style>
<div class="ring"><img src="data:image/jpeg;base64,${photo}" alt=""></div>
<div class="txt"><img class="logo" src="data:image/svg+xml;base64,${logo}" alt="">
<h1>${esc((S.nameEn || S.name).replace(/ Studio$/, ""))} <b>Studio</b></h1>
<div class="role">${esc(S.tagline || S.name)}</div>
<div class="tag">كل اللي يحتاجه الجرافيك ديزاينر في مكان واحد</div></div>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1200, height: 630}});
  await p.setContent(html); await p.waitForTimeout(400);
  await p.screenshot({path: path.join(root, "assets/img/og-image.jpg"), type: "jpeg", quality: 82});
  await b.close(); console.log("og-image.jpg اتعمل");
})();
