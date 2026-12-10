// علامة التوثيق: وردة 12 ضلع + صح (بتتحسب هنا بدل ما نكتب المسار يدوي)
const VERIFIED_SVG = (() => {
  const pts = Array.from({length: 96}, (_, i) => { const a = Math.PI * 2 * i / 96, r = 10 + 1.1 * Math.cos(8 * a); return (12 + r * Math.cos(a)).toFixed(2) + "," + (12 + r * Math.sin(a)).toFixed(2); });
  return `<svg class="verified" viewBox="0 0 24 24" role="img" aria-label="صاحب الموقع"><title>صاحب الموقع</title><path d="M${pts.join("L")}Z" fill="#1d9bf0"/><path d="M7.4 12.4l3 3 6.2-6.6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
})();
/* أيقونات السوشيال: اللوجوهات الرسمية لكل منصة (مسارات Bootstrap Icons — MIT، viewBox 16×16، تتلوّن بـ currentColor).
   بتتعرف من اسم الموقع في اللينك. لو الموقع مش معروف بيظهر اسمه كنص */
const SOCIAL_ICONS = {
  youtube:'<path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z"/>',
  instagram:'<path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>',
  facebook:'<path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>',
  linkedin:'<path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>',
  tiktok:'<path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"/>',
  whatsapp:'<path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>',
  behance:'<path d="M4.654 3c.461 0 .887.035 1.278.14.39.07.711.216.996.391s.497.426.641.747c.14.32.216.711.216 1.137 0 .496-.106.922-.356 1.242-.215.32-.566.606-.997.817.606.176 1.067.496 1.348.922s.461.957.461 1.563c0 .496-.105.922-.285 1.278a2.3 2.3 0 0 1-.782.887c-.32.215-.711.39-1.137.496a5.3 5.3 0 0 1-1.278.176L0 12.803V3zm-.285 3.978c.39 0 .71-.105.957-.285.246-.18.355-.497.355-.887 0-.216-.035-.426-.105-.567a1 1 0 0 0-.32-.355 1.8 1.8 0 0 0-.461-.176c-.176-.035-.356-.035-.567-.035H2.17v2.31c0-.005 2.2-.005 2.2-.005zm.105 4.193c.215 0 .426-.035.606-.07.176-.035.356-.106.496-.216s.25-.215.356-.39c.07-.176.14-.391.14-.641 0-.496-.14-.852-.426-1.102-.285-.215-.676-.32-1.137-.32H2.17v2.734h2.305zm6.858-.035q.428.427 1.278.426c.39 0 .746-.106 1.032-.286q.426-.32.53-.64h1.74c-.286.851-.712 1.457-1.278 1.848-.566.355-1.243.566-2.06.566a4.1 4.1 0 0 1-1.527-.285 2.8 2.8 0 0 1-1.137-.782 2.85 2.85 0 0 1-.712-1.172c-.175-.461-.25-.957-.25-1.528 0-.531.07-1.032.25-1.493.18-.46.426-.852.747-1.207.32-.32.711-.606 1.137-.782a4 4 0 0 1 1.493-.285c.606 0 1.137.105 1.598.355.46.25.817.532 1.102.958.285.39.496.851.641 1.348.07.496.105.996.07 1.563h-5.15c0 .58.21 1.11.496 1.396m2.24-3.732c-.25-.25-.642-.391-1.103-.391-.32 0-.566.07-.781.176s-.356.25-.496.39a.96.96 0 0 0-.25.497c-.036.175-.07.32-.07.46h3.196c-.07-.526-.25-.882-.497-1.132zm-3.127-3.728h3.978v.957h-3.978z"/>',
  telegram:'<path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.287 5.906q-1.168.486-4.666 2.01-.567.225-.595.442c-.03.243.275.339.69.47l.175.055c.408.133.958.288 1.243.294q.39.01.868-.32 3.269-2.206 3.374-2.23c.05-.012.12-.026.166.016s.042.12.037.141c-.03.129-1.227 1.241-1.846 1.817-.193.18-.33.307-.358.336a8 8 0 0 1-.188.186c-.38.366-.664.64.015 1.088.327.216.589.393.85.571.284.194.568.387.936.629q.14.092.27.187c.331.236.63.448.997.414.214-.02.435-.22.547-.82.265-1.417.786-4.486.906-5.751a1.4 1.4 0 0 0-.013-.315.34.34 0 0 0-.114-.217.53.53 0 0 0-.31-.093c-.3.005-.763.166-2.984 1.09"/>',
  pinterest:'<path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0"/>'
};
function socialKey(url){
  let h = ""; try { h = new URL(String(url).trim()).hostname.toLowerCase().replace(/^www\./, ""); } catch (e) { return ""; }
  if (/(^|\.)(youtube\.com|youtu\.be)$/.test(h)) return "youtube";
  if (/(^|\.)instagram\.com$/.test(h)) return "instagram";
  if (/(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(h)) return "facebook";
  if (/(^|\.)linkedin\.com$/.test(h)) return "linkedin";
  if (/(^|\.)tiktok\.com$/.test(h)) return "tiktok";
  if (/(^|\.)(wa\.me|whatsapp\.com)$/.test(h)) return "whatsapp";
  if (/(^|\.)(t\.me|telegram\.me|telegram\.org)$/.test(h)) return "telegram";
  if (/(^|\.)behance\.net$/.test(h)) return "behance";
  if (/(^|\.)pinterest\.[a-z.]+$/.test(h)) return "pinterest";
  return "";
}
/* ---------- النبذة: سطر لكل سطر + اسم البراند بتدرّج الهوية + كشيدة في السطر الأخير ----------
   النص في data.js بيفضل نص عادي مفصول بـ \n (اللوحة والتصدير بيشوفوه زي ما هو، مفيش كشيدة مخزّنة)، وهنا بس
   بنلفّ كل سطر في عنصر لوحده، وبنطوّل السطر الأخير بحروف الكشيدة U+0640 لحد ما طرفه الشمال يقع على طرف
   السطر اللي فوقه. لو فضلت كام بكسل بنقفلها بمسافة كلمات صغيرة على السطر الأخير لوحده. */
const KASHIDA = "\u0640";
const JOIN_FWD = /[\u0626\u0628-\u062E\u0633-\u063A\u0641-\u0647\u064A]/;   // حروف بتوصل اللي بعدها (مينفعش كشيدة بعد ا د ذ ر ز و ة ى)
let ABOUT_LAST = "";                                                        // نص السطر الأخير زي ما هو في data.js
let ABOUT_WIRED = false;
const aboutTextW = node => { const r = document.createRange(); r.selectNodeContents(node); return r.getBoundingClientRect().width; };

function renderAbout(about){
  const lines = String(about ?? "").split("\n").map(l => l.trim()).filter(Boolean);
  ABOUT_LAST = lines.length ? lines[lines.length - 1] : "";
  $("#hAbout").innerHTML = lines.map((l, i) => {
    const html = esc(l).replace(/Abdelmalek Studio/, m => `<span class="grad">${m}</span>`);
    return `<span class="abline${i === lines.length - 1 ? " ablast" : ""}">${html}</span>`;
  }).join("");
  justifyAbout();
  if (!ABOUT_WIRED) {          // إعادة الضبط لما الخط يتحمّل أو المقاس يتغيّر
    ABOUT_WIRED = true;
    const refit = () => { try { justifyAbout(); } catch (e) {} };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit).catch(() => {});
    let t = 0;
    addEventListener("resize", () => { clearTimeout(t); t = setTimeout(refit, 120); });
  }
}

function justifyAbout(){
  const el = $("#hAbout"); if (!el) return;
  const lines = [...el.querySelectorAll(".abline")];
  if (lines.length < 2 || !ABOUT_LAST) return;
  const last = lines[lines.length - 1];
  const words = ABOUT_LAST.split(/\s+/).filter(Boolean);
  last.style.wordSpacing = "";
  last.textContent = ABOUT_LAST;
  const avail = el.clientWidth;
  const target = Math.min(Math.max(...lines.slice(0, -1).map(aboutTextW)), avail - 0.5);
  if (!(target > 1)) return;
  const base = aboutTextW(last);
  if (base >= target - 0.5) return;
  const pts = [];
  words.forEach((w, wi) => { for (let i = 1; i < w.length; i++) if (JOIN_FWD.test(w[i - 1])) pts.push([wi, i]); });
  if (!pts.length) return;
  const paint = k => {
    const add = {};
    for (let j = 0; j < k; j++) { const p = pts[Math.floor((j + 0.5) * pts.length / k)]; (add[p[0]] = add[p[0]] || []).push(p[1]); }
    last.textContent = words.map((w, wi) => {
      let s = w;
      (add[wi] || []).sort((a, b) => b - a).forEach(i => { s = s.slice(0, i) + KASHIDA + s.slice(i); });
      return s;
    }).join(" ");
  };
  const lh = parseFloat(getComputedStyle(last).lineHeight) || 0;
  const oneLine = () => !lh || last.getBoundingClientRect().height <= lh + 1.5;
  paint(1);
  const step = Math.max(0.5, aboutTextW(last) - base);
  const kMax = Math.max(0, Math.min(pts.length, Math.floor((avail - 0.3 - base) / step)));
  let k = Math.max(0, Math.min(kMax, Math.floor((target - base) / step)));
  paint(k);
  let w = aboutTextW(last);
  while (w < target - 0.5 && k < kMax) { k++; paint(k); if (!oneLine()) { k--; paint(k); break; } w = aboutTextW(last); }
  while (w > target + 0.5 && k > 0) { k--; paint(k); w = aboutTextW(last); }
  const gap = target - w, spaces = words.length - 1;
  if (gap > 0.2 && spaces > 0) {                                    // الباقي مسافة كلمات صغيرة على السطر ده بس
    let ws = gap / spaces;
    last.style.wordSpacing = ws.toFixed(2) + "px";
    w = aboutTextW(last);
    if (w > target + 0.3) last.style.wordSpacing = (ws * 0.5).toFixed(2) + "px";
  }
}

/* بيرسم الجزء الثابت من الصفحة (اللوجو، الصورة، الاسم، النبذة، السوشيال، الفوتر) من SITE (جاية من data/data.js) */
function renderProfile(SITE){
  const root = document.documentElement.style;
  if (isHexColor(SITE.accent)) root.setProperty("--accent", SITE.accent.trim());     // لون غلط → نفضل على لون الهوية الافتراضي
  if (isHexColor(SITE.accent2)) root.setProperty("--accent2", SITE.accent2.trim());
  document.title = (SITE.nameEn ? SITE.nameEn + " | " : "") + SITE.name;

  const shownName = SITE.nameEn || SITE.name;
  const initial = [...shownName][0] || "A";
  const logoSrc = safeImg(SITE.logo), photoSrc = safeImg(SITE.photo);
  // بدائل بدل الصورة المكسورة: اللوجو ← حرف أول الاسم. الصورة الشخصية ← اللوجو ← حرف أول الاسم
  const logoLetter = () => { const l = $("#logo"); l.className = "logo letter"; l.textContent = initial; };
  const avatarFallback = () => {
    const a = $("#avatar"), i = a.querySelector("img");
    if (i && !i.classList.contains("mark") && logoSrc && !a.dataset.triedLogo) {
      a.dataset.triedLogo = "1"; a.innerHTML = `<img class="mark" src="${esc(logoSrc)}" alt="">`; a.querySelector("img").addEventListener("error", avatarFallback);
    } else { a.textContent = initial; }
  };
  if (logoSrc) { $("#logo").innerHTML = `<img src="${esc(logoSrc)}" alt="">`; $("#logo").querySelector("img").addEventListener("error", logoLetter); }
  else logoLetter();
  $("#avatar").innerHTML = photoSrc ? `<img src="${esc(photoSrc)}" alt="${esc(SITE.name)}">`
    : logoSrc ? `<img class="mark" src="${esc(logoSrc)}" alt="">` : esc(initial);
  const av = $("#avatar").querySelector("img"); if (av) av.addEventListener("error", avatarFallback);
  $("#brandName").textContent = shownName;
  // الاسم الإنجليزي هو العنوان الرئيسي (آخر كلمة بتاخد تدرّج الهوية)
  const parts = shownName.trim().split(/\s+/);
  $("#hName").innerHTML = parts.length > 1 ? `${esc(parts.slice(0, -1).join(" "))} <span class="grad">${esc(parts[parts.length - 1])}</span>` : esc(shownName);
  // اسم صاحب الموقع تحت الصورة + علامة التوثيق
  $("#owner").innerHTML = SITE.owner ? `<span>${esc(SITE.owner)}</span>${SITE.verified ? VERIFIED_SVG : ""}` : "";
  // سطر التخصص: علامة & بتاخد تدرّج البراند زي كلمة Studio في الاسم (النص في data.js بيفضل عادي)
  $("#hTag").innerHTML = esc(SITE.tagline).replace(/&amp;/g, '<span class="amp">&amp;</span>');
  // النبذة: كل سطر في عنصر لوحده، و«Abdelmalek Studio» بتاخد تدرّج الهوية، والسطر الأخير بيتطوّل كشيدة
  renderAbout(SITE.about);
  // زرار "تواصل معنا" الأخضر تحت: بيفتح واتساب مباشرة، والرقم بيتاخد من لينك الواتساب في السوشيال
  const wa = (SITE.socials || []).find(s => socialKey(s.url) === "whatsapp");
  let waHref = "";
  if (wa) { try { const u = new URL(String(wa.url).trim()); if (!u.searchParams.has("text")) u.searchParams.set("text", "أهلاً، جيت من موقعك وعايز أتواصل معاك"); waHref = u.toString(); } catch (e) { waHref = safeUrl(wa.url); } }
  $("#contact").innerHTML = waHref ? `<a class="contact-btn" href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" aria-label="تواصل معنا على واتساب"><svg viewBox="0 0 16 16" aria-hidden="true">${SOCIAL_ICONS.whatsapp}</svg><span>تواصل معنا</span></a>` : "";
  $("#socials").innerHTML = (SITE.socials || []).map(s => {
    if (/^#[\w\-=&%.]+$/.test(String(s.url ?? "").trim())) return `<a class="mine" href="${esc(String(s.url).trim())}">${esc(s.label)}</a>`;   // لينك جوه الموقع نفسه (زي «شغلي») — بيتفتح في نفس التاب
    const k = socialKey(s.url), href = esc(safeUrl(s.url));
    return k ? `<a class="ico ico-${k}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}" title="${esc(s.label)}"><svg viewBox="0 0 16 16" aria-hidden="true">${SOCIAL_ICONS[k]}</svg></a>`
             : `<a href="${href}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`;
  }).join("");
  $("#foot").textContent = `© ${new Date().getFullYear()} ${shownName}`;
}
