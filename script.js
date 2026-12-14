// 1. Dark / Light Mode Toggle
const themeBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
if (localStorage.getItem('hiraTheme') === 'dark') {
  document.body.classList.add('light-mode');
  if (themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
}
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isDark = document.body.classList.contains('light-mode');
    if (themeIcon) {
      themeIcon.classList.replace(isDark ? 'fa-moon' : 'fa-sun', isDark ? 'fa-sun' : 'fa-moon');
    }
    localStorage.setItem('hiraTheme', isDark ? 'dark' : 'light');
  });
}

// 2. Mobile Navigation Toggle
const mobileBtn = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
if (mobileBtn && navLinks) {
  mobileBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// 3. Typing Role Animation
const typedEl = document.getElementById('typedRole');
if (typedEl) {
  const roles = [
    'Full-Stack Web Developer',
    'Frontend & UI/UX Developer',
    'PHP & MySQL Developer',
    'Software Engineering Student'
  ];
  let rIdx = 0, cIdx = 0, deleting = false;
  function typeLoop() {
    const word = roles[rIdx];
    typedEl.textContent = deleting ? word.slice(0, --cIdx) : word.slice(0, ++cIdx);
    let speed = deleting ? 45 : 85;
    if (!deleting && cIdx === word.length) { speed = 1800; deleting = true; }
    else if (deleting && cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; speed = 300; }
    setTimeout(typeLoop, speed);
  }
  typeLoop();
}

// 4. Scroll Reveal + Animated Skill Bars + Scroll Progress Bar
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      const bar = entry.target.querySelector('.bar-fill');
      if (bar && bar.dataset.width) {
        bar.style.width = bar.dataset.width;
      }
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .glass-panel').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

const headerEl = document.querySelector('header');
const scrollBar = document.getElementById('scrollBar');
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  const st = window.scrollY;
  const dh = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollBar && dh > 0) scrollBar.style.width = (st / dh) * 100 + '%';
  if (headerEl) headerEl.classList.toggle('scrolled', st > 20);
  if (backBtn) backBtn.classList.toggle('show', st > 350);
});
if (backBtn) {
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// 5. Category Filter Tabs (Projects Page)
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    document.querySelectorAll('.project-item').forEach(card => {
      card.style.display = (cat === 'all' || card.dataset.cat.includes(cat)) ? 'block' : 'none';
    });
  });
});

// 6. Project Screenshot Preview Modal
function openProjectModal(title, imgSrc, desc, liveUrl, codeUrl) {
  document.getElementById('modalTitle').textContent = title;
  const img = document.getElementById('modalImg');
  img.src = imgSrc;
  img.onerror = () => {
    img.src = 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80';
  };
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalLive').href = liveUrl;
  document.getElementById('modalCode').href = codeUrl;
  document.getElementById('projectModal').classList.add('open');
}

function closeProjectModal() {
  document.getElementById('projectModal').classList.remove('open');
}

// 7. Toast Notification Helper
function showToast(msg) {
  const t = document.getElementById('toastBox');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

// 8. Contact Form Submission -> /api/contact (Cloudflare D1 Database)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const status = document.getElementById('statusMsg');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: document.getElementById('senderName').value,
          email: document.getElementById('senderEmail').value,
          message: document.getElementById('senderMessage').value
        })
      });
      const data = await res.json();
      if (data.success) {
        status.style.color = '#16a34a';
        status.textContent = '✓ Message sent! Hira will reply shortly.';
        showToast('Message delivered!');
        this.reset();
      } else {
        status.style.color = '#dc2626';
        status.textContent = '✕ Error: ' + (data.error || 'Failed to send.');
      }
    } catch {
      status.style.color = '#dc2626';
      status.textContent = '✕ Network error. Please try again.';
    }
    btn.disabled = false;
    btn.textContent = 'Send Message →';
  });
}
