/**
 * ThemeManager - Manages Theme modes (Dark, Light, Cyberpunk) & Accent presets.
 * Synchronizes with WebStorage (LocalStorage) and updates UI states.
 */
class ThemeManager {
  constructor() {
    this.currentTheme = window.storageManager.getTheme();
    this.currentAccent = window.storageManager.getAccent();
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme, false);
    this.applyAccent(this.currentAccent, false);
    this.bindEvents();
  }

  applyTheme(theme, save = true) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    
    if (save) {
      window.storageManager.setTheme(theme);
      if (window.soundFX) window.soundFX.playClick();
      this.updateActiveThemeUI();
    }
  }

  applyAccent(accent, save = true) {
    this.currentAccent = accent;
    document.documentElement.setAttribute('data-accent', accent);

    if (save) {
      window.storageManager.setAccent(accent);
      if (window.soundFX) window.soundFX.playClick();
      this.updateActiveAccentUI();
      // Update canvas colors if initialized
      if (window.activeCanvasBg) {
        window.activeCanvasBg.updateAccentFromCSS();
      }
    }
  }

  updateActiveThemeUI() {
    const themeButtons = document.querySelectorAll('.theme-option-btn');
    themeButtons.forEach(btn => {
      if (btn.dataset.themeVal === this.currentTheme) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  updateActiveAccentUI() {
    const swatches = document.querySelectorAll('.accent-swatch');
    swatches.forEach(swatch => {
      if (swatch.dataset.accentVal === this.currentAccent) {
        swatch.classList.add('active');
      } else {
        swatch.classList.remove('active');
      }
    });
  }

  bindEvents() {
    // Customizer drawer toggle
    const customizerToggle = document.getElementById('customizer-toggle');
    const customizerPanel = document.getElementById('customizer-panel');
    const customizerClose = document.getElementById('customizer-close');

    if (customizerToggle && customizerPanel) {
      customizerToggle.addEventListener('click', () => {
        customizerPanel.classList.toggle('active');
        if (window.soundFX) window.soundFX.playPop();
      });

      if (customizerClose) {
        customizerClose.addEventListener('click', () => {
          customizerPanel.classList.remove('active');
        });
      }

      // Close when clicking outside
      document.addEventListener('click', (e) => {
        if (!customizerPanel.contains(e.target) && !customizerToggle.contains(e.target)) {
          customizerPanel.classList.remove('active');
        }
      });
    }

    // Theme mode options
    const themeButtons = document.querySelectorAll('.theme-option-btn');
    themeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.themeVal;
        this.applyTheme(theme);
      });
    });

    // Accent swatches
    const swatches = document.querySelectorAll('.accent-swatch');
    swatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        const accent = swatch.dataset.accentVal;
        this.applyAccent(accent);
      });
    });

    // Sound FX switch
    const soundToggle = document.getElementById('sound-toggle-input');
    if (soundToggle) {
      soundToggle.checked = window.storageManager.getSoundEnabled();
      soundToggle.addEventListener('change', (e) => {
        window.storageManager.setSoundEnabled(e.target.checked);
        if (e.target.checked && window.soundFX) {
          window.soundFX.playChime();
        }
      });
    }

    // Quick theme toggle in header (Dark / Light toggle)
    const quickThemeBtn = document.getElementById('quick-theme-toggle');
    if (quickThemeBtn) {
      quickThemeBtn.addEventListener('click', () => {
        const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(nextTheme);
        if (window.showToast) {
          window.showToast(`Switched to ${nextTheme.toUpperCase()} theme`, '🎨');
        }
      });
    }

    this.updateActiveThemeUI();
    this.updateActiveAccentUI();
  }
}

window.ThemeManager = ThemeManager;
