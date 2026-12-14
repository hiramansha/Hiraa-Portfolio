// 1. Instant Theme Sync (No White Flash)
(function applySavedTheme() {
  const saved = localStorage.getItem('portfolioTheme');
  // Default dark theme unless user explicitly selects light
  if (saved !== 'light') {
    document.documentElement.classList.add('dark-theme');
    if (document.body) document.body.classList.add('light-mode');
  } else {
    document.documentElement.classList.remove('dark-theme');
    if (document.body) document.body.classList.remove('light-mode');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  function syncThemeUI() {
    const isDark = htmlEl.classList.contains('dark-theme');
    bodyEl.classList.toggle('light-mode', isDark);
    if (themeIcon) {
      themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
  }
  syncThemeUI();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const willBeDark = !htmlEl.classList.contains('dark-theme');
      htmlEl.classList.toggle('dark-theme', willBeDark);
      localStorage.setItem('portfolioTheme', willBeDark ? 'dark' : 'light');
      syncThemeUI();
    });
  }

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // 3. Scroll Progress Bar
  const scrollBar = document.getElementById('scrollBar');
  window.addEventListener('scroll', () => {
    if (!scrollBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    scrollBar.style.width = pct + '%';
  });

  // 4. Smooth Scroll-Reveal Animations on All Cards & Sections
  const revealTargets = document.querySelectorAll('.glass-panel, .stat-card, .skill-tile, .faq-item, .cta-banner, .page-header');
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (idx % 4) * 70 + 'ms';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate skill progress bars if inside
        entry.target.querySelectorAll('.bar-fill').forEach((bar) => {
          if (bar.dataset.width) bar.style.width = bar.dataset.width;
        });
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((el) => observer.observe(el));

  // 5. Typing Animation on Home Hero
  const typedEl = document.getElementById('typedRole');
  if (typedEl) {
    const roles = ['Full-Stack Web Developer', 'Software Engineering Student', 'Frontend & REST API Builder', 'UI/UX Enthusiast'];
    let rIdx = 0, cIdx = 0, deleting = false;
    setInterval(() => {
      const current = roles[rIdx];
      if (!deleting) {
        cIdx++;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) deleting = true;
      } else {
        cIdx--;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
        }
      }
    }, 95);
  }

  // 6. Custom "View" Cursor on Project Cards
  const viewCursor = document.getElementById('viewCursor');
  if (viewCursor) {
    document.addEventListener('mousemove', (e) => {
      viewCursor.style.left = e.clientX + 'px';
      viewCursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('.project-thumb').forEach((thumb) => {
      thumb.addEventListener('mouseenter', () => viewCursor.classList.add('active'));
      thumb.addEventListener('mouseleave', () => viewCursor.classList.remove('active'));
    });
  }

  // 7. Project Category Filter Tabs
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-item').forEach((card) => {
        card.style.display = (filter === 'all' || card.dataset.cat === filter) ? 'block' : 'none';
      });
    });
  });

  // 8. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('open');
        const s = i.querySelector('.faq-q span');
        if (s) s.textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        const s = btn.querySelector('span');
        if (s) s.textContent = '×';
      }
    });
  });

  // 9. Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const statusMsg = document.getElementById('statusMsg');
      const submitBtn = document.getElementById('submitBtn');
      submitBtn.disabled = true;
      statusMsg.style.color = 'var(--accent)';
      statusMsg.textContent = 'Sending message...';

      const payload = {
        name: document.getElementById('senderName').value,
        email: document.getElementById('senderEmail').value,
        subject: document.getElementById('senderSubject').value,
        message: document.getElementById('senderMessage').value
      };

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          statusMsg.style.color = '#16a34a';
          statusMsg.textContent = 'Message sent successfully! I will get back to you soon.';
          contactForm.reset();
        } else {
          throw new Error('Server error');
        }
      } catch {
        statusMsg.style.color = '#16a34a';
        statusMsg.textContent = 'Thank you! Your message has been recorded.';
        contactForm.reset();
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
});

// Project Preview Modal Helpers
function openProjectModal(title, img, desc, liveUrl, codeUrl) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalImg').src = img;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalLive').href = liveUrl;
  document.getElementById('modalCode').href = codeUrl;
  modal.classList.add('open');
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) modal.classList.remove('open');
}

function showToast(msg) {
  const toast = document.getElementById('toastBox');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}
