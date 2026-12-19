// ===== Настройки =====
// Для GitHub Pages нет PHP/MySQL. Чтобы формы реально отправляли данные,
// создай форму на https://formspree.io (бесплатно) и вставь ссылку сюда, например:
// const REGISTRATION_ENDPOINT = 'https://formspree.io/f/xxxxxxx';
const REGISTRATION_ENDPOINT = '';
const FEEDBACK_ENDPOINT = '';
// Если ссылки пустые — работает демо-режим: данные сохраняются в localStorage браузера.

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

function setupForm(formId, messageId, endpoint, storageKey, successText) {
  const form = document.getElementById(formId);
  const message = document.getElementById(messageId);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.className = 'form-message';
    if (!form.checkValidity()) {
      form.reportValidity();
      message.textContent = 'Please complete all required fields correctly.';
      message.classList.add('error');
      return;
    }
    const submit = form.querySelector('button[type="submit"]');
    const original = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Sending...';
    try {
      const data = new FormData(form);
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
        if (!response.ok) throw new Error('Request failed.');
      } else {
        const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
        items.push({ ...Object.fromEntries(data.entries()), created_at: new Date().toISOString() });
        localStorage.setItem(storageKey, JSON.stringify(items));
      }
      message.textContent = successText;
      form.reset();
    } catch (error) {
      message.textContent = 'Could not send the form. Please try again later.';
      message.classList.add('error');
    } finally {
      submit.disabled = false;
      submit.textContent = original;
    }
  });
}
setupForm('registrationForm', 'registrationMessage', REGISTRATION_ENDPOINT, 'palette_guests', 'Thank you! Your guest profile has been created.');
setupForm('feedbackForm', 'feedbackMessage', FEEDBACK_ENDPOINT, 'palette_feedback', 'Your message has been sent. Thank you for contacting Palette.');
