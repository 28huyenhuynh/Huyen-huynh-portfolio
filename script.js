// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
}, observerOptions);

function initScrollAnimations() {
  const header = document.querySelector('header');
  if (header) { header.classList.add('scroll-reveal-scale'); observer.observe(header); }

  document.querySelectorAll('section').forEach(section => {
    section.classList.add('scroll-reveal'); observer.observe(section);
  });

  document.querySelectorAll('.card').forEach(card => {
    card.classList.add('scroll-reveal-scale'); observer.observe(card);
  });

  document.querySelectorAll('h2').forEach(heading => {
    heading.classList.add('scroll-reveal-left'); observer.observe(heading);
  });

  const footer = document.querySelector('footer');
  if (footer) { footer.classList.add('scroll-reveal'); observer.observe(footer); }
}
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ============================================
// SMOOTH SCROLL (global)
// ============================================
document.documentElement.style.scrollBehavior = 'smooth';

// ============================================
// PARALLAX EFFECT FOR HEADER IMAGE
// ============================================
let ticking = false;
function updateHeaderParallax() {
  const header = document.querySelector('header');
  const headerImg = document.querySelector('header img');
  if (!header || !headerImg) return;

  const scrolled = window.pageYOffset;
  const rate = scrolled * 0.3;
  if (scrolled < window.innerHeight) {
    headerImg.style.transform = `translateY(${rate}px)`;
  }
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(updateHeaderParallax); ticking = true; }
});

// ============================================
// CONTACT FORM HANDLER (demo)
// ============================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) return showFormMessage('Please fill in all required fields.', 'error');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return showFormMessage('Please enter a valid email address.', 'error');

  showFormMessage(`Thank you, ${name}! Your message has been received. (This is a demo form)`, 'success');
  createConfetti(contactForm);

  setTimeout(() => {
    contactForm.reset();
    formMessage.textContent = '';
    formMessage.className = 'form-message';
  }, 3500);
});

function showFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
  formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Simple confetti effect
function createConfetti(container) {
  const colors = ['#B56576', '#E56B6F', '#EAAC8B', '#6D597A', '#355070'];
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = `${container.getBoundingClientRect().left + Math.random() * container.offsetWidth}px`;
    confetti.style.top = `${container.getBoundingClientRect().top}px`;
    confetti.style.opacity = '1';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.borderRadius = '50%';
    confetti.style.transition = 'all 1s ease-out';

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.style.transform = `translate(${(Math.random() - 0.5) * 300}px, ${Math.random() * 300 + 200}px) rotate(${Math.random() * 360}deg)`;
      confetti.style.opacity = '0';
    }, 10);

    setTimeout(() => confetti.remove(), 1100);
  }
}

// ============================================
// NOTEBOOK
// ============================================
const noteInput = document.getElementById('noteText');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');
const noteError = document.getElementById('noteError');
const emptyState = document.getElementById('emptyState');

let noteCounter = 0;

addNoteBtn.addEventListener('click', addNote);
noteInput.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    addNote();
  }
});
noteInput.addEventListener('input', function() {
  if (this.value.trim()) clearError();
});

function addNote() {
  const text = noteInput.value.trim();
  if (!text) return showError('Please type your note before adding.');
  if (text.length < 3) return showError('Note is too short. Please write at least 3 characters.');

  clearError();
  if (emptyState) emptyState.style.display = 'none';

  createNoteElement(text);

  noteInput.style.transition = 'all 0.3s ease';
  noteInput.style.transform = 'scale(0.98)';
  setTimeout(() => { noteInput.value = ''; noteInput.style.transform = 'scale(1)'; }, 150);
  setTimeout(() => noteInput.focus(), 200);

  showSuccessFeedback();
}

function createNoteElement(text) {
  const noteDiv = document.createElement('div');
  noteDiv.className = 'note-item';
  noteDiv.setAttribute('role', 'article');
  noteDiv.setAttribute('aria-label', 'Note');
  noteDiv.id = `note-${++noteCounter}`;

  const content = document.createElement('div');
  content.className = 'note-content';

  const p = document.createElement('p');
  p.className = 'note-text';
  p.textContent = text;

  const ts = document.createElement('small');
  ts.className = 'note-timestamp';
  const now = new Date();
  ts.textContent = `${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;

  const del = document.createElement('button');
  del.className = 'delete-note-btn';
  del.innerHTML = '🗑️';
  del.setAttribute('aria-label', 'Delete this note');
  del.title = 'Delete note';
  del.addEventListener('click', () => deleteNote(noteDiv));

  content.appendChild(p);
  content.appendChild(ts);
  noteDiv.appendChild(content);
  noteDiv.appendChild(del);

  notesContainer.insertBefore(noteDiv, notesContainer.firstChild);

  setTimeout(() => { noteDiv.classList.add('note-appear'); observer.observe(noteDiv); }, 10);
  setTimeout(() => noteDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

function deleteNote(noteElement) {
  const text = noteElement.querySelector('.note-text').textContent;
  if (text.length > 50 && !confirm('This is a longer note. Are you sure you want to delete it?')) return;

  noteElement.classList.add('note-exit');
  noteElement.classList.remove('note-appear');

  setTimeout(() => {
    noteElement.remove();
    if (!notesContainer.querySelector('.note-item') && emptyState) {
      emptyState.style.display = 'block';
      emptyState.classList.add('scroll-reveal');
      observer.observe(emptyState);
    }
  }, 300);
}

function showError(message) {
  noteError.textContent = message;
  noteError.style.display = 'block';
  noteInput.classList.add('input-error');
  setTimeout(() => noteInput.classList.remove('input-error'), 500);
  setTimeout(() => { if (noteError.textContent === message) clearError(); }, 5000);
}

function clearError() {
  noteError.textContent = '';
  noteError.style.display = 'none';
}

function showSuccessFeedback() {
  const successIcon = document.createElement('span');
  successIcon.textContent = '✓';
  Object.assign(successIcon.style, {
    position: 'fixed',
    top: '50%', left: '50%',
    transform: 'translate(-50%, -50%) scale(0)',
    fontSize: '64px', color: '#52B788', fontWeight: 'bold',
    zIndex: 10000, pointerEvents: 'none',
    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
  });
  document.body.appendChild(successIcon);

  setTimeout(() => { successIcon.style.transform = 'translate(-50%, -50%) scale(1)'; successIcon.style.opacity = '1'; }, 10);
  setTimeout(() => { successIcon.style.transform = 'translate(-50%, -50%) scale(0)'; successIcon.style.opacity = '0'; }, 600);
  setTimeout(() => successIcon.remove(), 1000);
}

// ============================================
// NAV ANCHOR SMOOTH SCROLL (anchors only)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(event) {
    const href = this.getAttribute('href');
    if (href && href !== '#') {
      event.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================
// PAGE LOAD FADE-IN
// ============================================
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease-in';
  setTimeout(() => { document.body.style.opacity = '1'; }, 100);
});

// Friendly console message
console.log('%c✨ Welcome to my personal website! ✨', 'color: #B56576; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');
console.log('%c🎨 Beautiful design with scroll animations', 'color: #6D597A; font-size: 14px;');
console.log('%c💻 Built with HTML, CSS, and vanilla JavaScript', 'color: #355070; font-size: 14px;');
console.log('%c📝 Try the interactive notebook feature!', 'color: #EAAC8B; font-size: 14px;');
