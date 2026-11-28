/**
 * LeFun Learning Platform - Universal UI Helper & Component Loader
 * Controls dynamic sidebar, topbar, toast alerts, modals, and quick role switching.
 */

// Toast notification helper
function showToast(title, message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: 'fa-solid fa-circle-check',
    error: 'fa-solid fa-circle-xmark',
    warning: 'fa-solid fa-triangle-exclamation',
    info: 'fa-solid fa-circle-info'
  };

  const toast = document.createElement('div');
  toast.className = `lefun-toast toast-${type}`;
  toast.innerHTML = `
    <div class="lefun-toast-icon">
      <i class="${icons[type] || icons.info}"></i>
    </div>
    <div class="lefun-toast-content">
      <div class="lefun-toast-title">${title}</div>
      <div class="lefun-toast-msg">${message}</div>
    </div>
    <button class="lefun-toast-close" onclick="this.parentElement.remove()">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    setTimeout(() => toast.remove(), 250);
  }, 4000);
}

// Global App Utilities
const App = {
  _resolveAssetPath(path) {
    if (!path) return '';
    const isSubDir =
      window.location.pathname.includes('/student/') ||
      window.location.pathname.includes('/parent/') ||
      window.location.pathname.includes('/contributor/') ||
      window.location.pathname.includes('/admin/') ||
      window.location.pathname.includes('/competitions/');
    const clean = String(path).replace(/^\.\.\//, '');
    return isSubDir ? `../${clean}` : clean;
  },

  init() {
    this.setupSidebarToggle();
    this.setupActiveLinks();
    this.renderHeaderUserInfo();
    this.setupGlobalSearch();
    this.setupRoleSwitcher();
  },

  setupSidebarToggle() {
    const toggleBtn = document.querySelector('.sidebar-toggle-btn');
    const closeBtn = document.querySelector('.sidebar-close-btn');
    const sidebar = document.querySelector('.app-sidebar');

    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('show');
      });
    }

    if (closeBtn && sidebar) {
      closeBtn.addEventListener('click', () => {
        sidebar.classList.remove('show');
      });
    }

    // Close on click outside on mobile
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 768 && sidebar && sidebar.classList.contains('show')) {
        if (!sidebar.contains(e.target) && (!toggleBtn || !toggleBtn.contains(e.target))) {
          sidebar.classList.remove('show');
        }
      }
    });
  },

  setupActiveLinks() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.sidebar-nav-item .nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.endsWith(currentPath)) {
        link.classList.add('active');
      }
    });
  },

  renderHeaderUserInfo() {
    const user = StorageService.getCurrentUser();
    if (!user) return;

    const resolvedAvatar = user.avatar ? this._resolveAssetPath(user.avatar) : '';

    // Topbar Profile Chip
    const nameEl = document.querySelector('.user-profile-chip-name');
    const subEl = document.querySelector('.user-profile-chip-sub');
    const avatarEl = document.querySelector('.user-profile-chip img');

    if (nameEl) nameEl.textContent = user.fullName || user.username;
    if (subEl) subEl.textContent = (user.role || '').toUpperCase() + (user.standard ? ` • ${user.standard}` : '');
    if (avatarEl && resolvedAvatar) avatarEl.src = resolvedAvatar;

    // Sidebar Bottom Info
    const sbNameEl = document.querySelector('.user-mini-name');
    const sbRoleEl = document.querySelector('.user-mini-role');
    const sbAvatarEl = document.querySelector('.user-mini-avatar');

    if (sbNameEl) sbNameEl.textContent = user.fullName || user.username;
    if (sbRoleEl && user.role) sbRoleEl.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    if (sbAvatarEl && resolvedAvatar) sbAvatarEl.src = resolvedAvatar;
  },

  setupGlobalSearch() {
    const searchInputs = document.querySelectorAll('.topbar-search-input');
    searchInputs.forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const query = input.value.trim().toLowerCase();
          if (!query) return;

          if (query.includes('math') || query.includes('algebra') || query.includes('equation')) {
            showToast('Search Result', 'Navigating to Mathematics module...', 'info');
            setTimeout(() => window.location.href = '../student/my-learning.html?subject=sub_math', 500);
          } else if (query.includes('science') || query.includes('light') || query.includes('cell')) {
            showToast('Search Result', 'Navigating to Science module...', 'info');
            setTimeout(() => window.location.href = '../student/my-learning.html?subject=sub_sci', 500);
          } else if (query.includes('quiz')) {
            showToast('Search Result', 'Opening Quizzes...', 'info');
            setTimeout(() => window.location.href = '../student/quizzes.html', 500);
          } else if (query.includes('competition') || query.includes('olympiad')) {
            showToast('Search Result', 'Opening Inter-School Competitions...', 'info');
            setTimeout(() => window.location.href = '../competitions/index.html', 500);
          } else if (query.includes('leaderboard') || query.includes('rank')) {
            showToast('Search Result', 'Opening Leaderboard...', 'info');
            setTimeout(() => window.location.href = '../student/leaderboard.html', 500);
          } else {
            showToast('Search', `Searching learning topics for "${input.value}"...`, 'info');
          }
        }
      });
    });
  },

  setupRoleSwitcher() {
    window.switchAccountRole = function(role) {
      const users = StorageService.getUsers();
      const targetUser = users.find(u => u.role === role);
      if (targetUser) {
        StorageService.setCurrentUser(targetUser);
        showToast('Account Switch', `Switched to ${targetUser.fullName} (${role.toUpperCase()})`, 'success');
        setTimeout(() => {
          AuthService.redirectToDashboard(role);
        }, 600);
      }
    };
    window.switchDemoRole = window.switchAccountRole;
  },

  logoutUser() {
    if (confirm('Are you sure you want to log out of LeFun?')) {
      StorageService.logout();
      showToast('Logged Out', 'You have successfully logged out.', 'info');
      setTimeout(() => {
        const isSubDir = window.location.pathname.includes('/student/') ||
                         window.location.pathname.includes('/parent/') ||
                         window.location.pathname.includes('/contributor/') ||
                         window.location.pathname.includes('/admin/') ||
                         window.location.pathname.includes('/competitions/');
        window.location.href = isSubDir ? '../login.html' : 'login.html';
      }, 500);
    }
  }
};

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});