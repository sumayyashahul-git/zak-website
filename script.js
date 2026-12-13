/* ============================================================
   ZAK Interior Fit Out – site script
   ============================================================ */

/* ============================================================
   Basic protection
   ============================================================ */

// Stop the site being shown inside another website's frame (clickjacking).
// GitHub Pages can't send the X-Frame-Options header, so this is done in script.
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';          // never show the site inside a frame
  try { window.top.location.replace(window.self.location.href); } catch (e) {}
}

// Disable right-click (except inside form fields, so visitors can still paste).
document.addEventListener('contextmenu', e => {
  if (!e.target.closest('input, textarea, select')) e.preventDefault();
});

// Stop images being dragged out of the page.
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });

/* ---------- Project gallery (home page) ----------
   Add a caption to any project, e.g.
   ['p06', 'commercial', 'Car Showroom – Dubai'] */
const projects = [
  ['p01', 'commercial', "Showroom reception & display wall"], ['p02', 'commercial', "Showroom glass frontage with LED features"], ['p03', 'commercial', "Showroom entrance with LED ceiling"], ['p04', 'commercial', "Kids' play area with feature mural"],
  ['p05', 'commercial', "Showroom façade at night"], ['p06', 'commercial', "Showroom printed ceiling feature"], ['p07', 'commercial', "LED feature room"], ['p08', 'commercial', "Showroom lounge & display screens"],
  ['p09', 'commercial', "Showroom LED feature wall"], ['p10', 'commercial', "Commercial washroom fit-out"], ['p11', 'residential', "Restaurant dining interior"], ['p12', 'commercial', "Office breakout area with timber ceiling"],
  ['p13', 'residential', "Lounge with timber slat ceiling"], ['p14', 'commercial', "Open-plan office with glass partitions"], ['p15', 'residential', "Dining room with shelving partition"], ['p16', 'residential', "Kitchen with feature ceiling lighting"],
  ['p17', 'residential', "Living room with feature wall lighting"], ['p18', 'residential', "Modern kitchen fit-out"], ['p19', 'residential', "Dining area with built-in joinery"], ['p20', 'residential', "Open-plan living & dining interior"]
];

const DIMS = {"p08": [742, 555], "p12": [742, 555], "p13": [742, 555], "p04": [742, 555], "p14": [742, 559], "p20": [742, 558], "p05": [742, 555], "p09": [742, 555], "p02": [742, 559], "p17": [742, 555], "p19": [742, 558], "p07": [742, 555], "p11": [758, 1219], "p15": [742, 559], "p01": [758, 1222], "p06": [762, 1218], "p16": [762, 1218], "p18": [742, 555], "p10": [742, 555], "p03": [742, 517]};
const gallery = document.getElementById('gallery');
if (gallery) {
  gallery.innerHTML = projects.map(([img, cat, cap]) =>
    `<figure data-cat="${cat}"><img src="images/${img}.webp" alt="${cap || 'ZAK fit-out project'}" loading="lazy" width="${DIMS[img][0]}" height="${DIMS[img][1]}">` +
    (cap ? `<figcaption>${cap}</figcaption>` : '') + `</figure>`).join('');

  // Show the first few projects, with a button to reveal the rest
  const LIMIT = 9;
  let expanded = false, filter = 'all';
  const moreWrap = document.createElement('div');
  moreWrap.className = 'gallery-more';
  moreWrap.innerHTML = '<button class="btn" type="button"></button>';
  gallery.after(moreWrap);
  const moreBtn = moreWrap.querySelector('button');
  const render = () => {
    let shown = 0, total = 0;
    gallery.querySelectorAll('figure').forEach(fig => {
      const match = filter === 'all' || fig.dataset.cat === filter;
      fig.classList.toggle('hide', !match);
      if (match) { total++; fig.classList.toggle('more-hidden', !expanded && ++shown > LIMIT); }
    });
    moreWrap.hidden = total <= LIMIT;
    moreBtn.textContent = expanded ? 'Show fewer projects' : `View all ${total} projects`;
  };
  moreBtn.addEventListener('click', () => {
    expanded = !expanded; render();
    if (!expanded) document.getElementById('projects').scrollIntoView();
  });
  document.querySelectorAll('.filters button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.filters .active').classList.remove('active');
      btn.classList.add('active');
      filter = btn.dataset.f; render();
    });
  });
  render();
}

/* ---------- Lightbox (any gallery) ---------- */
const lb = document.createElement('div');
lb.className = 'lightbox';
lb.innerHTML = '<button aria-label="Close">&times;</button><img alt="">';
document.body.appendChild(lb);
const lbImg = lb.querySelector('img');
document.querySelectorAll('.gallery').forEach(g => g.addEventListener('click', e => {
  const img = e.target.closest('figure')?.querySelector('img');
  if (!img) return;
  lbImg.src = img.src; lbImg.alt = img.alt;
  lb.classList.add('open');
}));
lb.addEventListener('click', e => { if (e.target !== lbImg) lb.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

/* ---------- Mobile menu ---------- */
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');
const backdrop = document.getElementById('navBackdrop');
const setMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);
  if (open) { backdrop.hidden = false; requestAnimationFrame(() => backdrop.classList.add('show')); }
  else { backdrop.classList.remove('show'); setTimeout(() => { if (!menu.classList.contains('open')) backdrop.hidden = true; }, 300); }
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
backdrop.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { if (innerWidth > 760 && menu.classList.contains('open')) setMenu(false); });

// Services sub-menu: expands inside the mobile menu
const dd = document.querySelector('.dd');
const ddToggle = document.querySelector('.dd-toggle');
if (dd && ddToggle) ddToggle.addEventListener('click', () => {
  const open = dd.classList.toggle('open');
  ddToggle.setAttribute('aria-expanded', open);
});

/* ---------- Reveal on scroll ---------- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('show'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('show'));
}

/* ---------- Quote form ----------
   On Netlify the form is captured automatically (Netlify Forms) and emailed to you.
   On any other host it falls back to opening the visitor's email app. */
const form = document.getElementById('quoteForm');
if (form) {
  const status = document.getElementById('formStatus');
  const WA = '971545805084';
  const EMAIL = 'info@zakcontracting.com';
  const USE_NETLIFY_FORMS = false;  // set to false if the site is NOT hosted on Netlify
  // Build the enquiry text. bold=true uses WhatsApp *bold* formatting.
  const summary = (d, bold) => {
    const b = t => bold ? `*${t}*` : t;
    const lines = [
      `${b('Name:')} ${d.get('name').trim()}`,
      `${b('Phone:')} ${d.get('phone').trim()}`
    ];
    if (d.get('email')) lines.push(`${b('Email:')} ${d.get('email').trim()}`);
    lines.push(`${b('Service required:')} ${d.get('service')}`);
    const msg = (d.get('message') || '').trim();
    return lines.join('\n') + (msg ? `\n\n${b('Project details:')}\n${msg}` : '');
  };
  const greeting = 'Hello ZAK Interior Fit Out team,\n\nI would like to request a quotation for my project. Here are my details:\n\n';
  const signoff = d => `\n\nPlease let me know a convenient time to discuss.\nThank you,\n${d.get('name').trim()}\n\n_Sent from the website: ${location.hostname}_`;
  const setStatus = (msg, cls) => { status.textContent = msg; status.className = 'form-status ' + (cls || ''); };

  // Remove control characters and trim; limits are also enforced by maxlength in the HTML
  const clean = (v, max) => String(v || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
  const LIMITS = { name: 80, phone: 20, email: 120, service: 60, message: 1500 };
  const cleaned = () => {
    const d = new FormData(form);
    Object.entries(LIMITS).forEach(([k, max]) => d.set(k, clean(d.get(k), max)));
    return d;
  };
  // Stop repeated submissions (spam / double clicks): one send every 30 seconds
  let lastSent = 0;
  const tooSoon = () => {
    const wait = 30000 - (Date.now() - lastSent);
    if (wait > 0) { setStatus(`Please wait ${Math.ceil(wait / 1000)} seconds before sending again.`, 'err'); return true; }
    lastSent = Date.now(); return false;
  };
  const isBot = () => (form.querySelector('[name="company_website"]').value || '') !== '';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (isBot() || tooSoon()) return;
    const data = cleaned();
    setStatus('Sending…');
    try {
      if (!USE_NETLIFY_FORMS || location.protocol === 'file:') throw new Error('no form backend');
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString()
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus('Thank you! Your request has been sent. We will contact you shortly.', 'ok');
    } catch {
      // Host without form handling: open email app instead
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Quotation request: ' + data.get('service') + ' – ' + data.get('name'))}&body=${encodeURIComponent(greeting + summary(data, false) + signoff(data).replace(/_/g, ''))}`;
      setStatus('Your email app has opened. Just press send.', 'ok');
    }
  });

  document.getElementById('waSend').addEventListener('click', () => {
    if (!form.reportValidity() || isBot() || tooSoon()) return;
    const data = cleaned();
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(greeting + summary(data, true) + signoff(data))}`, '_blank', 'noopener,noreferrer');
  });
}

/* ---------- Highlight the current section in the menu (home page) ---------- */
const navLinks = [...document.querySelectorAll('.menu a[data-sec]')];
const secIds = ['home', 'about', 'services', 'expertise', 'projects', 'clients', 'contact'].filter(id => document.getElementById(id));
if (secIds.length && !document.body.classList.contains('service-page')) {
  const setActive = () => {
    const y = window.scrollY + 120;
    let current = secIds[0];
    secIds.forEach(id => { if (document.getElementById(id).offsetTop <= y) current = id; });
    navLinks.forEach(a => a.classList.toggle('active', a.dataset.sec === current));
  };
  window.addEventListener('scroll', setActive, { passive: true });
  navLinks.forEach(a => a.addEventListener('click', () => {
    navLinks.forEach(x => x.classList.toggle('active', x === a));
  }));
  setActive();
}

/* ---------- Footer year ---------- */
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
