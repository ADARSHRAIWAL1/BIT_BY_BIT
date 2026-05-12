/* ==========================================
   BITTY BIT CLUB — script.js
   ========================================== */

// ===== LOADER =====
const loader = document.getElementById('loader');
const loaderFill = document.querySelector('.loader-fill');
const loaderStatus = document.getElementById('loader-status');

const statuses = [
  'Booting systems...',
  'Loading 500+ builders...',
  'Initializing club modules...',
  'Almost there...',
  'Welcome to Bitty Bit!'
];

let progress = 0;
let statusIdx = 0;

function runLoader() {
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress > 100) progress = 100;
    loaderFill.style.width = progress + '%';

    const newIdx = Math.floor((progress / 100) * (statuses.length - 1));
    if (newIdx !== statusIdx) {
      statusIdx = newIdx;
      loaderStatus.textContent = statuses[statusIdx];
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        startCounters();
      }, 400);
    }
  }, 80);
}

document.body.style.overflow = 'hidden';
runLoader();


// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();


// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});


// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');

hamburger.addEventListener('click', () => {
  mobileMenu.style.display = 'flex';
  requestAnimationFrame(() => mobileMenu.classList.add('open'));
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  setTimeout(() => {
    mobileMenu.style.display = 'none';
  }, 400);
}

mobileClose.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});


// ===== MATRIX CANVAS =====
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ{}[]<>/\\';
const fontSize = 13;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array.from({ length: columns }, () => Math.random() * -100);

function drawMatrix() {
  ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#00e5ff';
  ctx.font = fontSize + 'px Space Mono, monospace';

  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

let matrixRunning = true;
const matrixInterval = setInterval(drawMatrix, 50);

// Pause matrix when hero is not visible
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (!matrixRunning) {
        matrixRunning = true;
      }
    }
  });
}, { threshold: 0.1 });
heroObserver.observe(document.getElementById('home'));


// ===== COUNTER ANIMATION =====
function startCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current);
    }, 16);
  });
}


// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

// Add reveal classes
document.querySelectorAll('.domain-card, .event-row, .team-card, .contact-card, .tl-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// Stagger reveal for grids
const gridObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.children;
      Array.from(children).forEach((child, i) => {
        setTimeout(() => {
          child.style.opacity = '1';
          child.style.transform = 'translateY(0)';
        }, i * 80);
      });
      gridObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.domains-grid, .team-grid, .contact-grid').forEach(grid => {
  gridObserver.observe(grid);
});

// Add the revealed style
const revealStyle = document.createElement('style');
revealStyle.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(revealStyle);


// ===== EVENT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const eventRows = document.querySelectorAll('.event-row');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    eventRows.forEach(row => {
      const type = row.dataset.type;
      if (filter === 'all' || type === filter) {
        row.classList.remove('hidden');
        row.style.opacity = '0';
        row.style.transform = 'translateX(-10px)';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            row.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
          });
        });
      } else {
        row.classList.add('hidden');
      }
    });
  });
});


// ===== TEAM DATA =====
const teamData = {
  core: [
    { initials: 'AK', name: 'Atherva Sahai', role: 'President' },
    { initials: 'PS', name: 'Chavi Agarwal', role: 'Vice President' },
    { initials: 'RM', name: 'Jiya Arora', role: 'General Seceratory' },
    
  ],
  leads: [
    { initials: 'KS', name: 'Vedant Mishra', role: 'Tech lead' },
    { initials: 'MP', name: 'Mansi Patel', role: 'Frontend Lead' },
    { initials: 'AG', name: 'Aarav Gupta', role: 'ML/AI Lead' },
    { initials: 'DV', name: 'Divya Verma', role: 'UX Research Lead' },
    { initials: 'RB', name: 'Rahul Bansal', role: 'Content Lead' },
    { initials: 'SP', name: 'Sakshi Pandey', role: 'PR Lead' },
  ]
};

function renderTeam(tabKey) {
  const grid = document.getElementById('team-grid');
  grid.innerHTML = '';

  teamData[tabKey].forEach((member, i) => {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.innerHTML = `
      <div class="team-avatar">${member.initials}</div>
      <h4>${member.name}</h4>
      <div class="role">${member.role}</div>
      <div class="team-socials">
        <a href="#" title="GitHub">🐙</a>
        <a href="#" title="LinkedIn">💼</a>
        <a href="#" title="Twitter">🐦</a>
      </div>
    `;
    grid.appendChild(card);

    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 70);
  });
}

renderTeam('core');

document.querySelectorAll('.team-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.team-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderTeam(tab.dataset.tab);
  });
});


// ===== COUNTDOWN TIMER =====
const targetDate = new Date('2025-05-25T00:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hrs').textContent = '00';
    document.getElementById('cd-mins').textContent = '00';
    document.getElementById('cd-secs').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hrs').textContent = String(hrs).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ===== JOIN FORM =====
const joinForm = document.getElementById('join-form');
const formSuccess = document.getElementById('form-success');

if (joinForm) {
  joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    joinForm.style.opacity = '0';
    joinForm.style.transform = 'scale(0.97)';
    joinForm.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

    setTimeout(() => {
      joinForm.style.display = 'none';
      formSuccess.style.display = 'block';
      formSuccess.style.opacity = '0';
      formSuccess.style.transform = 'scale(0.97)';
      formSuccess.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          formSuccess.style.opacity = '1';
          formSuccess.style.transform = 'scale(1)';
        });
      });
    }, 300);
  });
}


// ===== SMOOTH ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => navObserver.observe(section));


// ===== DOMAIN CARD HOVER RIPPLE =====
document.querySelectorAll('.domain-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', x + '%');
    card.style.setProperty('--mouse-y', y + '%');
  });
});


// ===== PARALLAX HERO GRID =====
const heroBgGrid = document.querySelector('.hero-bg-grid');
window.addEventListener('scroll', () => {
  if (heroBgGrid) {
    const offset = window.scrollY * 0.3;
    heroBgGrid.style.transform = `translateY(${offset}px)`;
  }
});


// ===== PAGE ENTRY ANIMATION — stagger sections =====
document.querySelectorAll('.section').forEach((section, i) => {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.section-eyebrow, .section-title, .section-sub').forEach((el, j) => {
          el.style.opacity = '0';
          el.style.transform = 'translateY(20px)';
          setTimeout(() => {
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, j * 100);
        });
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  sectionObserver.observe(section);
});

console.log('%c[BITTY BIT CLUB]', 'color: #00e5ff; font-size: 24px; font-weight: bold; font-family: Space Mono;');
console.log('%cVIT Bhopal\'s Premier Tech Community', 'color: #8888aa; font-size: 12px;');
console.log('%c$ npm run build-something-amazing', 'color: #00f5a0; font-size: 11px; font-family: Space Mono;');