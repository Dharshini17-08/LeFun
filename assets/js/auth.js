const API_BASE = 'http://127.0.0.1:5000/api';

const AuthService = {
  requireAuth(allowedRoles = []) {
    const user = StorageService.getCurrentUser();
    if (!user) { window.location.href = '../login.html'; return null; }
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      alert(`Access Restricted: This portal is for ${allowedRoles.join('/')} only. Redirecting...`);
      this.redirectToDashboard(user.role);
      return null;
    }
    return user;
  },

  redirectToDashboard(role, isRoot = false) {
    const map = { student: 'student/dashboard.html', parent: 'parent/dashboard.html', contributor: 'contributor/dashboard.html', admin: 'admin/dashboard.html' };
    const path = map[role] || 'login.html';
    window.location.href = isRoot ? path : '../' + path;
  },

  async login(usernameOrEmail, password, selectedRole) {
    const cleanIdentifier = (usernameOrEmail || '').trim();
    const cleanPassword = (password || '').trim();
    try {
      const resp = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: cleanIdentifier, password: cleanPassword, role: selectedRole })
      });
      const res = await resp.json();
      if (res.success && res.user) {
        StorageService.setCurrentUser(res.user);
        StorageService.addAuditLog('User Login', `${res.user.username} (${res.user.role})`, 'Logged in via MySQL');
        return res;
      }
      if (resp.status === 403) return res;
    } catch (e) {
      console.warn('Backend unreachable, checking local demo users...');
    }
    const users = StorageService.getUsers();
    const matchedUser = users.find(u => (u.username.toLowerCase() === cleanIdentifier.toLowerCase() || u.email.toLowerCase() === cleanIdentifier.toLowerCase()) && u.password === cleanPassword);
    if (!matchedUser) return { success: false, message: 'Invalid username/email or password.' };
    if (selectedRole && matchedUser.role !== selectedRole) return { success: false, message: `This account is registered as '${matchedUser.role}'. Please select the '${matchedUser.role}' role card above.` };
    StorageService.setCurrentUser(matchedUser);
    StorageService.addAuditLog('User Login', `${matchedUser.username} (${matchedUser.role})`, 'Logged in successfully');
    return { success: true, user: matchedUser };
  },

  async _registerWithBackend(userObj, logMsg) {
    const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);

    if (isLocalHost) {
      try {
        const resp = await fetch(`${API_BASE}/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userObj)
        });
        const res = await resp.json();
        if (res.success && res.user) {
          StorageService.saveUser(res.user);
          StorageService.setCurrentUser(res.user);
          StorageService.addAuditLog('New Registration', `${res.user.username} (${res.user.role})`, logMsg);
          return res;
        }
        if (res && res.message) return res;
      } catch (e) {
        console.warn('Backend unreachable, saving registration in browser storage...');
      }
    }

    const existingUsers = StorageService.getUsers();
    const duplicate = existingUsers.find(
      u =>
        u.username.toLowerCase() === userObj.username.toLowerCase() ||
        u.email.toLowerCase() === userObj.email.toLowerCase()
    );
    if (duplicate) {
      return { success: false, message: 'An account with this username or email already exists.' };
    }

    StorageService.saveUser(userObj);
    StorageService.setCurrentUser(userObj);
    StorageService.addAuditLog('New Registration', `${userObj.username} (${userObj.role})`, `${logMsg} (Browser Demo Mode)`);
    return { success: true, user: userObj };
  },

  async registerStudent(formData) {
    const newStudent = { id: 'usr_student_' + Date.now(), username: formData.username.trim(), email: formData.email.trim(), password: formData.password, role: 'student', fullName: formData.fullName.trim(), school: formData.schoolName.trim(), standard: formData.standard || 'Class 8', parentMobile: formData.parentMobile.trim(), avatar: 'assets/images/avatar-student.svg', xp: 100, streak: 1, lastActiveDate: new Date().toISOString().split('T')[0], badges: ['first_lesson'], completedActivities: [], quizHistory: [] };
    return await this._registerWithBackend(newStudent, `Registered from ${newStudent.school}`);
  },

  async registerParent(formData) {
    const newParent = { id: 'usr_parent_' + Date.now(), username: formData.username.trim(), email: formData.email.trim(), password: formData.password, role: 'parent', fullName: formData.fullName.trim(), mobile: formData.mobile.trim(), avatar: 'assets/images/avatar-parent.svg', linkedStudentUsername: 'alex', notificationsCount: 1 };
    return await this._registerWithBackend(newParent, 'Parent registered successfully');
  },

  async registerContributor(formData) {
    const newContributor = { id: 'usr_contributor_' + Date.now(), username: formData.username.trim(), email: formData.email.trim(), password: formData.password, role: 'contributor', fullName: formData.fullName.trim(), qualification: formData.qualification.trim(), mobile: formData.mobile.trim(), avatar: 'assets/images/avatar-contributor.svg', totalUploads: 0, approvedUploads: 0, pendingUploads: 0, totalViews: 0, rating: 5.0 };
    return await this._registerWithBackend(newContributor, 'Contributor registered successfully');
  },

  requestPasswordReset(email) {
    const users = StorageService.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) return { success: false, message: 'No registered user found with this email address.' };
    const otpCode = '4829';
    sessionStorage.setItem('lefun_reset_email', user.email);
    sessionStorage.setItem('lefun_reset_otp', otpCode);
    return { success: true, otp: otpCode, email: user.email };
  },

  verifyResetOTP(enteredOTP) {
    const correctOTP = sessionStorage.getItem('lefun_reset_otp') || '4829';
    if (enteredOTP.trim() === correctOTP) { sessionStorage.setItem('lefun_otp_verified', 'true'); return { success: true }; }
    return { success: false, message: 'Invalid verification code. Please check and try again.' };
  },

  updatePassword(newPassword) {
    const email = sessionStorage.getItem('lefun_reset_email');
    if (!email) return { success: false, message: 'Password reset session expired. Please start over.' };
    const users = StorageService.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false, message: 'User not found.' };
    user.password = newPassword;
    StorageService.saveUser(user);
    sessionStorage.removeItem('lefun_reset_email');
    sessionStorage.removeItem('lefun_reset_otp');
    sessionStorage.removeItem('lefun_otp_verified');
    StorageService.addAuditLog('Password Reset', user.username, 'Password was updated successfully');
    return { success: true };
  }
};