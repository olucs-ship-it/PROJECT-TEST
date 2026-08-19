/**
 * GuestbookManager - Interactive persistent guestbook and contact center.
 * Persists comments, testimonials and contact submissions in LocalStorage.
 */
class GuestbookManager {
  constructor() {
    this.entriesContainer = document.getElementById('guestbook-entries');
    this.countLabel = document.getElementById('guestbook-count');
    this.form = document.getElementById('guestbook-form');
    this.clearBtn = document.getElementById('clear-guestbook-btn');
    this.exportBtn = document.getElementById('export-guestbook-btn');
    
    this.init();
  }

  init() {
    this.render();
    this.bindEvents();
    this.initClock();
  }

  getInitials(name) {
    if (!name) return 'AN';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  formatDate(isoString) {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (e) {
      return 'Recent';
    }
  }

  render() {
    if (!this.entriesContainer) return;
    const entries = window.storageManager.getGuestbook();

    if (this.countLabel) {
      this.countLabel.textContent = `${entries.length} Message${entries.length === 1 ? '' : 's'}`;
    }

    if (entries.length === 0) {
      this.entriesContainer.innerHTML = `
        <div class="empty-guestbook">
          <p>No messages yet in the guestbook.</p>
          <span style="font-size: 0.8rem; color: var(--text-muted);">Be the first to leave a note or feedback below!</span>
        </div>
      `;
      return;
    }

    this.entriesContainer.innerHTML = entries.map(item => `
      <div class="guestbook-entry" data-id="${item.id}">
        <div class="entry-header">
          <div class="entry-user">
            <div class="entry-avatar">${item.avatar || this.getInitials(item.name)}</div>
            <span>${this.escapeHTML(item.name)}</span>
          </div>
          <span class="entry-time">${this.formatDate(item.timestamp)}</span>
        </div>
        <p class="entry-msg">${this.escapeHTML(item.message)}</p>
        <button class="entry-delete-btn" onclick="window.guestbookManager.deleteEntry('${item.id}')" title="Delete message">
          ✕ Remove
        </button>
      </div>
    `).join('');
  }

  escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  deleteEntry(id) {
    window.storageManager.deleteGuestbookEntry(id);
    this.render();
    if (window.soundFX) window.soundFX.playPop();
    if (window.showToast) window.showToast('Message removed from local storage', '🗑️');
  }

  bindEvents() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('gb-name');
        const msgInput = document.getElementById('gb-message');

        const name = nameInput.value.trim();
        const message = msgInput.value.trim();

        if (!name || !message) {
          if (window.showToast) window.showToast('Please provide both your name and a message', '⚠️');
          return;
        }

        const newEntry = {
          id: 'gb-' + Date.now(),
          name: name,
          message: message,
          timestamp: new Date().toISOString(),
          avatar: this.getInitials(name)
        };

        window.storageManager.addGuestbookEntry(newEntry);
        this.render();

        nameInput.value = '';
        msgInput.value = '';

        if (window.soundFX) window.soundFX.playChime();
        if (window.showToast) window.showToast('Message posted and saved to WebStorage!', '✨');
      });
    }

    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all local guestbook messages?')) {
          window.storageManager.clearGuestbook();
          this.render();
          if (window.showToast) window.showToast('Guestbook cleared', '🧹');
        }
      });
    }

    if (this.exportBtn) {
      this.exportBtn.addEventListener('click', () => {
        const entries = window.storageManager.getGuestbook();
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(entries, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `portfolio_guestbook_${Date.now()}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();

        if (window.showToast) window.showToast('Guestbook exported as JSON!', '📥');
      });
    }

    // Copy Email Action
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        const email = 'alex.dev@example.com';
        navigator.clipboard.writeText(email).then(() => {
          if (window.soundFX) window.soundFX.playPop();
          if (window.showToast) window.showToast('Email copied to clipboard!', '📋');
        }).catch(() => {
          if (window.showToast) window.showToast(`Email: ${email}`, '📧');
        });
      });
    }

    // Direct Contact Form
    const directContactForm = document.getElementById('direct-contact-form');
    if (directContactForm) {
      directContactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const senderName = document.getElementById('contact-name').value.trim();
        const senderEmail = document.getElementById('contact-email').value.trim();
        const senderMsg = document.getElementById('contact-message').value.trim();

        if (!senderName || !senderEmail || !senderMsg) {
          if (window.showToast) window.showToast('Please fill out all fields', '⚠️');
          return;
        }

        // Also save to guestbook for preview & persistent feedback
        const entry = {
          id: 'contact-' + Date.now(),
          name: senderName + ' (Direct Inquiry)',
          message: senderMsg,
          timestamp: new Date().toISOString(),
          avatar: this.getInitials(senderName)
        };
        window.storageManager.addGuestbookEntry(entry);
        this.render();

        directContactForm.reset();
        if (window.soundFX) window.soundFX.playChime();
        if (window.showToast) window.showToast('Thank you! Your message was received & saved locally.', '🚀');
      });
    }
  }

  initClock() {
    const clockEl = document.getElementById('live-developer-clock');
    if (!clockEl) return;

    const updateClock = () => {
      const now = new Date();
      // Format 24-hour / 12-hour time with timezone info
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      clockEl.textContent = timeString;
    };

    updateClock();
    setInterval(updateClock, 1000);
  }
}

window.GuestbookManager = GuestbookManager;
