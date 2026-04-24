// public/js/main.js
// NovaBuild – client-side interactivity

'use strict';

/* ── Scroll-to-top button ──────────────────────────────────────────────── */
const scrollBtn = document.getElementById('scrollTopBtn');
if (scrollBtn) {
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── FAQ accordion ─────────────────────────────────────────────────────── */
function toggleFaq(questionEl) {
  const item   = questionEl.parentElement;
  const isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
  });
  // Open clicked (if it was closed)
  if (!isOpen) {
    item.classList.add('open');
    questionEl.setAttribute('aria-expanded', 'true');
  }
}

// Keyboard support for FAQ
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFaq(btn);
    }
  });
});

/* ── Service pills ─────────────────────────────────────────────────────── */
function togglePill(el) {
  el.classList.toggle('active');
  el.setAttribute('aria-pressed', el.classList.contains('active').toString());
}

/* ── Character counter ─────────────────────────────────────────────────── */
function updateCount(el) {
  const counter = document.getElementById('charCount');
  if (counter) counter.textContent = el.value.length;
  if (el.value.length >= 20) el.classList.remove('is-invalid');
}

/* ── Contact form – AJAX submit ────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');

    // Client-side validation
    let valid = true;
    [name, email, message].forEach(f => f.classList.remove('is-invalid'));

    if (!name.value.trim() || name.value.trim().length < 2) {
      name.classList.add('is-invalid'); valid = false;
    }
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRx.test(email.value.trim())) {
      email.classList.add('is-invalid'); valid = false;
    }
    if (!message.value.trim() || message.value.trim().length < 20) {
      message.classList.add('is-invalid'); valid = false;
    }
    if (!valid) return;

    // Collect active service pills
    const services = [...document.querySelectorAll('.service-pill.active')]
      .map(p => p.dataset.service);

    const payload = {
      name:    name.value.trim(),
      email:   email.value.trim(),
      subject: document.getElementById('subject')?.value || 'General',
      budget:  document.getElementById('budget')?.value  || '',
      services,
      message: message.value.trim()
    };

    // UI: loading state
    const btn       = document.getElementById('submitBtn');
    const btnText   = document.getElementById('btnText');
    const btnIcon   = document.getElementById('btnIcon');
    const btnSpinner = document.getElementById('btnSpinner');
    btn.disabled = true;
    btnText.textContent = 'Sending…';
    if (btnIcon)    btnIcon.style.display    = 'none';
    if (btnSpinner) btnSpinner.style.display = 'inline-block';

    const successBanner = document.getElementById('successBanner');
    const errorBanner   = document.getElementById('errorBanner');
    const errorMsg      = document.getElementById('errorMsg');
    if (successBanner) successBanner.style.display = 'none';
    if (errorBanner)   errorBanner.style.display   = 'none';

    try {
      const res  = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        // Reset form
        contactForm.reset();
        contactForm.classList.remove('was-validated');
        if (document.getElementById('charCount'))
          document.getElementById('charCount').textContent = '0';
        document.querySelectorAll('.service-pill.active')
          .forEach(p => p.classList.remove('active'));

        // Show success
        if (successBanner) {
          successBanner.style.display = 'flex';
          successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(() => { successBanner.style.display = 'none'; }, 7000);
        }
      } else {
        // Show field errors from server
        if (data.errors) {
          Object.entries(data.errors).forEach(([field, msg]) => {
            const el = document.getElementById(field);
            if (el) { el.classList.add('is-invalid'); }
          });
        }
        if (errorBanner && errorMsg) {
          errorMsg.textContent = data.message || 'Validation failed. Please check your inputs.';
          errorBanner.style.display = 'flex';
        }
      }
    } catch (err) {
      console.error('Submit error:', err);
      if (errorBanner && errorMsg) {
        errorMsg.textContent = 'Network error. Please try again.';
        errorBanner.style.display = 'flex';
      }
    } finally {
      btn.disabled = false;
      btnText.textContent = 'Send Message';
      if (btnIcon)    btnIcon.style.display    = '';
      if (btnSpinner) btnSpinner.style.display = 'none';
    }
  });
}

/* ── Skill bars – animate on scroll ───────────────────────────────────── */
function animateSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el  = entry.target;
        const pct = el.style.width; // already set inline from template
        el.style.width = '0';
        requestAnimationFrame(() => {
          setTimeout(() => { el.style.width = pct; }, 50);
        });
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(el => {
    const saved = el.style.width;
    el.dataset.target = saved;
    el.style.width = '0';
    observer.observe(el);
  });
}
animateSkillBars();

/* ── Expose globals needed by inline onclick attrs ─────────────────────── */
window.toggleFaq   = toggleFaq;
window.togglePill  = togglePill;
window.updateCount = updateCount;
