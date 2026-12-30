document.getElementById('year').textContent = new Date().getFullYear();

const sticky = document.querySelector('.sticky-cta');
if (sticky && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    sticky.classList.toggle('hide', entry.isIntersecting);
  }).observe(document.getElementById('audit'));
}

const form = document.getElementById('contact');
const status = document.getElementById('status');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = 'Thanks! I will reply within one business day.';
  } catch {
    status.textContent = 'Something went wrong. Please email trigun.websecurity@gmail.com directly.';
  }
});
