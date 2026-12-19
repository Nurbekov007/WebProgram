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

function setupForm(formId, messageId) {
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
      const response = await fetch(form.action, {method:'POST', body:new FormData(form), headers:{'Accept':'application/json'}});
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Request failed.');
      message.textContent = result.message;
      form.reset();
    } catch (error) {
      message.textContent = 'The server is not connected yet. Run the project with PHP and MySQL configured, then try again.';
      message.classList.add('error');
    } finally {
      submit.disabled = false;
      submit.textContent = original;
    }
  });
}
setupForm('registrationForm', 'registrationMessage');
setupForm('feedbackForm', 'feedbackMessage');