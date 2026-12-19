// ===== Creative Studio: JavaScript =====
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const hasHero = !!document.querySelector('.hero');
  if (hasHero) document.body.classList.add('has-hero');

  // 1. Header changes on scroll
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // 2. Mobile menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });

  // 3. Use your photos: if the file exists, show it
  const usePhoto = (el, src) => {
    const img = new Image();
    img.onload = () => {
      el.style.backgroundImage = `url(${src})`;
      el.classList.add('has-photo');
    };
    img.src = src;
  };
  document.querySelectorAll('.ph[data-photo]').forEach(el => usePhoto(el, el.dataset.photo));
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) usePhoto(heroBg, 'images/hero.jpg');

  // 4. Smooth reveal of blocks
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // 5. Counter animation
  const counters = document.querySelectorAll('[data-count]');
  const co = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      co.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => co.observe(c));

  // 6. Workshop filter by category
  const filters = document.getElementById('filters');
  if (filters) {
    filters.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      filters.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const f = chip.dataset.filter;
      document.querySelectorAll('#catalog .card').forEach(card => {
        card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f);
      });
    });
  }

  // 7. Client-side form validation
  const rules = {
    full_name: v => v.trim().length >= 3 || 'Enter your first and last name (at least 3 characters).',
    name: v => v.trim().length >= 2 || 'Enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email.',
    phone: v => /^\+?[0-9\s\-()]{10,18}$/.test(v) || 'Enter a valid phone number.',
    workshop_id: v => v !== '' || 'Choose a workshop.',
    guests: v => (+v >= 1 && +v <= 10) || 'Number of guests must be 1 to 10.',
    subject: v => v.trim().length >= 3 || 'Enter a subject.',
    message: v => v.trim().length >= 10 || 'Message is too short (at least 10 characters).',
  };
  const check = (input) => {
    const rule = rules[input.name];
    if (!rule) return true;
    const res = rule(input.value);
    const field = input.closest('.field');
    const err = field.querySelector('.err');
    if (res === true) {
      field.classList.remove('has-error'); field.classList.add('valid');
      if (err) err.textContent = '';
      return true;
    }
    field.classList.add('has-error'); field.classList.remove('valid');
    if (err) err.textContent = res;
    return false;
  };
  document.querySelectorAll('form.form').forEach(form => {
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(i => {
      i.addEventListener('blur', () => check(i));
      i.addEventListener('input', () => { if (i.closest('.field').classList.contains('has-error')) check(i); });
    });
    form.addEventListener('submit', (e) => {
      let ok = true;
      inputs.forEach(i => { if (!check(i)) ok = false; });
      if (!ok) {
        e.preventDefault();
        const first = form.querySelector('.has-error input, .has-error select, .has-error textarea');
        if (first) first.focus();
      }
    });
  });

  // 8. Booking price calculation
  const sel = document.getElementById('workshop_id');
  const guests = document.getElementById('guests');
  const total = document.getElementById('total');
  if (sel && guests && total) {
    const calc = () => {
      const opt = sel.options[sel.selectedIndex];
      const price = opt && opt.dataset.price ? +opt.dataset.price : 0;
      const n = Math.max(1, +guests.value || 1);
      total.hidden = !price;
      document.getElementById('totalSum').textContent = (price * n).toLocaleString('en-US') + ' ₸';
    };
    sel.addEventListener('change', calc);
    guests.addEventListener('input', calc);
    calc();
  }

  // 9. Message character counter
  const msg = document.getElementById('message');
  const counter = document.getElementById('counter');
  if (msg && counter) {
    const upd = () => counter.textContent = msg.value.length + '/500';
    msg.addEventListener('input', upd); upd();
  }
});


// ===== Static mode (GitHub Pages): forms work without a server =====
document.addEventListener('DOMContentLoaded', () => {
  const S = window.SITE || {};
  const waLink = (text) => 'https://wa.me/' + (S.whatsapp || '') + '?text=' + encodeURIComponent(text);

  // Contacts from config.js
  document.querySelectorAll('[data-site]').forEach(el => { const v = S[el.dataset.site]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink('Hello! I have a question about Creative Studio.'); });

  // Preselect workshop from the link: register.html?workshop=3
  const sel = document.getElementById('workshop_id');
  const wid = new URLSearchParams(location.search).get('workshop');
  if (sel && wid) { sel.value = wid; sel.dispatchEvent(new Event('change')); }

  const save = (key, data) => {
    try {
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      list.push({ ...data, created_at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(list));
    } catch (e) {}
  };

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  const reg = document.getElementById('regForm');
  if (reg) reg.addEventListener('submit', (e) => {
    if (e.defaultPrevented) return;          // validation failed
    e.preventDefault();
    const d = Object.fromEntries(new FormData(reg));
    save('cs_bookings', d);
    const opt = sel.options[sel.selectedIndex];
    const price = (+opt.dataset.price || 0) * (+d.guests || 1);
    const parts = opt.textContent.trim().split(' — ');
    const date = parts.length > 1 ? parts[parts.length - 1] : '';
    const title = parts[0];
    const msg = ["Hello! I'd like to book a workshop.", '',
      'Workshop: ' + title, 'Date: ' + date, 'Guests: ' + d.guests,
      'Estimated price: ' + price.toLocaleString('en-US') + ' ₸', '',
      'Name: ' + d.full_name.trim(), 'Phone: ' + d.phone.trim(), 'Email: ' + d.email.trim()]
      .concat(d.comment && d.comment.trim() ? ['Comment: ' + d.comment.trim()] : []).join('\n');
    const url = waLink(msg);

    const box = el('div', 'success-box');
    const wa = el('a', 'btn btn-wa', 'Send on WhatsApp'); wa.href = url; wa.target = '_blank'; wa.rel = 'noopener'; wa.id = 'waLink';
    const home = el('a', 'btn btn-dark', 'Back to home'); home.href = 'index.html';
    box.append(el('div', 'check', '✓'), el('h2', '', 'Thank you, ' + d.full_name.trim().split(' ')[0] + '!'),
      el('p', '', 'Your booking is received. Opening WhatsApp with your booking details…'), wa, home);
    reg.replaceWith(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => { window.location.href = url; }, 2500);
  });

  const con = document.getElementById('contactForm');
  if (con) con.addEventListener('submit', (e) => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    const d = Object.fromEntries(new FormData(con));
    save('cs_feedback', d);
    const box = el('div', 'success-box');
    const again = el('a', 'btn btn-dark', 'Write again'); again.href = 'contact.html';
    box.append(el('div', 'check', '✓'), el('h2', '', 'Message sent'),
      el('p', '', 'Thank you, ' + d.name.trim() + '! We will reply to you at ' + d.email + '.'), again);
    con.replaceWith(box);
  });
});
