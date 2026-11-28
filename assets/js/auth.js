/**
 * LeFun Learning Platform - Authentication & Role Guard Service
 * Supports full-stack Flask + MySQL authentication with automatic fallback
 * when running on static hosting (e.g., Vercel without a live backend).
 */

const AuthService = {
  getApiBase() {
    if (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') {
      return 'http://127.0.0.1:5000/api';
    }
    return window.LEFUN_API_URL || '';
  },

  async login(identifier, password, selectedRole = '') {
    const cleanIdent = String(identifier || '').trim();
    const cleanPass = String(password || '').trim();
    const cleanRole = String(selectedRole || '').trim().toLowerCase();

    if (!cleanIdent || !cleanPass) {
      return { success: false, message: 'Please enter both username/email and password.' };
    }

    const apiBase = this.getApiBase();

    // 1. Try Flask + MySQL Backend API first if configured / local
    if (apiBase) {
      try {
        const resp = await fetch(`${apiBase}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identifier: cleanIdent,
            password: cleanPass,
            role: cleanRole
          })
        });

        if (resp.ok) {
          const data = await resp.json();
          if (data.success && data.user) {
            StorageService.saveUser(data.user);
            StorageService.setCurrentUser(data.user);
            return { success: true, user: data.user };
          }
          return { success: false, message: data.message || 'Login failed.' };
        } else if (resp.status === 401 || resp.status === 403) {
          const errData = await resp.json().catch(() => ({}));
          return { success: false, message: errData.message || 'Invalid credentials or wrong role.' };
        }
      } catch (err) {
        console.warn('Backend API unreachable, falling back to local user store:', err.message);
      }
    }

    // 2. Fallback: Authenticate against StorageService / DEFAULT_DATA users (works on Vercel)
    const users = StorageService.getUsers();
    const matched = users.find(u =>
      (u.username && u.username.toLowerCase() === cleanIdent.toLowerCase()) ||
      (u.email && u.email.toLowerCase() === cleanIdent.toLowerCase())
    );

    if (!matched) {
      return { success: false, message: 'User not found. Please check your username or register.' };
    }

    if (matched.password && matched.password !== cleanPass) {
      return { success: false, message: 'Incorrect password.' };
    }

    if (cleanRole && matched.role && matched.role.toLowerCase() !== cleanRole) {
      return {
        success: false,
        message: `This account is registered as '${matched.role}'. Please select the '${matched.role}' role card above.`
      };
    }

    StorageService.setCurrentUser(matched);
    return { success: true, user: matched };
  },

  async register(userPayload) {
    const apiBase = this.getApiBase();

    if (apiBase) {
      try {
        const resp = await fetch(`${apiBase}/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userPayload)
        });
        if (resp.ok) {
          const data = await resp.json();
          if (data.success && data.user) {
            StorageService.saveUser(data.user);
            StorageService.setCurrentUser(data.user);
            return { success: true, user: data.user };
          }
        } else if (resp.status === 400 || resp.status === 409) {
          const errData = await resp.json().catch(() => ({}));
          return { success: false, message: errData.message || 'Registration failed.' };
        }
      } catch (err) {
        console.warn('Backend register unreachable, saving locally:', err.message);
      }
    }

    // Fallback local registration
    const existing = StorageService.getUserByUsername(userPayload.username || userPayload.email);
    if (existing) {
      return { success: false, message: 'Username or email is already registered.' };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      xp: 0,
      streak: 1,
      badges: [],
      completedActivities: [],
      quizHistory: [],
      avatar: `../assets/images/avatar-${userPayload.role || 'student'}.svg`,
      ...userPayload
    };
    StorageService.saveUser(newUser);
    StorageService.setCurrentUser(newUser);
    return { success: true, user: newUser };
  },

  redirectToDashboard(role) {
    const r = String(role || '').toLowerCase();
    const isSubDir =
      window.location.pathname.includes('/student/') ||
      window.location.pathname.includes('/parent/') ||
      window.location.pathname.includes('/contributor/') ||
      window.location.pathname.includes('/admin/') ||
      window.location.pathname.includes('/competitions/');
    const prefix = isSubDir ? '../' : '';

    const routes = {
      student: `${prefix}student/dashboard.html`,
      parent: `${prefix}parent/dashboard.html`,
      contributor: `${prefix}contributor/dashboard.html`,
      admin: `${prefix}admin/dashboard.html`
    };
    window.location.href = routes[r] || `${prefix}student/dashboard.html`;
  },

  requireAuth(allowedRoles = []) {
    const user = StorageService.getCurrentUser();
    const isSubDir =
      window.location.pathname.includes('/student/') ||
      window.location.pathname.includes('/parent/') ||
      window.location.pathname.includes('/contributor/') ||
      window.location.pathname.includes('/admin/') ||
      window.location.pathname.includes('/competitions/');
    const loginPath = isSubDir ? '../login.html' : 'login.html';

    if (!user) {
      window.location.href = loginPath;
      return null;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      this.redirectToDashboard(user.role);
      return null;
    }

    return user;
  }
};