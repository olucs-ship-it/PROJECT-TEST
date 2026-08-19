/**
 * StorageManager - Centralized WebStorage wrapper for persistent portfolio data.
 * Safe fallback for environments where localStorage is disabled or restricted.
 */
class StorageManager {
  constructor() {
    this.isSupported = this.checkSupport();
    this.memoryFallback = {};
  }

  checkSupport() {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, testKey);
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      console.warn('LocalStorage is not supported or accessible. Using in-memory fallback.');
      return false;
    }
  }

  get(key, defaultValue = null) {
    if (this.isSupported) {
      try {
        const item = localStorage.getItem(`portfolio_${key}`);
        return item ? JSON.parse(item) : defaultValue;
      } catch (e) {
        console.error(`Error reading ${key} from storage:`, e);
        return defaultValue;
      }
    }
    return this.memoryFallback[key] !== undefined ? this.memoryFallback[key] : defaultValue;
  }

  set(key, value) {
    if (this.isSupported) {
      try {
        localStorage.setItem(`portfolio_${key}`, JSON.stringify(value));
        return true;
      } catch (e) {
        console.error(`Error saving ${key} to storage:`, e);
        return false;
      }
    }
    this.memoryFallback[key] = value;
    return true;
  }

  remove(key) {
    if (this.isSupported) {
      localStorage.removeItem(`portfolio_${key}`);
    } else {
      delete this.memoryFallback[key];
    }
  }

  // --- Specific Feature Helpers ---

  // Theme & Accent
  getTheme() { return this.get('theme', 'dark'); }
  setTheme(theme) { return this.set('theme', theme); }

  getAccent() { return this.get('accent', 'cyan'); }
  setAccent(accent) { return this.set('accent', accent); }

  // Sound FX
  getSoundEnabled() { return this.get('sound_enabled', false); }
  setSoundEnabled(enabled) { return this.set('sound_enabled', enabled); }

  // Bookmarks
  getBookmarks() { return this.get('bookmarks', []); }
  toggleBookmark(projectId) {
    const bookmarks = this.getBookmarks();
    const index = bookmarks.indexOf(projectId);
    let isBookmarked = false;
    if (index > -1) {
      bookmarks.splice(index, 1);
      isBookmarked = false;
    } else {
      bookmarks.push(projectId);
      isBookmarked = true;
    }
    this.set('bookmarks', bookmarks);
    return isBookmarked;
  }
  isBookmarked(projectId) {
    return this.getBookmarks().includes(projectId);
  }

  // Project Likes
  getProjectLikes() {
    return this.get('project_likes', {
      'p-1': 142,
      'p-2': 98,
      'p-3': 215,
      'p-4': 76,
      'p-5': 189,
      'p-6': 114
    });
  }
  getUserLikedProjects() {
    return this.get('user_liked_projects', []);
  }
  likeProject(projectId) {
    const userLikes = this.getUserLikedProjects();
    const likes = this.getProjectLikes();
    
    if (userLikes.includes(projectId)) {
      // Unlike
      const index = userLikes.indexOf(projectId);
      userLikes.splice(index, 1);
      likes[projectId] = Math.max(0, (likes[projectId] || 1) - 1);
      this.set('user_liked_projects', userLikes);
      this.set('project_likes', likes);
      return { liked: false, count: likes[projectId] };
    } else {
      // Like
      userLikes.push(projectId);
      likes[projectId] = (likes[projectId] || 0) + 1;
      this.set('user_liked_projects', userLikes);
      this.set('project_likes', likes);
      return { liked: true, count: likes[projectId] };
    }
  }

  // Guestbook Messages
  getGuestbook() {
    const defaultEntries = [
      {
        id: 'gb-1',
        name: 'Elena Rostova',
        message: 'Incredible attention to UI details and fluid animations! Loved collaborating on the AI analytics platform.',
        timestamp: '2026-08-14T14:22:00.000Z',
        avatar: 'ER'
      },
      {
        id: 'gb-2',
        name: 'David Kim',
        message: 'The performance optimization work on our enterprise dashboard was top tier. 60fps glassmorphism at its best!',
        timestamp: '2026-08-17T09:15:00.000Z',
        avatar: 'DK'
      }
    ];
    return this.get('guestbook', defaultEntries);
  }
  addGuestbookEntry(entry) {
    const entries = this.getGuestbook();
    entries.unshift(entry);
    this.set('guestbook', entries);
    return entries;
  }
  deleteGuestbookEntry(id) {
    let entries = this.getGuestbook();
    entries = entries.filter(item => item.id !== id);
    this.set('guestbook', entries);
    return entries;
  }
  clearGuestbook() {
    this.set('guestbook', []);
    return [];
  }

  // Visitor Tracking
  incrementVisitorCount() {
    const count = (this.get('visitor_count', 1240)) + 1;
    this.set('visitor_count', count);
    return count;
  }
  getVisitorCount() {
    return this.get('visitor_count', 1241);
  }
}

// Global singleton instance
window.storageManager = new StorageManager();
