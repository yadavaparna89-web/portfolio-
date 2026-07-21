/* ============================================
   APARNA YADAV — PORTFOLIO JAVASCRIPT
   Particles, Typing, Scroll Animations,
   Dynamic Content, Modals, Counters
   ============================================ */

// ==========================================
// DATA
// ==========================================
const DATA = {
  projects: [
    {
      id: 1,
      title: "Meta Ads Campaign",
      brand: "Unleavables",
      category: "performance",
      thumb: "./assets/images/meta_ads_thumb.svg",
      overview: "Designed and executed a full-funnel Meta Ads strategy targeting relevant e-commerce shoppers for brand Unleavables, focusing on prospective buyers and cart abandoners.",
      objectives: "Drive brand awareness, generate high-intent clicks, and increase checkout add-to-carts with optimized cost-per-result.",
      strategy: "Segmented audience into custom lookalikes and interest-based cohorts, developed carousel & video creatives, and dynamically allocated budget to top-performing ad sets.",
      results: [
        { label: "Impressions", value: "10,903" },
        { label: "Clicks", value: "2,622" },
        { label: "Add-to-Carts", value: "44" }
      ],
      tools: ["Meta Ads Manager", "Canva", "Analytics"],
      outcome: "Achieved strong audience engagement with high click-through rates and multiple conversion events under target budget.",
      proof: "./assets/achievements/META LIVE CASE PPT _MLP 45 ET _TEAM A2.pdf"
    },
    {
      id: 2,
      title: "Google Ads Campaign",
      brand: "Unleavables",
      category: "search",
      thumb: "./assets/images/google_ads_thumb.svg",
      overview: "Formulated a targeted Google Search Ads campaign for Unleavables utilizing high-intent commercial keywords and tight ad extensions.",
      objectives: "Maximize high-converting search traffic while maintaining strict CPC limits and boosting campaign Click-Through Rate.",
      strategy: "Extensive match-type structure (Exact & Phrase match), negative keyword lists to prevent spend wastage, and compelling responsive search ad headlines.",
      results: [
        { label: "Impressions", value: "836" },
        { label: "Clicks", value: "92" },
        { label: "CTR", value: "11%" },
        { label: "Conv. Rate", value: "5.43%" }
      ],
      tools: ["Google Ads", "Keyword Planner", "Google Analytics"],
      outcome: "Delivered an impressive 11% CTR and 5.43% conversion rate, significantly outperforming benchmark search metrics.",
      proof: "./assets/achievements/Team A2 Google Search Live Project.pdf"
    },
    {
      id: 3,
      title: "Amazon Ads Campaign",
      brand: "Homecrust",
      category: "ecommerce",
      thumb: "./assets/images/amazon_ads_thumb.svg",
      overview: "Executed Sponsored Products campaigns on Amazon Seller Central for home decor brand Homecrust to elevate product search visibility.",
      objectives: "Increase product detail page visits and drive immediate orders with optimized Cost Per Click (CPC).",
      strategy: "Leveraged automated and manual targeting strategies, adjusting bids on high-converting search terms and monitoring ACoS closely.",
      results: [
        { label: "Impressions", value: "7,146" },
        { label: "Avg CPC", value: "₹9.76" },
        { label: "Orders", value: "2" }
      ],
      tools: ["Amazon Seller Central"],
      outcome: "Generated organic buyer traction at a low average CPC of ₹9.76 while validating listing copy effectiveness.",
      proof: "./assets/achievements/ECOM LIVE PROJECT _TEAMA2_MLP 45 ET .pdf"
    },
    {
      id: 4,
      title: "SEO Strategy & Optimization",
      brand: "Unleavables",
      category: "seo",
      thumb: "./assets/images/seo_strategy_thumb.svg",
      overview: "Created an end-to-end SEO roadmap for Unleavables covering keyword research, technical audit, on-page content alignment, and link prospect analysis.",
      objectives: "Improve organic domain authority, fix technical site errors, and rank target transaction keywords on Page 1 of Google.",
      strategy: "Conducted technical crawl with Screaming Frog, identified long-tail opportunities via SEMrush, optimized meta tags & headings, and planned content clusters.",
      results: [
        { label: "Audit Health", value: "92%" },
        { label: "Keywords", value: "45+" },
        { label: "Backlinks", value: "20+" }
      ],
      tools: ["SEMrush", "Screaming Frog", "Google Search Console", "Moz"],
      outcome: "Delivered a complete technical fix list and optimized content cluster strategy ready for production indexation.",
      proof: "./assets/achievements/Team A2 SEO live Project PPT new.pdf"
    },
    {
      id: 5,
      title: "DV360 Campaign Strategy",
      brand: "Programmatic Media",
      category: "programmatic",
      thumb: "./assets/images/dv360_campaign_thumb.svg",
      overview: "Formulated a Programmatic Display & Video strategy using Display & Video 360 (DV360) for premium publisher reach and audience scaling.",
      objectives: "Expand brand reach across high-affinity digital publishers while optimizing automated bidding and frequency caps.",
      strategy: "Configured audience segments, inventory source selection (PMP & Open Exchange), custom bidding rules, and cross-channel pacing.",
      results: [
        { label: "Reach", value: "Premium" },
        { label: "Bidding", value: "Algorithmic" },
        { label: "Efficiency", value: "Optimal" }
      ],
      tools: ["DV360"],
      outcome: "Designed scalable programmatic buying strategies ensuring zero ad fraud and high viewability standard compliance.",
      proof: "./assets/achievements/PROOF OF WORK PPT _APARNA  (1).pdf"
    },
    {
      id: 6,
      title: "Organic Content & Reels",
      brand: "Social Growth",
      category: "content",
      thumb: "./assets/images/reels_content_thumb.svg",
      overview: "Developed engaging social media content calendars and short-form video strategies tailored for Instagram Reels and organic brand building.",
      objectives: "Boost organic engagement rate, increase follower retention, and position brand messaging effectively through trending formats.",
      strategy: "Created eye-catching visual graphics in Canva, scripted engaging Reels with AI prompts, and edited dynamic short clips using CapCut.",
      results: [
        { label: "Content", value: "30+" },
        { label: "Engagement", value: "High" },
        { label: "Formats", value: "Reels" }
      ],
      tools: ["Canva", "CapCut", "ChatGPT"],
      outcome: "Established a structured content pipeline resulting in higher organic reach and viral audience hook retention.",
      proof: "./assets/achievements/PROOF OF WORK PPT _APARNA  (1).pdf"
    },
    {
      id: 7,
      title: "Content Marketing Strategy",
      brand: "Skippi",
      category: "content",
      thumb: "./assets/images/skippi_content_thumb.svg",
      overview: "Conducted brand positioning and storytelling research for Skippi, creating consumer persona maps and content marketing funnels.",
      objectives: "Define brand tone of voice, craft emotional consumer connections, and recommend multi-channel distribution touchpoints.",
      strategy: "Deep-dive consumer insights analysis, storytelling narrative framework, competitor content teardowns, and blog/video topic clusters.",
      results: [
        { label: "Personas", value: "3" },
        { label: "Channels", value: "Multi" },
        { label: "Alignment", value: "100%" }
      ],
      tools: ["Canva", "ChatGPT", "Google Docs"],
      outcome: "Presented actionable content strategy deck providing a roadmap for brand storytelling and organic customer acquisition.",
      proof: "./assets/achievements/PROOF OF WORK PPT _APARNA  (1).pdf"
    }
  ],

  skills: [
    {
      category: "Performance Marketing",
      icon: "fa-solid fa-rocket",
      items: [
        { name: "Meta Ads", level: 90 },
        { name: "Google Ads", level: 88 },
        { name: "Amazon Ads", level: 85 },
        { name: "Google Analytics 4", level: 86 },
        { name: "DV360", level: 82 }
      ]
    },
    {
      category: "SEO",
      icon: "fa-solid fa-magnifying-glass-chart",
      items: [
        { name: "SEO", level: 88 },
        { name: "SEMrush", level: 87 },
        { name: "Screaming Frog", level: 84 },
        { name: "Google Search Console", level: 85 },
        { name: "Keyword Research", level: 89 }
      ]
    },
    {
      category: "Web & Content",
      icon: "fa-solid fa-pen-nib",
      items: [
        { name: "WordPress", level: 84 },
        { name: "Canva", level: 91 },
        { name: "Content Marketing", level: 89 },
        { name: "Social Media Marketing", level: 90 }
      ]
    },
    {
      category: "Analytics & AI",
      icon: "fa-solid fa-brain",
      items: [
        { name: "Google Tag Manager", level: 83 },
        { name: "Google Analytics", level: 86 },
        { name: "AI Tools", level: 92 },
        { name: "ChatGPT", level: 95 },
        { name: "Claude AI", level: 92 }
      ]
    }
  ],

  certifications: [
    { title: "Digital Marketing Certification", provider: "HubSpot Academy", date: "2026", file: "./assets/certificates/Digital Marketing Certified Hubspot.png", type: "image" },
    { title: "HubSpot Social Media Marketing", provider: "HubSpot Academy", date: "2026", file: "./assets/certificates/Social Media Marketing.png", type: "image" },
    { title: "Google Analytics GA4", provider: "Coursera / Google", date: "2026", file: "./assets/certificates/Coursera GA4 Certificates.pdf", type: "pdf" },
    { title: "Google Shopping Ads", provider: "Coursera / Google", date: "2026", file: "./assets/certificates/Coursera google ads certificate.pdf", type: "pdf" },
    { title: "AI Powered Shopping Ads", provider: "Google Skillshop", date: "2026", file: "./assets/certificates/AI-Powered Shopping Ads Skillshop.jpeg", type: "image" },
    { title: "DV360 Certification", provider: "Google Skillshop", date: "2026", file: "./assets/certificates/DV360 Google Skillshop.jpeg", type: "image" },
    { title: "Semrush SEO Fundamentals", provider: "Semrush Academy", date: "2026", file: "./assets/certificates/SEMRUSH.jpeg", type: "image" },
    { title: "Excel Using AI Workshop", provider: "Industry Workshop", date: "2026", file: "./assets/certificates/Excel using AI.jpeg", type: "image" },
    { title: "AI Tools Workshop", provider: "Be10X", date: "2026", file: "./assets/certificates/AI Tool Workshop.pdf", type: "pdf" },
    { title: "English Communication", provider: "Skill Academy", date: "2026", file: "./assets/certificates/English Communication.jpeg", type: "image" }
  ],

  achievements: {
    counters: [
      { target: 10, suffix: "+", label: "Professional Certifications" },
      { target: 8, suffix: "+", label: "Marketing Projects" },
      { target: 15, suffix: "+", label: "Digital Marketing Tools" },
      { target: 3, suffix: "+", label: "Live Campaigns" }
    ],
    cards: [
      { title: "Marketing Launchpad Program", desc: "Graduated Kraftshala's intensive marketing ecosystem with top tier hands-on project ratings.", icon: "fa-solid fa-award" },
      { title: "Performance Marketing Projects", desc: "Executed full-funnel live ad campaigns across Meta, Google Ads, and Amazon Ads.", icon: "fa-solid fa-chart-line" },
      { title: "Digital Marketing Certifications", desc: "Earned 10+ globally recognized credentials from HubSpot, Google, Semrush, and more.", icon: "fa-solid fa-certificate" },
      { title: "SEO Strategy Development", desc: "Formulated technical SEO audits and long-tail keyword architectures for growing brands.", icon: "fa-solid fa-magnifying-glass" },
      { title: "Programmatic Advertising", desc: "Mastered campaign setup, audience segmentation, and bidding rules in Google DV360.", icon: "fa-solid fa-display" },
      { title: "Content & Social Media", desc: "Produced high-converting reel concepts, carousels, and brand storytelling strategy.", icon: "fa-solid fa-photo-film" },
      { title: "Managed Marketing Campaigns", desc: "Optimized ad budgets with low CPC, high CTR, and proven return on ad spend metrics.", icon: "fa-solid fa-bullseye" },
      { title: "Multi-Platform Execution", desc: "Demonstrated cross-platform ad deployment expertise with multi-channel tracking.", icon: "fa-solid fa-layer-group" }
    ]
  }
};

// ==========================================
// PARTICLE SYSTEM
// ==========================================
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;
  let mouse = { x: -1000, y: -1000 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor((w * h) / 18000), 80);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(37, 99, 235, ${0.08 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Mouse interaction
      const dmx = p.x - mouse.x;
      const dmy = p.y - mouse.y;
      const dmd = Math.sqrt(dmx * dmx + dmy * dmy);
      if (dmd < 200) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.15 * (1 - dmd / 200)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); createParticles(); });
  document.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  resize();
  createParticles();
  draw();
})();

// ==========================================
// MOUSE GLOW SPOTLIGHT
// ==========================================
(function initMouseGlow() {
  const glow = document.getElementById('mouse-glow');
  if (!glow) return;
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();

// ==========================================
// TYPING ANIMATION
// ==========================================
(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const titles = [
    "Digital Marketing Fresher",
    "Performance Marketing Enthusiast",
    "SEO & Paid Media Learner"
  ];
  let titleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let pauseTimer = null;

  function type() {
    const current = titles[titleIdx];
    if (!isDeleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        pauseTimer = setTimeout(() => { isDeleting = true; type(); }, 2200);
        return;
      }
      setTimeout(type, 70 + Math.random() * 30);
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        titleIdx = (titleIdx + 1) % titles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 35);
    }
  }
  type();
})();

// ==========================================
// NAVBAR SCROLL + ACTIVE SECTION
// ==========================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileIcon = document.getElementById('mobile-toggle-icon');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Active section observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-80px 0px 0px 0px' });

  sections.forEach((sec) => observer.observe(sec));

  // Mobile menu toggle
  let mobileOpen = false;
  mobileToggle.addEventListener('click', () => {
    mobileOpen = !mobileOpen;
    mobileMenu.classList.toggle('open', mobileOpen);
    mobileIcon.className = mobileOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileOpen = false;
      mobileMenu.classList.remove('open');
      mobileIcon.className = 'fa-solid fa-bars';
    });
  });
})();

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach((el) => observer.observe(el));
})();

// ==========================================
// RENDER PROJECTS
// ==========================================
(function renderProjects() {
  const grid = document.getElementById('projects-grid');
  const filtersContainer = document.getElementById('project-filters');
  if (!grid) return;

  function buildCard(p) {
    return `
      <div class="project-card glass reveal" data-category="${p.category}">
        <div class="project-thumb">
          <img src="${p.thumb}" alt="${p.title}" loading="lazy" />
          <div class="project-thumb-overlay"></div>
          <span class="project-brand">${p.brand}</span>
        </div>
        <div class="project-body">
          <h4>${p.title}</h4>
          <p class="project-overview">${p.overview}</p>
          <div class="project-metrics">
            ${p.results.map(r => `
              <div>
                <div class="project-metric-value">${r.value}</div>
                <div class="project-metric-label">${r.label}</div>
              </div>
            `).join('')}
          </div>
          <div class="project-tools">
            ${p.tools.map(t => `<span class="project-tool-tag">${t}</span>`).join('')}
          </div>
          <button class="project-view-btn" onclick="openProjectModal(${p.id})">
            View Details <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;
  }

  function render(filter) {
    const filtered = filter === 'all' ? DATA.projects : DATA.projects.filter(p => p.category === filter);
    grid.innerHTML = filtered.map(buildCard).join('');

    // Re-observe for scroll reveal
    const reveals = grid.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    reveals.forEach(el => { el.classList.add('visible'); obs.observe(el); });
  }

  // Filter buttons
  filtersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('project-filter-btn')) {
      filtersContainer.querySelectorAll('.project-filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      render(e.target.dataset.filter);
    }
  });

  render('all');
})();

// Project Modal
window.openProjectModal = function(id) {
  const p = DATA.projects.find(x => x.id === id);
  if (!p) return;
  const modal = document.getElementById('project-modal');
  const body = document.getElementById('modal-body');

  body.innerHTML = `
    <button class="modal-close" onclick="closeProjectModal()"><i class="fa-solid fa-xmark"></i></button>
    <span class="modal-badge">${p.brand} — ${p.category.charAt(0).toUpperCase() + p.category.slice(1)}</span>
    <h3 class="modal-title">${p.title}</h3>

    <div class="modal-section">
      <div class="modal-section-label">Overview</div>
      <p>${p.overview}</p>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Objectives</div>
      <p>${p.objectives}</p>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Strategy</div>
      <p>${p.strategy}</p>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Key Results</div>
      <div class="modal-metrics">
        ${p.results.map(r => `
          <div>
            <div class="modal-metric-value">${r.value}</div>
            <div class="modal-metric-label">${r.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Outcome</div>
      <p>${p.outcome}</p>
    </div>

    <div class="modal-actions">
      <a href="${p.proof}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <i class="fa-solid fa-file-pdf"></i> View Kraftshala Presentation
      </a>
      <button class="btn btn-ghost" onclick="closeProjectModal()">Close</button>
    </div>
  `;

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function() {
  document.getElementById('project-modal').style.display = 'none';
  document.body.style.overflow = '';
};

document.getElementById('project-modal').addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') closeProjectModal();
});

// ==========================================
// ANIMATE SKILL BARS (HTML is static now)
// ==========================================
(function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  bars.forEach(bar => observer.observe(bar));
})();

// ==========================================
// CERTIFICATIONS (HTML is static, modal below)
// ==========================================

// Certificate Modal
window.openCertModal = function(idx) {
  const cert = DATA.certifications[idx];
  if (!cert) return;
  const modal = document.getElementById('cert-modal');
  const body = document.getElementById('cert-modal-body');

  body.innerHTML = `
    <button class="modal-close" onclick="closeCertModal()"><i class="fa-solid fa-xmark"></i></button>
    <span class="modal-badge">${cert.provider}</span>
    <h3 class="modal-title">${cert.title}</h3>
    <div style="border-radius:var(--radius-xl);overflow:hidden;background:var(--bg-card);border:1px solid var(--glass-border);max-height:65vh;display:flex;align-items:center;justify-content:center;padding:0.5rem;">
      ${cert.type === 'image'
        ? `<img src="${cert.file}" alt="${cert.title}" style="max-height:60vh;object-fit:contain;border-radius:var(--radius-lg);width:100%;" />`
        : `<iframe src="${cert.file}" style="width:100%;height:60vh;border-radius:var(--radius-lg);border:none;" title="${cert.title}"></iframe>`
      }
    </div>
    <div class="modal-actions" style="margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--glass-border);">
      <a href="${cert.file}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Full Document
      </a>
      <button class="btn btn-ghost" onclick="closeCertModal()">Close</button>
    </div>
  `;

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
};

window.closeCertModal = function() {
  document.getElementById('cert-modal').style.display = 'none';
  document.body.style.overflow = '';
};

document.getElementById('cert-modal').addEventListener('click', (e) => {
  if (e.target.id === 'cert-modal') closeCertModal();
});

// ==========================================
// ANIMATE COUNTERS (HTML is static now)
// ==========================================
(function animateCounters() {
  const counterEls = document.querySelectorAll('.counter-value[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix;
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 30);

        const interval = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(interval);
          }
          el.textContent = Math.floor(current) + suffix;
        }, 30);

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => counterObserver.observe(el));
})();

// ==========================================
// CONTACT FORM
// ==========================================
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const successEl = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.style.display = 'none';
    successEl.style.display = 'block';

    setTimeout(() => {
      form.style.display = '';
      successEl.style.display = 'none';
      form.reset();
    }, 4000);
  });
})();

// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--mouse-x', ((e.clientX - rect.left) / rect.width * 100) + '%');
    btn.style.setProperty('--mouse-y', ((e.clientY - rect.top) / rect.height * 100) + '%');
  });
});

// ==========================================
// KEYBOARD ACCESSIBILITY: ESC to close modals
// ==========================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (document.getElementById('project-modal').style.display === 'flex') closeProjectModal();
    if (document.getElementById('cert-modal').style.display === 'flex') closeCertModal();
  }
});
