// Shared navigation + footer (the admin page is deliberately NOT linked here)
const PAGES = [
  ['index.html','Home'],
  ['products.html','Products'],
  ['services.html','Services'],
  ['book.html','Book a service'],
  ['account.html','My account'],
  ['contact.html','Contact']
];
const here = location.pathname.split('/').pop() || 'index.html';

const navEl = document.getElementById('site-nav');
if (navEl) {
  navEl.innerHTML = `<div class="wrap">
    <a href="index.html" style="text-decoration:none"><strong>WIZARD ELECTRONIC</strong></a>
    <ul>${PAGES.map(([h,t]) => `<li><a href="${h}" class="${h===here?'active':''}">${t}</a></li>`).join('')}</ul>
  </div>`;
}

const footEl = document.getElementById('site-footer');
if (footEl) {
  footEl.innerHTML = `<div class="wrap">
    <div class="cols">
      <div>
        <h2>WIZARD ELECTRONIC COMPANY</h2>
        <p>Have a question, need a repair, or want to upgrade your equipment? Contact WIZARD ELECTRONIC COMPANY.</p>
      </div>
      <div>
        <p>Email: <a href="mailto:wizardelectronic2@gmail.com">wizardelectronic2@gmail.com</a></p>
        <p>Phone: <a href="tel:0792014201">0792014201</a></p>
      </div>
      <div>
        <p>LinkedIn: wizard electronic</p>
        <p>Instagram: wizard-elec services</p>
      </div>
    </div>
    <p class="end">We look forward to helping you with your computer and electronic device needs.</p>
  </div>`;
}

// Small helper for tab / pill groups
function tabs(id, cb) {
  const box = document.getElementById(id);
  if (!box) return;
  box.querySelectorAll('button').forEach(b => b.onclick = () => {
    box.querySelectorAll('button').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    cb(b.textContent);
  });
}
