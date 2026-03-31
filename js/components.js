// =====================================================
// LEGAL KAMKAZ – SHARED COMPONENTS (Clean Version)
// Services = Direct Link Only (NO dropdown, NO hover menu)
// =====================================================

const LK = {
  firm: {
    name: "Legal Kamkaz",
    phone1: "8955555427",
    phone2: "7610005559",
    email: "info@legalkamkaz.com",
    whatsapp: "918955555427",
    ho: "301, Maruti Nagar, Sanganer, Jaipur – 302029",
    branch: "Murti Circle, JNV Colony, Bikaner, Rajasthan",
    hours: "Mon–Sat: 9:00 AM – 7:00 PM",
    gstin: "08XXXXX1234Z5",
    social: {
      facebook: "https://www.facebook.com/share/1KFyGhXTFc/",
      instagram: "https://www.instagram.com/legalkamkaz",
      linkedin: "#",
      twitter: "#",
      youtube: "#"
    }
  },

  // ─── HEADER ──────────────────────────────────────
  renderHeader(r = '', page = '') {
    return `
    <style>
    /* TOPBAR */
    .lk-topbar{background:linear-gradient(135deg,#08091a,#0d1230);color:rgba(255,255,255,.7);padding:9px 0;font-size:13px}
    .lk-topbar a{color:rgba(255,255,255,.7);text-decoration:none}.lk-topbar a:hover{color:#22d3ee}
    .lk-tb-inner{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
    @media(max-width:768px){.lk-topbar{display:none}}

    /* HEADER */
    .lk-header{position:fixed;top:0;left:0;right:0;z-index:9999;background:rgba(255,255,255,.97);backdrop-filter:blur(20px);box-shadow:0 1px 0 rgba(0,0,0,.08);transition:box-shadow .3s}
    .lk-header.scrolled{box-shadow:0 4px 30px rgba(0,0,0,.12)}
    .lk-navbar{display:flex;align-items:center;justify-content:space-between;padding:14px 0;gap:20px}

    /* LOGO */
    .lk-logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:'Syne',sans-serif;font-size:21px;font-weight:800;color:#08091a;letter-spacing:-.02em}
    .lk-logo img{height:42px;object-fit:contain}
    .lk-logo em{font-style:normal;background:linear-gradient(135deg,#2563eb,#0891b2);-webkit-background-clip:text;-webkit-text-fill-color:transparent}

    /* NAV LINKS - simple, no dropdown */
    .lk-nav{display:flex;align-items:center;gap:2px;list-style:none;margin:0;padding:0}
    .lk-nav a{display:block;padding:8px 14px;border-radius:8px;font-size:14px;font-weight:600;color:#4b5563;text-decoration:none;transition:.2s;white-space:nowrap}
    .lk-nav a:hover,.lk-nav a.active{color:#2563eb;background:#eff6ff}

    /* ACTIONS */
    .lk-nav-right{display:flex;align-items:center;gap:10px}
    .lk-btn-cta{background:linear-gradient(135deg,#2563eb,#0891b2);color:#fff !important;padding:10px 22px;border-radius:100px;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap;transition:.2s;box-shadow:0 4px 15px rgba(37,99,235,.3)}
    .lk-btn-cta:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(37,99,235,.4)}

    /* HAMBURGER */
    .lk-hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:6px}
    .lk-hamburger span{display:block;width:22px;height:2px;background:#374151;border-radius:2px;transition:.3s}
    @media(max-width:900px){.lk-nav{display:none}.lk-hamburger{display:flex}}

    /* PAGE OFFSET for fixed header */
    body{padding-top:0}
    .lk-page-offset{height:70px}

    /* MOBILE NAV */
    .lk-mob{position:fixed;inset:0;background:#08091a;z-index:99999;overflow-y:auto;transform:translateX(100%);transition:transform .35s cubic-bezier(.4,0,.2,1)}
    .lk-mob.open{transform:translateX(0)}
    .lk-mob-top{display:flex;align-items:center;justify-content:space-between;padding:20px 24px;border-bottom:1px solid rgba(255,255,255,.08)}
    .lk-mob-close{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;border:none;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center}
    .lk-mob-links{padding:16px 0}
    .lk-mob-links a{display:block;padding:14px 24px;font-size:17px;font-weight:600;color:rgba(255,255,255,.8);text-decoration:none;border-bottom:1px solid rgba(255,255,255,.05)}
    .lk-mob-links a:hover{color:#22d3ee;background:rgba(255,255,255,.04)}
    .lk-mob-btns{padding:20px 24px;display:flex;flex-direction:column;gap:12px}
    </style>

    <!-- TOPBAR -->
    <div class="lk-topbar">
      <div class="container">
        <div class="lk-tb-inner">
          <div style="display:flex;gap:20px">
            <span>📍 ${this.firm.ho}</span>
            <span>⏰ ${this.firm.hours}</span>
          </div>
          <div style="display:flex;gap:16px">
            <a href="tel:+91${this.firm.phone1}">📞 ${this.firm.phone1}</a>
            <a href="mailto:${this.firm.email}">✉️ ${this.firm.email}</a>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN HEADER -->
    <header class="lk-header" id="lkHeader">
      <div class="container">
        <nav class="lk-navbar">
          <!-- Logo -->
          <a href="${r}index.html" class="lk-logo">
            <img src="${r}assets/logo.png" alt="Legal Kamkaz" onerror="this.style.display='none'">
            <span>Legal <em>Kamkaz</em></span>
          </a>

          <!-- Nav Links - SIMPLE, NO DROPDOWN -->
          <ul class="lk-nav">
            <li><a href="${r}index.html" class="${page==='home'?'active':''}">Home</a></li>
            <li><a href="${r}services.html" class="${page==='services'?'active':''}">Services</a></li>
            <li><a href="${r}about.html" class="${page==='about'?'active':''}">About Us</a></li>
            <li><a href="${r}blog/index.html" class="${page==='blog'?'active':''}">Resources</a></li>
            <li><a href="${r}tools/index.html" class="${page==='tools'?'active':''}">Free Tools</a></li>
            <li><a href="${r}contact.html" class="${page==='contact'?'active':''}">Contact</a></li>
          </ul>

          <!-- Right Actions -->
          <div class="lk-nav-right">
            <a href="${r}contact.html" class="lk-btn-cta">Free Consultation</a>
            <button class="lk-hamburger" onclick="LK.openMob()" aria-label="Open Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </div>
    </header>

    <!-- Spacer for fixed header -->
    <div class="lk-page-offset"></div>

    <!-- MOBILE NAV -->
    <div class="lk-mob" id="lkMob">
      <div class="lk-mob-top">
        <a href="${r}index.html" class="lk-logo" style="color:#fff">
          <img src="${r}assets/logo.png" alt="" style="height:36px" onerror="this.style.display='none'">
          <span style="font-family:'Syne',sans-serif;font-size:18px;font-weight:800">Legal <em>Kamkaz</em></span>
        </a>
        <button class="lk-mob-close" onclick="LK.closeMob()">✕</button>
      </div>
      <div class="lk-mob-links">
        <a href="${r}index.html">🏠 Home</a>
        <a href="${r}services.html">📋 All Services</a>
        <a href="${r}about.html">ℹ️ About Us</a>
        <a href="${r}blog/index.html">📖 Resources & Blog</a>
        <a href="${r}tools/index.html">🧮 Free Tools</a>
        <a href="${r}contact.html">📞 Contact Us</a>
      </div>
      <div class="lk-mob-btns">
        <a href="${r}contact.html" class="lk-btn-cta" style="text-align:center;padding:14px">🚀 Free Consultation</a>
        <a href="https://wa.me/${this.firm.whatsapp}" target="_blank" style="background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);color:#fff;text-align:center;padding:14px;border-radius:100px;font-size:14px;font-weight:700;text-decoration:none;display:block">💬 WhatsApp: ${this.firm.phone1}</a>
      </div>
    </div>`;
  },

  // ─── FOOTER ──────────────────────────────────────
  renderFooter(r = '') {
    const y = new Date().getFullYear();
    return `
    <footer style="background:#08091a;color:rgba(255,255,255,.65)">
      <div style="padding:60px 0 40px;border-bottom:1px solid rgba(255,255,255,.08)">
        <div class="container">
          <div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr 1.4fr;gap:36px;flex-wrap:wrap">

            <!-- Brand -->
            <div>
              <a href="${r}index.html" style="display:flex;align-items:center;gap:10px;text-decoration:none;margin-bottom:14px">
                <img src="${r}assets/logo.png" alt="Legal Kamkaz" style="height:44px" onerror="this.style.display='none'">
                <span style="font-family:'Syne',sans-serif;font-size:19px;font-weight:800;color:#fff">Legal <em style="font-style:normal;background:linear-gradient(135deg,#2563eb,#0891b2);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Kamkaz</em></span>
              </a>
              <p style="font-size:14px;line-height:1.7;max-width:270px;margin-bottom:16px">India's #1 legal & compliance platform. Company registration, GST, ITR, trademark and 48+ services. 50,000+ happy clients.</p>
              <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(37,99,235,.15);border:1px solid rgba(37,99,235,.3);border-radius:8px;padding:10px 14px;margin-bottom:16px">
                <span>🏆</span>
                <div><div style="font-size:11px;color:rgba(255,255,255,.4);font-weight:700;text-transform:uppercase;letter-spacing:.06em">Recognition</div>
                <div style="font-size:13px;color:#fff;font-weight:600">India's Most Trusted Legal Platform</div></div>
              </div>
              <!-- Social Links -->
              <div style="display:flex;gap:10px;margin-top:4px">
                <a href="${this.firm.social.facebook}" target="_blank" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.6);font-size:14px;text-decoration:none;transition:.2s" onmouseover="this.style.background='#1877f2'" onmouseout="this.style.background='rgba(255,255,255,.08)'"><i class="fab fa-facebook-f"></i></a>
                <a href="${this.firm.social.instagram}" target="_blank" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.6);font-size:14px;text-decoration:none;transition:.2s" onmouseover="this.style.background='#e1306c'" onmouseout="this.style.background='rgba(255,255,255,.08)'"><i class="fab fa-instagram"></i></a>
                <a href="${this.firm.social.linkedin}" target="_blank" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.6);font-size:14px;text-decoration:none;transition:.2s" onmouseover="this.style.background='#0077b5'" onmouseout="this.style.background='rgba(255,255,255,.08)'"><i class="fab fa-linkedin-in"></i></a>
                <a href="https://wa.me/${this.firm.whatsapp}" target="_blank" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.6);font-size:14px;text-decoration:none;transition:.2s" onmouseover="this.style.background='#25d366'" onmouseout="this.style.background='rgba(255,255,255,.08)'"><i class="fab fa-whatsapp"></i></a>
                <a href="${this.firm.social.youtube}" target="_blank" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.6);font-size:14px;text-decoration:none;transition:.2s" onmouseover="this.style.background='#ff0000'" onmouseout="this.style.background='rgba(255,255,255,.08)'"><i class="fab fa-youtube"></i></a>
              </div>
            </div>

            <!-- Business Setup -->
            <div>
              <div style="font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px">Business Setup</div>
              <div style="display:flex;flex-direction:column;gap:9px">
                ${['pvt-ltd:Private Limited','llp:LLP Registration','opc:One Person Company','partnership:Partnership Firm','section8:Section 8 / NGO','nidhi:Nidhi Company','producer:Producer Company','startup:Startup India DPIIT'].map(s=>{const[k,n]=s.split(':');return`<a href="${r}service.html?service=${k}" style="font-size:13.5px;color:rgba(255,255,255,.55);text-decoration:none;transition:.2s" onmouseover="this.style.color='#22d3ee';this.style.paddingLeft='4px'" onmouseout="this.style.color='rgba(255,255,255,.55)';this.style.paddingLeft='0'">${n}</a>`;}).join('')}
              </div>
            </div>

            <!-- Tax & GST -->
            <div>
              <div style="font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px">Tax & GST</div>
              <div style="display:flex;flex-direction:column;gap:9px">
                ${['gst-reg:GST Registration','gst-return:GST Return Filing','gst-annual:GST Annual Return','gst-notice:GST Notice Reply','itr:ITR Filing','business-itr:Business ITR','tds:TDS Returns','tax-planning:Tax Planning'].map(s=>{const[k,n]=s.split(':');return`<a href="${r}service.html?service=${k}" style="font-size:13.5px;color:rgba(255,255,255,.55);text-decoration:none;transition:.2s" onmouseover="this.style.color='#22d3ee';this.style.paddingLeft='4px'" onmouseout="this.style.color='rgba(255,255,255,.55)';this.style.paddingLeft='0'">${n}</a>`;}).join('')}
              </div>
            </div>

            <!-- Trademark -->
            <div>
              <div style="font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px">Trademark & IP</div>
              <div style="display:flex;flex-direction:column;gap:9px">
                ${['trademark:Trademark Registration','trademark-obj:Trademark Objection','trademark-renewal:Trademark Renewal','copyright:Copyright','patent:Patent Filing','fssai:FSSAI License','msme:MSME / Udyam','iso:ISO Certification'].map(s=>{const[k,n]=s.split(':');return`<a href="${r}service.html?service=${k}" style="font-size:13.5px;color:rgba(255,255,255,.55);text-decoration:none;transition:.2s" onmouseover="this.style.color='#22d3ee';this.style.paddingLeft='4px'" onmouseout="this.style.color='rgba(255,255,255,.55)';this.style.paddingLeft='0'">${n}</a>`;}).join('')}
              </div>
            </div>

            <!-- Contact -->
            <div>
              <div style="font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px">Contact Us</div>
              <div style="display:flex;flex-direction:column;gap:14px">
                <div style="display:flex;gap:12px"><div style="width:34px;height:34px;border-radius:8px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0">📞</div><div><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.35)">Phone / WhatsApp</div><a href="tel:+91${this.firm.phone1}" style="font-size:13.5px;color:rgba(255,255,255,.7);text-decoration:none;display:block">${this.firm.phone1}</a><a href="tel:+91${this.firm.phone2}" style="font-size:13.5px;color:rgba(255,255,255,.7);text-decoration:none;display:block">${this.firm.phone2}</a></div></div>
                <div style="display:flex;gap:12px"><div style="width:34px;height:34px;border-radius:8px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0">✉️</div><div><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.35)">Email</div><a href="mailto:${this.firm.email}" style="font-size:13.5px;color:rgba(255,255,255,.7);text-decoration:none">${this.firm.email}</a></div></div>
                <div style="display:flex;gap:12px"><div style="width:34px;height:34px;border-radius:8px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0">📍</div><div><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.35)">Head Office</div><p style="font-size:13px;color:rgba(255,255,255,.7);margin:0">${this.firm.ho}</p></div></div>
                <div style="display:flex;gap:12px"><div style="width:34px;height:34px;border-radius:8px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0">🌿</div><div><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.35)">Branch Office</div><p style="font-size:13px;color:rgba(255,255,255,.7);margin:0">${this.firm.branch}</p></div></div>
              </div>
              <a href="https://wa.me/${this.firm.whatsapp}?text=Hello Legal Kamkaz! I need assistance." target="_blank" style="display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#2563eb,#0891b2);color:#fff;text-decoration:none;border-radius:100px;padding:12px 20px;font-size:14px;font-weight:700;margin-top:16px;transition:.2s">💬 Chat on WhatsApp</a>
            </div>

          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="container" style="padding-top:20px;padding-bottom:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;font-size:13px;color:rgba(255,255,255,.3)">
          <span>© ${y} Legal Kamkaz. All Rights Reserved. | GSTIN: ${this.firm.gstin}</span>
          <div style="display:flex;gap:16px;flex-wrap:wrap">
            <a href="${r}privacy.html" style="color:rgba(255,255,255,.3);text-decoration:none" onmouseover="this.style.color='rgba(255,255,255,.7)'" onmouseout="this.style.color='rgba(255,255,255,.3)'">Privacy Policy</a>
            <a href="${r}terms.html" style="color:rgba(255,255,255,.3);text-decoration:none" onmouseover="this.style.color='rgba(255,255,255,.7)'" onmouseout="this.style.color='rgba(255,255,255,.3)'">Terms</a>
            <a href="${r}disclaimer.html" style="color:rgba(255,255,255,.3);text-decoration:none" onmouseover="this.style.color='rgba(255,255,255,.7)'" onmouseout="this.style.color='rgba(255,255,255,.3)'">Disclaimer</a>
            <a href="${r}sitemap.html" style="color:rgba(255,255,255,.3);text-decoration:none" onmouseover="this.style.color='rgba(255,255,255,.7)'" onmouseout="this.style.color='rgba(255,255,255,.3)'">Sitemap</a>
          </div>
          <span>Made with ❤️ for India's Businesses</span>
        </div>
      </div>
    </footer>

    <!-- Floating WhatsApp & Call -->
    <div style="position:fixed;bottom:24px;right:20px;z-index:99998;display:flex;flex-direction:column;gap:10px">
      <a href="https://wa.me/${this.firm.whatsapp}?text=Hello Legal Kamkaz! I need assistance." target="_blank" style="width:52px;height:52px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 4px 20px rgba(37,211,102,.4);text-decoration:none;transition:.2s" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'" title="WhatsApp">💬</a>
      <a href="tel:+91${this.firm.phone1}" style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#2563eb,#0891b2);display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 20px rgba(37,99,235,.4);text-decoration:none;transition:.2s" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'" title="Call">📞</a>
    </div>

    <!-- Scroll to top -->
    <button id="lkScrollTop" onclick="window.scrollTo({top:0,behavior:'smooth'})" style="position:fixed;bottom:24px;left:20px;z-index:99998;width:42px;height:42px;border-radius:50%;background:#fff;border:1.5px solid #e5e7eb;color:#374151;font-size:16px;cursor:pointer;box-shadow:0 2px 12px rgba(0,0,0,.1);opacity:0;transition:.3s;pointer-events:none">↑</button>`;
  },

  // ─── MOBILE MENU CONTROLS ─────────────────────────
  openMob() {
    document.getElementById('lkMob')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  },
  closeMob() {
    document.getElementById('lkMob')?.classList.remove('open');
    document.body.style.overflow = '';
  },

  // ─── SCROLL EFFECTS ───────────────────────────────
  initScrollEffects() {
    const header = document.getElementById('lkHeader');
    const scrollTop = document.getElementById('lkScrollTop');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 60);
      if (scrollTop) {
        scrollTop.style.opacity = y > 400 ? '1' : '0';
        scrollTop.style.pointerEvents = y > 400 ? 'all' : 'none';
      }
    }, { passive: true });
  },

  // ─── REVEAL ANIMATIONS ────────────────────────────
  initReveal() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  },

  // ─── COUNTER ANIMATION ────────────────────────────
  initCounters() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('[data-count]').forEach(el => {
            const target = parseInt(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            let cur = 0;
            const step = target / (1800 / 16);
            const timer = setInterval(() => {
              cur = Math.min(cur + step, target);
              el.textContent = Math.floor(cur).toLocaleString('en-IN') + suffix;
              if (cur >= target) clearInterval(timer);
            }, 16);
          });
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.stats-section').forEach(el => obs.observe(el));
  },

  // ─── FAQ ──────────────────────────────────────────
  initFAQ() {
    document.querySelectorAll('.faq-q').forEach(q => {
      q.addEventListener('click', () => {
        const item = q.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  },

  // ─── WHATSAPP ─────────────────────────────────────
  sendWhatsApp(service) {
    const msg = encodeURIComponent(`Hello Legal Kamkaz! I need help with: ${service}`);
    window.open(`https://wa.me/${this.firm.whatsapp}?text=${msg}`, '_blank');
  },

  // ─── INIT ─────────────────────────────────────────
  init(options = {}) {
    const h = document.getElementById('lk-header');
    const f = document.getElementById('lk-footer');
    const r = options.root || '';
    const p = options.page || '';
    if (h) h.innerHTML = this.renderHeader(r, p);
    if (f) f.innerHTML = this.renderFooter(r);
    this.initScrollEffects();
    this.initReveal();
    this.initCounters();
    this.initFAQ();
  }
};

// Auto init
document.addEventListener('DOMContentLoaded', () => {
  const r = document.querySelector('meta[name="lk-root"]')?.content || '';
  const p = document.querySelector('meta[name="lk-page"]')?.content || '';
  LK.init({ root: r, page: p });
});
