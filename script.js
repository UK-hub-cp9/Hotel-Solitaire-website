const BOOK_URL = 'https://letsbook.me/booking/hotelsolitaire';
const WHATSAPP_URL = 'https://wa.me/918087511888?text=' + encodeURIComponent('Hello Hotel Solitaire, I would like to make an enquiry.');

document.querySelectorAll('.book-link').forEach((link) => {
  link.href = BOOK_URL;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});
document.querySelectorAll('.wa-link').forEach((link) => {
  link.href = WHATSAPP_URL;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

const menu = document.getElementById('menu');
const nav = document.getElementById('navLinks');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
    menu.textContent = opened ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = '☰';
  }));
}

document.querySelectorAll('.faq details').forEach((details) => {
  const summary = details.querySelector('summary');
  const answer = details.querySelector('p');
  if (!summary || !answer || !answer.animate) return;
  let animation;
  summary.addEventListener('click', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (animation) animation.cancel();
    const opening = !details.open || details.dataset.closing === 'true';
    details.dataset.closing = String(!opening);
    if (opening) details.open = true;
    const height = answer.offsetHeight;
    animation = answer.animate(
      opening
        ? [{ height: '0px', opacity: 0 }, { height: height + 'px', opacity: 1 }]
        : [{ height: height + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
      { duration: 250, easing: 'ease-out' }
    );
    animation.onfinish = () => {
      if (!opening) details.open = false;
      details.dataset.closing = 'false';
      animation = null;
    };
  });
});

const header = document.querySelector('.header');
if (header && document.body.classList.contains('over-hero')) {
  const update = () => header.classList.toggle('solid', window.scrollY > 40);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

document.querySelectorAll('[data-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    button.parentElement.querySelectorAll('[data-tab]').forEach((other) => {
      const active = other === button;
      other.setAttribute('aria-pressed', String(active));
      document.getElementById(other.dataset.tab).hidden = !active;
    });
  });
});

// Static hosting has no server, so enquiry forms open a pre-filled WhatsApp chat.
document.querySelectorAll('form[data-enquiry]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const lines = ['Hello Hotel Solitaire, ' + form.dataset.enquiry + '.'];
    new FormData(form).forEach((value, name) => {
      if (value) lines.push(name + ': ' + value);
    });
    window.open('https://wa.me/918087511888?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
});

const reviewTrack = document.querySelector('.review-grid');
if (reviewTrack && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  Array.from(reviewTrack.children).forEach((review) => {
    const duplicate = review.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    reviewTrack.appendChild(duplicate);
  });
  reviewTrack.classList.add('is-moving');
  const pauseButton = document.querySelector('.review-pause');
  if (pauseButton) {
    pauseButton.hidden = false;
    pauseButton.addEventListener('click', () => {
      const paused = reviewTrack.classList.toggle('is-paused');
      pauseButton.setAttribute('aria-pressed', String(paused));
      pauseButton.textContent = paused ? 'Play reviews' : 'Pause reviews';
    });
  }
}
