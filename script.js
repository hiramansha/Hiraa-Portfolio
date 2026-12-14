// Project Preview Modal Functions
function openProjectModal(title, imgSrc, desc, liveUrl, codeUrl) {
  document.getElementById('modalTitle').textContent = title;
  const img = document.getElementById('modalImg');
  img.src = imgSrc;
  img.onerror = () => { img.src = 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80'; };
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalLive').href = liveUrl;
  document.getElementById('modalCode').href = codeUrl;
  document.getElementById('projectModal').classList.add('open');
}

function closeProjectModal() {
  document.getElementById('projectModal').classList.remove('open');
}

// Toast Helper
function showToast(msg) {
  const t = document.getElementById('toastBox');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}
