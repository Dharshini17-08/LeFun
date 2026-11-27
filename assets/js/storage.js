/**
 * LeFun Learning Platform - LocalStorage Persistence & State Manager
 * Handles data synchronization, session state, duplicate-XP protection, and CRUD operations.
 */

const STORAGE_KEYS = {
  DATA: 'lefun_data',
  CURRENT_USER: 'lefun_current_user',
  SESSION_REMEMBER: 'lefun_remember_me'
};

const StorageService = {
  /**
   * Initializes local storage with seed data if not present or corrupt
   */
  init() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DATA);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(DEFAULT_DATA));
      } else if (JSON.parse(raw).dataVersion !== DEFAULT_DATA.dataVersion) {
        // Migration: add any new default subjects/quizzes without touching users/progress
        const parsed = JSON.parse(raw);
        ['subjects', 'quizzes'].forEach(k => {
          parsed[k] = parsed[k] || [];
          DEFAULT_DATA[k].forEach(d => { if (!parsed[k].some(x => x.id === d.id)) parsed[k].push(d); });
        });
        parsed.dataVersion = DEFAULT_DATA.dataVersion;
        localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(parsed));
      } else if (raw.includes("f15u5H_2G3k") || raw.includes("e_Xw2eF1U6k") || !raw.includes("youtube-nocookie.com")) {
        // Automatically upgrade existing localStorage with verified educational video URLs
        try {
          const parsed = JSON.parse(raw);
          parsed.subjects = DEFAULT_DATA.subjects;
          parsed.submissions = DEFAULT_DATA.submissions;
          localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(parsed));
          console.log("LeFun: Upgraded syllabus video sources with verified educational streams.");
        } catch (err) {
          localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(DEFAULT_DATA));
        }
      }
    } catch (e) {
      console.error("Failed to initialize LeFun storage:", e);
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(DEFAULT_DATA));
    }
  },

  /**
   * Reset local storage back to default mock data (useful for demonstration reset)
   */
  resetToDefaults() {
    localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(DEFAULT_DATA));
    // If currently logged in, re-sync session
    const current = this.getCurrentUser();
    if (current) {
      const updated = this.getUsers().find(u => u.username === current.username);
      if (updated) {
        this.setCurrentUser(updated);
      }
    }
  },

  /**
   * Fetch all app data
   */
  getData() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.DATA)) || DEFAULT_DATA;
    } catch (e) {
      return DEFAULT_DATA;
    }
  },

  /**
   * Save entire app data tree
   */
  saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error("Storage save failed:", e);
      return false;
    }
  },

  /* -------------------------------------------------------------
     USER AUTH & SESSION
  ------------------------------------------------------------- */
  getCurrentUser() {
    try {
      const u = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (!u) {
        // Default to demo student if none logged in yet
        const defaultStudent = this.getData().users.find(x => x.username === 'alex');
        this.setCurrentUser(defaultStudent);
        return defaultStudent;
      }
      return JSON.parse(u);
    } catch (e) {
      return null;
    }
  },

  setCurrentUser(user) {
    if (!user) {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } else {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    }
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  getUsers() {
    return this.getData().users || [];
  },

  getUserByUsername(username) {
    const users = this.getUsers();
    return users.find(u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === username.toLowerCase());
  },

  saveUser(userObj) {
    const data = this.getData();
    const idx = data.users.findIndex(u => u.id === userObj.id || u.username === userObj.username);
    if (idx >= 0) {
      data.users[idx] = { ...data.users[idx], ...userObj };
    } else {
      userObj.id = userObj.id || 'usr_' + Date.now();
      data.users.push(userObj);
    }
    this.saveData(data);

    // Keep session in sync if updated user is current user
    const current = this.getCurrentUser();
    if (current && current.username === userObj.username) {
      this.setCurrentUser(data.users[idx >= 0 ? idx : data.users.length - 1]);
    }
    return userObj;
  },

  deleteUser(userId) {
    const data = this.getData();
    data.users = data.users.filter(u => u.id !== userId);
    this.saveData(data);
    this.addAuditLog('User Deleted', 'admin', `Deleted user ID: ${userId}`);
    return true;
  },

  /* -------------------------------------------------------------
     XP & GAMIFICATION (PREVENTS DUPLICATE XP)
  ------------------------------------------------------------- */
  /**
   * Awards XP for a completed activity, guaranteeing NO DUPLICATE REWARD
   * @param {string} activityId unique identifier (e.g. 'topic_math_1', 'quiz_sci_1')
   * @param {number} xpAmount XP to award
   * @param {string} activityName Human-readable name for logging
   * @returns {Object} result metadata
   */
  awardActivityXP(activityId, xpAmount, activityName) {
    const currentUser = this.getCurrentUser();
    if (!currentUser || currentUser.role !== 'student') {
      return { success: false, message: 'Only students can earn XP.' };
    }

    const data = this.getData();
    const userIndex = data.users.findIndex(u => u.id === currentUser.id || u.username === currentUser.username);
    if (userIndex === -1) return { success: false, message: 'User not found.' };

    const student = data.users[userIndex];
    student.completedActivities = student.completedActivities || [];
    student.badges = student.badges || [];

    // DUPLICATE CHECK: Prevent duplicate XP rewards for the same completed activity
    if (student.completedActivities.includes(activityId)) {
      return {
        success: false,
        duplicate: true,
        message: `Activity '${activityName || activityId}' was already completed previously. No duplicate XP awarded.`,
        currentXP: student.xp
      };
    }

    // Award XP
    student.completedActivities.push(activityId);
    if (!String(activityId).startsWith("quiz")) { setTimeout(() => this._syncStudentToDB(this.getCurrentUser(), { activityId, points: xpAmount, activityName }), 50); }
    student.xp = (student.xp || 0) + Number(xpAmount);

    // Update streak if today is consecutive
    const today = new Date().toISOString().split("T")[0];
    if (student.lastActiveDate !== today) {
      student.streak = (student.streak || 0) + 1;
      student.lastActiveDate = today;
    }

    // Check for newly unlocked badges
    const newUnlockedBadges = [];
    data.badges.forEach(badge => {
      if (!student.badges.includes(badge.id)) {
        if (student.xp >= (badge.xpRequirement || 999999)) {
          student.badges.push(badge.id);
          newUnlockedBadges.push(badge);
        }
      }
    });

    // Save updated data
    data.users[userIndex] = student;
    this.saveData(data);
    this.setCurrentUser(student);

    // Audit log
    this.addAuditLog(
      'XP Earned',
      `${student.username} (Student)`,
      `Earned +${xpAmount} XP for ${activityName || activityId}. Total XP: ${student.xp}`
    );

    return {
      success: true,
      duplicate: false,
      xpGained: xpAmount,
      totalXP: student.xp,
      newBadges: newUnlockedBadges,
      streak: student.streak,
      message: `Awesome! You earned +${xpAmount} XP!`
    };
  },

  /* -------------------------------------------------------------
     QUIZ RESULTS & HISTORY
  ------------------------------------------------------------- */
  async recordQuizResult(quizId, quizTitle, score, totalQuestions, passed, xpReward) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) return null;

    const data = this.getData();
    const userIndex = data.users.findIndex(u => u.id === currentUser.id);
    if (userIndex === -1) return null;

    const student = data.users[userIndex];
    student.quizHistory = student.quizHistory || [];

    const record = {
      quizId,
      title: quizTitle,
      score: Math.round((score / totalQuestions) * 100),
      rawScore: score,
      totalQuestions,
      date: new Date().toISOString().split("T")[0],
      passed,
      xpEarned: passed ? xpReward : 0
    };

    student.quizHistory.unshift(record);

    // If passed, attempt to award XP using no-duplicate rule
    let xpStatus = { success: false, duplicate: true };
    if (passed && xpReward > 0) {
      xpStatus = this.awardActivityXP(quizId, xpReward, quizTitle);
    } else {
      data.users[userIndex] = student;
      this.saveData(data);
      this.setCurrentUser(student);
    }

    const updatedSt = this.getCurrentUser();
    await this._syncStudentToDB(updatedSt, xpStatus.success ? { activityId: quizId, points: xpReward, activityName: quizTitle } : null, record);
    return { record, xpStatus };
  },

  /* -------------------------------------------------------------
     SYLLABUS (SUBJECTS, CHAPTERS, TOPICS)
  ------------------------------------------------------------- */
  async syncApprovedLessons() {
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/student/approved-lessons');
      const res = await resp.json();
      if (res.success && Array.isArray(res.lessons)) {
        const data = this.getData();
        res.lessons.forEach(l => {
          const topicId = 'db_topic_' + l.material_id;
          let sub = data.subjects.find(x => x.standard === l.standard && x.name.toLowerCase() === l.subject_name.toLowerCase());
          if (!sub) {
            sub = { id: 'db_sub_' + l.standard.replace(/\s+/g,'') + '_' + l.subject_name, name: l.subject_name, standard: l.standard, iconClass: 'fa-solid fa-book-open', color: '#7135E8', chapters: [] };
            data.subjects.push(sub);
          }
          let chap = sub.chapters.find(c => c.title.toLowerCase() === l.chapter_title.toLowerCase());
          if (!chap) {
            chap = { id: 'db_chap_' + l.material_id, title: l.chapter_title, topics: [] };
            sub.chapters.push(chap);
          }
          if (!chap.topics.some(t => t.id === topicId)) {
            chap.topics.push({ id: topicId, title: l.title, duration: Math.max(5, Math.round((l.duration_seconds || 600)/60)) + ' mins', xpAward: l.xp_reward || 50, videoUrl: l.video_url || 'https://www.youtube-nocookie.com/embed/1sIWez9HAbA', notes: l.description || 'Approved educator lesson.' });
          }
        });
        this.saveData(data);
      }
    } catch (e) { console.warn('Using local syllabus'); }
  },

  async _syncStudentToDB(student, xpEvent = null, quizRecord = null) {
    if (!student) return;
    try {
      await fetch('http://127.0.0.1:5000/api/student/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ db_user_id: student.db_user_id || null, username: student.username, profile: student, xp_event: xpEvent, quiz_record: quizRecord })
      });
    } catch (e) { console.warn('Saved student progress locally'); }
  },

  async syncLinkedChild() {
    const parent = this.getCurrentUser();
    if (!parent || parent.role !== 'parent') return null;
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/parent/child-data?parent=' + encodeURIComponent(parent.username));
      const res = await resp.json();
      if (res.success && res.student) {
        const data = this.getData();
        const idx = data.users.findIndex(u => u.username.toLowerCase() === res.student.username.toLowerCase());
        if (idx >= 0) { data.users[idx] = { ...data.users[idx], ...res.student }; } else { data.users.push(res.student); }
        this.saveData(data);
        parent.linkedStudentUsername = res.student.username;
        this.setCurrentUser(parent);
        return res.student;
      }
    } catch (e) { console.warn('Using local child profile'); }
    return null;
  },

  async syncAdminUsers() {
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/admin/users');
      const res = await resp.json();
      if (res.success && Array.isArray(res.users)) {
        const data = this.getData();
        res.users.forEach(dbU => {
          const idx = data.users.findIndex(u => u.username.toLowerCase() === dbU.username.toLowerCase());
          if (idx >= 0) { data.users[idx] = { ...data.users[idx], ...dbU }; } else { data.users.push(dbU); }
        });
        this.saveData(data);
      }
    } catch (e) { console.warn('Using local users'); }
  },

  async syncAdminSyllabus() {
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/admin/syllabus');
      const res = await resp.json();
      if (res.success && Array.isArray(res.rows)) {
        const data = this.getData();
        res.rows.forEach(r => {
          let sub = data.subjects.find(x => x.standard === r.standard && x.name.toLowerCase() === r.subject_name.toLowerCase());
          if (!sub) {
            sub = { id: 'db_sub_' + r.subject_id, name: r.subject_name, standard: r.standard, iconClass: 'fa-solid fa-book', colorType: 'math', chapters: [] };
            data.subjects.push(sub);
          }
          if (r.chapter_id && !sub.chapters.some(c => c.title.toLowerCase() === r.chapter_title.toLowerCase())) {
            sub.chapters.push({ id: 'db_chap_' + r.chapter_id, title: r.chapter_title, order: sub.chapters.length + 1, topics: r.topic_id ? [{ id: 'db_t_' + r.topic_id, title: r.topic_title, duration: '15 mins', xpAward: r.xp_reward || 50 }] : [] });
          }
        });
        this.saveData(data);
      }
    } catch (e) { console.warn('Using local syllabus'); }
  },

  async syncCompetitionsAndLogs() {
    try {
      const [cResp, lResp] = await Promise.all([fetch('http://127.0.0.1:5000/api/competitions'), fetch('http://127.0.0.1:5000/api/audit-logs')]);
      const cRes = await cResp.json(); const lRes = await lResp.json();
      const data = this.getData();
      if (cRes.success && Array.isArray(cRes.competitions)) {
        cRes.competitions.forEach(dbC => { if (!data.competitions.some(x => x.title.toLowerCase() === dbC.title.toLowerCase())) data.competitions.unshift(dbC); });
      }
      if (lRes.success && Array.isArray(lRes.logs) && lRes.logs.length) {
        data.auditLogs = [...lRes.logs, ...(data.auditLogs || [])].slice(0, 100);
      }
      this.saveData(data);
    } catch (e) { console.warn('Using local competitions/logs'); }
  },

  async syncAdminQuizzes() {
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/admin/quizzes');
      const res = await resp.json();
      if (res.success && Array.isArray(res.quizzes)) {
        const data = this.getData();
        res.quizzes.forEach(dbQ => { if (!data.quizzes.some(x => x.title.toLowerCase() === dbQ.title.toLowerCase())) data.quizzes.unshift(dbQ); });
        this.saveData(data);
      }
    } catch (e) { console.warn('Using local quizzes'); }
  },

    // LEFUN_DEDUPE_SUBJECTS
  _normalizeSubjectName(name) {
    const key = String(name || '').trim().toLowerCase();
    const map = {
      'math': 'Mathematics', 'mathematics': 'Mathematics',
      'sci': 'Science', 'science': 'Science',
      'eng': 'English', 'english': 'English',
      'soc': 'Social Studies', 'social': 'Social Studies', 'social studies': 'Social Studies',
      'cs': 'Computer Science', 'computer': 'Computer Science', 'computer science': 'Computer Science'
    };
    return map[key] || String(name || '').trim();
  },

  getSubjects() {
    const raw = (this.getData().subjects || []);
    const seen = new Set();
    const unique = [];
    raw.forEach(s => {
      const cleanName = this._normalizeSubjectName(typeof s === 'string' ? s : s.name);
      const k = cleanName.toLowerCase();
      if (!cleanName || seen.has(k)) return;
      seen.add(k);
      unique.push(typeof s === 'string' ? { id: 'sub_' + k.replace(/\s+/g, '_'), name: cleanName } : { ...s, name: cleanName });
    });
    return unique;
  },

  getSubjectById(subjectId) {
    return this.getSubjects().find(s => s.id === subjectId);
  },

  saveSubject(subject) {
    const data = this.getData();
    const idx = data.subjects.findIndex(s => s.id === subject.id);
    if (idx >= 0) {
      data.subjects[idx] = subject;
    } else {
      subject.id = subject.id || 'sub_' + Date.now();
      data.subjects.push(subject);
    }
    this.saveData(data);
    if (subject.chapters && subject.chapters.length) { const lastCh = subject.chapters[subject.chapters.length - 1]; fetch("http://127.0.0.1:5000/api/admin/syllabus", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ standard: subject.standard, subject_name: subject.name, chapter_title: lastCh.title, order: lastCh.order || 1 }) }).catch(() => {}); }
    return subject;
  },

  deleteSubject(subjectId) {
    const data = this.getData();
    data.subjects = data.subjects.filter(s => s.id !== subjectId);
    this.saveData(data);
    return true;
  },

  getQuizzes() {
    return this.getData().quizzes || [];
  },

  getQuizById(quizId) {
    return this.getQuizzes().find(q => q.id === quizId);
  },

  saveQuiz(quiz) {
    fetch('http://127.0.0.1:5000/api/admin/quizzes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(quiz) }).catch(() => {});
    const data = this.getData();
    const idx = data.quizzes.findIndex(q => q.id === quiz.id);
    if (idx >= 0) {
      data.quizzes[idx] = quiz;
    } else {
      quiz.id = quiz.id || 'quiz_' + Date.now();
      data.quizzes.push(quiz);
    }
    this.saveData(data);
    return quiz;
  },

  deleteQuiz(quizId) {
    const data = this.getData();
    data.quizzes = data.quizzes.filter(q => q.id !== quizId);
    this.saveData(data);
    return true;
  },

  /* -------------------------------------------------------------
     CONTRIBUTIONS & UPLOADS
  ------------------------------------------------------------- */
  getSubmissions() {
    return this.getData().submissions || [];
  },

  async syncSubmissions() {
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/submissions');
      const res = await resp.json();
      if (res.success && Array.isArray(res.submissions)) {
        const data = this.getData();
        const demoOnly = (data.submissions || []).filter(x => !String(x.id).startsWith('db_'));
        data.submissions = [...res.submissions, ...demoOnly];
        this.saveData(data);
        return data.submissions;
      }
    } catch (e) { console.warn('Using local submissions cache'); }
    return this.getSubmissions();
  },

  async addSubmission(submission) {
    const u = this.getCurrentUser();
    if (u && u.db_user_id) submission.db_user_id = u.db_user_id;
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission)
      });
      const res = await resp.json();
      if (res.success) {
        submission.id = res.id;
        submission.db_material_id = res.db_material_id;
      }
    } catch (e) { console.warn('Saved locally only'); }
    const data = this.getData();
    if (!submission.id) submission.id = 'subm_' + Date.now();
    submission.submittedDate = new Date().toISOString().split('T')[0];
    submission.status = 'Pending';
    submission.feedback = 'Submitted for academic administrator review.';
    data.submissions.unshift(submission);
    this.saveData(data);
    this.addAuditLog('New Contribution', submission.contributorName, `Submitted content '${submission.title}' for ${submission.subject}`);
    return submission;
  },

  async updateSubmissionStatus(submissionId, status, feedback) {
    if (String(submissionId).startsWith('db_')) {
      try {
        await fetch(`http://127.0.0.1:5000/api/submissions/${submissionId}/review`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status, feedback })
        });
      } catch (e) { console.warn('Failed to sync approval to MySQL'); }
    }
    const data = this.getData();
    const idx = data.submissions.findIndex(x => x.id === submissionId);
    if (idx >= 0) {
      data.submissions[idx].status = status;
      if (feedback) data.submissions[idx].feedback = feedback;
      this.saveData(data);
      this.addAuditLog(`Submission ${status}`, 'admin', `Submission ${submissionId} marked as ${status}. Feedback: ${feedback || 'None'}`);
      return data.submissions[idx];
    }
    return null;
  },

  /* -------------------------------------------------------------
     INTER-SCHOOL COMPETITIONS
  ------------------------------------------------------------- */
  getCompetitions() {
    return this.getData().competitions || [];
  },

  getCompetitionById(id) {
    return this.getCompetitions().find(c => c.id === id);
  },

  registerForCompetition(compId) {
    const data = this.getData();
    const comp = data.competitions.find(c => c.id === compId);
    if (comp) {
      comp.isRegistered = true;
      comp.registeredStudents = (comp.registeredStudents || 0) + 1;
      this.saveData(data);

      const user = this.getCurrentUser();
      this.addAuditLog(
        'Competition Registration',
        user ? user.fullName : 'Student',
        `Registered for ${comp.title}`
      );
      return true;
    }
    return false;
  },

  saveCompetition(comp) {
    fetch('http://127.0.0.1:5000/api/competitions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(comp) }).catch(() => {});
    const data = this.getData();
    const idx = data.competitions.findIndex(c => c.id === comp.id);
    if (idx >= 0) {
      data.competitions[idx] = comp;
    } else {
      comp.id = comp.id || 'comp_' + Date.now();
      data.competitions.push(comp);
    }
    this.saveData(data);
    return comp;
  },

  deleteCompetition(compId) {
    const data = this.getData();
    data.competitions = data.competitions.filter(c => c.id !== compId);
    this.saveData(data);
    return true;
  },

  /* -------------------------------------------------------------
     AUDIT LOGS
  ------------------------------------------------------------- */
  getAuditLogs() {
    return this.getData().auditLogs || [];
  },

  addAuditLog(action, user, details) {
    fetch('http://127.0.0.1:5000/api/audit-logs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, user, details }) }).catch(() => {});
    const data = this.getData();
    data.auditLogs = data.auditLogs || [];
    const newLog = {
      id: 'log_' + Date.now(),
      action,
      user: user || 'System',
      details: details || '',
      ip: '127.0.0.1 (Localhost)',
      timestamp: new Date().toLocaleString()
    };
    data.auditLogs.unshift(newLog);
    if (data.auditLogs.length > 50) data.auditLogs.pop();
    this.saveData(data);
  }
};

// Initialize on script load
StorageService.init();
