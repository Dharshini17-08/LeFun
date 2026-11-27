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

    // Topbar Profile Chip
    const nameEl = document.querySelector('.user-profile-chip-name');
    const subEl = document.querySelector('.user-profile-chip-sub');
    const avatarEl = document.querySelector('.user-profile-chip img');

    if (nameEl) nameEl.textContent = user.fullName || user.username;
    if (subEl) subEl.textContent = user.role.toUpperCase() + (user.standard ? ` • ${user.standard}` : '');
    if (avatarEl && user.avatar) avatarEl.src = user.avatar.replace('../', '');

    // Sidebar Bottom Info
    const sbNameEl = document.querySelector('.user-mini-name');
    const sbRoleEl = document.querySelector('.user-mini-role');
    const sbAvatarEl = document.querySelector('.user-mini-avatar');

    if (sbNameEl) sbNameEl.textContent = user.fullName || user.username;
    if (sbRoleEl) sbRoleEl.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    if (sbAvatarEl && user.avatar) sbAvatarEl.src = user.avatar.replace('../', '');
  },

  setupGlobalSearch() {
    const searchInputs = document.querySelectorAll('.topbar-search-input');
    searchInputs.forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const query = input.value.trim().toLowerCase();
          if (!query) return;

          // Quick search jump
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
            showToast('Search', `Found 3 learning topics matching "${input.value}"!`, 'info');
          }
        }
      });
    });
  },

  setupRoleSwitcher() {
    // Allows switching demo accounts directly from any portal
    window.switchDemoRole = function(role) {
      const users = StorageService.getUsers();
      const targetUser = users.find(u => u.role === role);
      if (targetUser) {
        StorageService.setCurrentUser(targetUser);
        showToast('Demo Switch', `Switched to ${targetUser.fullName} (${role.toUpperCase()})`, 'success');
        setTimeout(() => {
          AuthService.redirectToDashboard(role);
        }, 600);
      }
    };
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


/* ---------- Demo-mode bar: marks demo-only behaviour + global reset ---------- */
(function () {
  function mount() {
    if (document.getElementById('demoBar')) return;
    const bar = document.createElement('div');
    bar.id = 'demoBar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Demo mode');
    bar.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:2000;display:flex;gap:8px;align-items:center;' +
      'background:#321477;color:#fff;padding:6px 8px 6px 12px;border-radius:999px;font-size:.78rem;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:calc(100vw - 24px)';
    bar.innerHTML = '<span>Demo mode · data stays in this browser</span>' +
      '<button type="button" id="demoResetBtn" style="border:0;border-radius:999px;padding:4px 10px;background:#fff;color:#321477;font-weight:600;cursor:pointer">Reset demo data</button>';
    document.body.appendChild(bar);
    document.getElementById('demoResetBtn').addEventListener('click', () => {
      if (!confirm('Reset all demo data (users, progress, submissions) to the original sample data?')) return;
      localStorage.removeItem('lefun_data');
      sessionStorage.clear();
      if (window.StorageService) StorageService.resetToDefaults();
      if (typeof showToast === 'function') showToast('Reset', 'Demo data restored', 'info');
      setTimeout(() => location.reload(), 500);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
