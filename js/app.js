/**
 * Main Application Orchestrator
 */

// Global Toast System
window.showToast = function(message, icon = '✨') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

// Main App Execution when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Canvas Background
  window.activeCanvasBg = new CanvasBackground('bg-canvas');

  // 2. Initialize Theme System
  window.themeManager = new ThemeManager();

  // 3. Initialize Contact Center & Live Clock
  initContactAndClock();

  // 4. Initialize Visitor Counter
  const visitorCount = window.storageManager.incrementVisitorCount();
  const visitorBadge = document.getElementById('visitor-count-badge');
  if (visitorBadge) {
    visitorBadge.textContent = Number(visitorCount).toLocaleString();
  }

  // 5. Initialize Typewriter
  initTypewriter();

  // 6. Initialize Projects Showcase & Search/Filter
  initProjectsShowcase();

  // 7. Initialize Skills Tab Filter
  initSkillsMatrix();

  // 8. Initialize Scroll Spy & Sticky Header
  initScrollSpy();

  // 9. Initialize 3D Card Tilt Effects
  init3DTilt();

  // 10. Initialize Scroll Reveal Observers & Stats Counter
  initScrollAnimations();

  // 11. Mobile Navigation
  initMobileNav();
});

/* --------------------------------------------------------------------------
   Typewriter Animation
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const typewriterEl = document.getElementById('typewriter-text');
  if (!typewriterEl) return;

  const roles = [
    'Senior Full-Stack Engineer',
    'AI Systems Architect',
    'High-Performance UI Craftsman',
    'Distributed Systems Builder'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2200; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before typing next
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   Projects Showcase (Filtering, Search, Likes, Bookmarks, Modals)
   -------------------------------------------------------------------------- */
function initProjectsShowcase() {
  const grid = document.getElementById('projects-grid');
  const searchInput = document.getElementById('project-search-input');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const modalOverlay = document.getElementById('project-modal-overlay');
  const modalContainer = document.getElementById('project-modal-content');
  const modalClose = document.getElementById('project-modal-close');

  let activeCategory = 'all';
  let searchQuery = '';

  function renderProjects() {
    if (!grid) return;

    const likesData = window.storageManager.getProjectLikes();
    const userLikes = window.storageManager.getUserLikedProjects();
    const bookmarks = window.storageManager.getBookmarks();

    const filtered = window.PORTFOLIO_PROJECTS.filter(project => {
      const matchesCategory = activeCategory === 'all' || 
        (activeCategory === 'saved' ? bookmarks.includes(project.id) : project.category === activeCategory);
      const matchesSearch = project.title.toLowerCase().includes(searchQuery) ||
        project.summary.toLowerCase().includes(searchQuery) ||
        project.tags.some(t => t.toLowerCase().includes(searchQuery));
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-secondary);">
          <p style="font-size: 1.5rem; margin-bottom: 0.5rem;">🔍 No matching projects found</p>
          <span style="font-size: 0.9rem; color: var(--text-muted);">Try a different search keyword or category filter.</span>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const isBookmarked = bookmarks.includes(p.id);
      const isLiked = userLikes.includes(p.id);
      const likeCount = likesData[p.id] || 0;

      return `
        <div class="project-card tilt-target" data-project-id="${p.id}">
          <div class="project-banner" style="background: ${p.bannerGradient}; display: flex; align-items: center; justify-content: center; position: relative;">
            <div style="font-size: 4rem; opacity: 0.85; filter: drop-shadow(0 10px 20px rgba(0,0,0,0.5));">${p.icon}</div>
            <span class="project-category-badge">${p.categoryLabel}</span>
            <button class="project-bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="toggleProjectBookmark('${p.id}')" title="Bookmark project">
              ${isBookmarked ? '★' : '☆'}
            </button>
          </div>

          <div class="project-content">
            <div class="project-title-row">
              <h3 class="project-title">${p.title}</h3>
              <div class="project-likes-pill ${isLiked ? 'liked' : ''}" onclick="toggleProjectLike('${p.id}')" title="Appreciate project">
                <span>${isLiked ? '❤️' : '🤍'}</span>
                <span class="like-count" id="like-count-${p.id}">${likeCount}</span>
              </div>
            </div>

            <p class="project-desc">${p.summary}</p>

            <div class="project-tags">
              ${p.tags.slice(0, 4).map(t => `<span class="project-tag">${t}</span>`).join('')}
              ${p.tags.length > 4 ? `<span class="project-tag">+${p.tags.length - 4}</span>` : ''}
            </div>

            <div class="project-actions">
              <button class="project-details-btn" onclick="openProjectModal('${p.id}')">
                Case Study <span>→</span>
              </button>
              <div class="project-external-links">
                <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="View Source">
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                </a>
                <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="Live Demo">
                  <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    init3DTilt();
  }

  // Filter Buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      if (window.soundFX) window.soundFX.playClick();
      renderProjects();
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderProjects();
    });
  }

  // Toggle Bookmark Global Helper
  window.toggleProjectBookmark = function(projectId) {
    const isBookmarked = window.storageManager.toggleBookmark(projectId);
    if (window.soundFX) window.soundFX.playPop();
    if (window.showToast) {
      window.showToast(isBookmarked ? 'Project saved to bookmarks!' : 'Project removed from bookmarks', isBookmarked ? '⭐' : '🗑️');
    }
    renderProjects();
  };

  // Toggle Like Global Helper
  window.toggleProjectLike = function(projectId) {
    const res = window.storageManager.likeProject(projectId);
    if (window.soundFX) window.soundFX.playPop();
    if (window.showToast && res.liked) {
      window.showToast('Thanks for the like!', '❤️');
    }
    renderProjects();
  };

  // Project Modal Dialog
  window.openProjectModal = function(projectId) {
    const project = window.PORTFOLIO_PROJECTS.find(p => p.id === projectId);
    if (!project || !modalContainer || !modalOverlay) return;

    modalContainer.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="project-category-badge" style="position: static; display: inline-block; margin-bottom: 0.75rem;">${project.categoryLabel}</span>
        <h2 style="font-size: 1.85rem; margin-bottom: 0.5rem;">${project.title}</h2>
        <p style="color: var(--text-secondary); font-size: 1rem; line-height: 1.6;">${project.fullDescription}</p>
      </div>

      <div style="background: var(--bg-tertiary); padding: 1.25rem; border-radius: var(--radius-md); margin-bottom: 1.5rem; border: 1px solid var(--border-subtle);">
        <h4 style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--accent-primary);">⚡ Performance Metrics & Key Outcomes</h4>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; text-align: center;">
          ${Object.entries(project.metrics).map(([key, val]) => `
            <div>
              <div style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--text-primary);">${val}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">${key}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="margin-bottom: 1.75rem;">
        <h4 style="font-size: 0.95rem; margin-bottom: 0.6rem; color: var(--text-secondary);">Tech Stack & Architecture</h4>
        <div class="project-tags">
          ${project.tags.map(t => `<span class="project-tag" style="padding: 0.35rem 0.85rem;">${t}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <a href="${project.liveUrl}" target="_blank" class="btn btn-primary" style="flex: 1;">
          <span>Explore Live Application</span> →
        </a>
        <a href="${project.githubUrl}" target="_blank" class="btn btn-secondary" style="flex: 1;">
          <span>View Source Code</span>
        </a>
      </div>
    `;

    modalOverlay.classList.add('active');
    if (window.soundFX) window.soundFX.playPop();
  };

  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  renderProjects();
}

/* --------------------------------------------------------------------------
   Skills Matrix Interactive Filtering
   -------------------------------------------------------------------------- */
function initSkillsMatrix() {
  const tabButtons = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.skillCat;

      if (window.soundFX) window.soundFX.playClick();

      skillCards.forEach(card => {
        if (cat === 'all' || card.dataset.skillCat === cat) {
          card.style.display = 'block';
          // Trigger progress bar animate
          const fill = card.querySelector('.skill-progress-fill');
          if (fill) {
            const width = fill.dataset.level || '80%';
            fill.style.width = width;
          }
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Trigger initial progress widths
  setTimeout(() => {
    document.querySelectorAll('.skill-progress-fill').forEach(fill => {
      fill.style.width = fill.dataset.level || '85%';
    });
  }, 200);
}

/* --------------------------------------------------------------------------
   Scroll Spy & Sticky Header
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const header = document.querySelector('.header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header sticky styling
    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Active Section highlight
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3D Tilt Card Interaction
   -------------------------------------------------------------------------- */
function init3DTilt() {
  const tiltTargets = document.querySelectorAll('.tilt-target, .hero-card-3d');

  tiltTargets.forEach(card => {
    if (card._hasTilt) return;
    card._hasTilt = true;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* --------------------------------------------------------------------------
   Scroll Animations & Metrics Counters
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal-on-scroll, .reveal-stagger');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  // Stat Counter Animation
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target, 10);
        const prefix = entry.target.dataset.prefix || '';
        const suffix = entry.target.dataset.suffix || '';
        let current = 0;
        const duration = 1500;
        const step = target / (duration / 25);

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            entry.target.textContent = `${prefix}${target}${suffix}`;
            clearInterval(timer);
          } else {
            entry.target.textContent = `${prefix}${Math.floor(current)}${suffix}`;
          }
        }, 25);

        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => statsObserver.observe(stat));
}

/* --------------------------------------------------------------------------
   Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      if (window.soundFX) window.soundFX.playClick();
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   Contact Center & Live Clock
   -------------------------------------------------------------------------- */
function initContactAndClock() {
  // Live Clock
  const clockEl = document.getElementById('live-developer-clock');
  if (clockEl) {
    const updateClock = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // Copy Email
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'segunmanuelleye@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        if (window.soundFX) window.soundFX.playPop();
        if (window.showToast) window.showToast('Email copied to clipboard!', '📋');
      }).catch(() => {
        if (window.showToast) window.showToast(`Email: ${email}`, '📧');
      });
    });
  }

  // Direct Contact Form
  const contactForm = document.getElementById('direct-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject')?.value.trim() || 'General Inquiry';
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        if (window.showToast) window.showToast('Please fill out all required fields', '⚠️');
        return;
      }

      contactForm.reset();
      if (window.soundFX) window.soundFX.playChime();
      if (window.showToast) {
        window.showToast(`Thank you ${name}! Your message has been sent.`, '🚀');
      }
    });
  }
}

