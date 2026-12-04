// Navigazione mobile
const topBar = document.querySelector('.top');
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
if (burger && nav && topBar) {
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    topBar.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    topBar.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

// Prenotazione dimostrativa: non invia dati a un server
const form = document.getElementById('prenota');
if (form) {
  const dateField = form.elements['data'];
  dateField.min = new Date().toLocaleDateString('en-CA');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields = form.elements;
    const confirmation = document.getElementById('conferma');
    const day = new Date(fields['data'].value + 'T12:00:00').toLocaleDateString('it-IT', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    document.getElementById('riepilogo').innerHTML =
      `<li><strong>Nome:</strong> ${escapeHTML(fields['nome'].value)}</li>` +
      `<li><strong>Quando:</strong> ${escapeHTML(day)}, ore ${escapeHTML(fields['ora'].value)}</li>` +
      `<li><strong>Persone:</strong> ${escapeHTML(fields['persone'].value)}</li>` +
      `<li><strong>Contatto:</strong> ${escapeHTML(fields['telefono'].value)}</li>`;
    form.hidden = true;
    confirmation.classList.add('show');
    confirmation.focus();
  });
  const resetButton = document.getElementById('nuova');
  if (resetButton) resetButton.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    confirmation.classList.remove('show');
    dateField.min = new Date().toLocaleDateString('en-CA');
  });
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[char]));
}
