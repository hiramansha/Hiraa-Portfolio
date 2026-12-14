// 1. Interactive Mouse Spotlight
window.addEventListener('mousemove', (e) => {
  document.body.style.setProperty('--mx', e.clientX + 'px');
  document.body.style.setProperty('--my', e.clientY + 'px');
});

// 2. Dark / Light Mode Toggle
const themeBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
if (localStorage.getItem('hiraTheme') === 'light') {
  document.body.classList.add('light-mode');
  if (themeIcon) themeIcon.classList.replace('fa-sun', 'fa-moon');
}
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeIcon.classList.replace(isLight ? 'fa-sun' : 'fa-moon', isLight ? 'fa-moon' : 'fa-sun');
    localStorage.setItem('hiraTheme', isLight ? 'light' : 'dark');
  });
}

// 3. Mobile Nav Toggle
const mobileBtn = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
if (mobileBtn && navLinks) {
  mobileBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// 4. Typing Animation on Home Page
const typedEl = document.getElementById('typedRole');
if (typedEl) {
  const roles = [
    'Full-Stack Web Developer',
    'PHP & MySQL Specialist',
    'Frontend & UI/UX Designer',
    'Software Engineering Student'
  ];
  let rIdx = 0, cIdx = 0, del = false;
  function typeLoop() {
    const word = roles[rIdx];
    typedEl.textContent = del ? word.slice(0, --cIdx) : word.slice(0, ++cIdx);
    let speed = del ? 45 : 85;
    if (!del && cIdx === word.length) { speed = 1800; del = true; }
    else if (del && cIdx === 0) { del = false; rIdx = (rIdx + 1) % roles.length; speed = 300; }
    setTimeout(typeLoop, speed);
  }
  typeLoop();
}

// 5. Projects Filter (Projects Page)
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

// 6. Contact Form -> Vercel /api/contact -> Cloudflare D1 Database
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
        status.style.color = '#34d399';
        status.textContent = '✓ Message saved! Hira will reply soon.';
        this.reset();
      } else {
        status.style.color = '#f87171';
        status.textContent = '✕ Error: ' + (data.error || 'Failed to send.');
      }
    } catch {
      status.style.color = '#f87171';
      status.textContent = '✕ Network error. Please try again.';
    }
    btn.disabled = false;
    btn.textContent = 'Send Message →';
  });
}
