/**
 * LeFun Learning Platform - Parent Portal Scripts
 * Powers Parent Dashboard, Child Analytics, Performance Charts, and Notifications
 */

const ParentApp = {
  currentParent: null,
  linkedStudent: null,

  async initDashboard() {
    this.currentParent = AuthService.requireAuth(['parent']);
    if (!this.currentParent) return;

    await StorageService.syncLinkedChild(); this.loadLinkedStudent();
    this.renderChildOverview();
    this.renderSubjectMasteryChart();
    this.renderStudyTimeChart();
    this.renderRecentActivities();
  },

  loadLinkedStudent() {
    const studentUsername = this.currentParent.linkedStudentUsername || 'alex';
    this.linkedStudent = StorageService.getUserByUsername(studentUsername) || StorageService.getUsers().find(u => u.role === 'student');
  },

  renderChildOverview() {
    const s = this.linkedStudent;
    if (!s) return;

    const nameEl = document.getElementById('childName');
    const schoolEl = document.getElementById('childSchool');
    const streakEl = document.getElementById('childStreak');
    const xpEl = document.getElementById('childXP');
    const avgScoreEl = document.getElementById('childAvgScore');
    const badgesCountEl = document.getElementById('childBadgesCount');

    if (nameEl) nameEl.textContent = s.fullName;
    if (schoolEl) schoolEl.textContent = `${s.school} • ${s.standard}`;
    if (streakEl) streakEl.textContent = `${s.streak || 5} Days`;
    if (xpEl) xpEl.textContent = `${(s.xp || 1250).toLocaleString()} XP`;
    if (badgesCountEl) badgesCountEl.textContent = (s.badges ? s.badges.length : 8);

    // Calculate average quiz score
    if (avgScoreEl) {
      const history = s.quizHistory || [];
      if (history.length > 0) {
        const avg = Math.round(history.reduce((acc, h) => acc + h.score, 0) / history.length);
        avgScoreEl.textContent = `${avg}%`;
      } else {
        avgScoreEl.textContent = '92%';
      }
    }
  },

  renderSubjectMasteryChart() {
    const ctx = document.getElementById('subjectMasteryChart');
    if (!ctx || typeof Chart === 'undefined') return;

    new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Mathematics', 'Science', 'English', 'Social Studies', 'Quiz Speed', 'Consistency'],
        datasets: [{
          label: 'Child Mastery Level (%)',
          data: [85, 92, 78, 82, 88, 95],
          backgroundColor: 'rgba(113, 53, 232, 0.2)',
          borderColor: '#7135E8',
          pointBackgroundColor: '#321477',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#7135E8',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          r: {
            angleLines: { color: '#E8E1F8' },
            grid: { color: '#E8E1F8' },
            suggestedMin: 50,
            suggestedMax: 100,
            ticks: { display: false }
          }
        }
      }
    });
  },

  renderStudyTimeChart() {
    const ctx = document.getElementById('studyTimeChart');
    if (!ctx || typeof Chart === 'undefined') return;

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Daily Study Hours',
          data: [1.2, 1.8, 0.9, 2.1, 1.5, 2.8, 2.0],
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: '#F1EDFA' },
            title: { display: true, text: 'Hours', color: '#10B981', font: { weight: 'bold' } }
          }
        }
      }
    });
  },

  renderRecentActivities() {
    const list = document.getElementById('recentActivityList');
    if (!list) return;

    list.innerHTML = `
      <div class="p-3 bg-light rounded-3 d-flex align-items-center justify-content-between mb-2">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-success-subtle text-success p-2 rounded-circle"><i class="fa-solid fa-check"></i></span>
          <div>
            <div class="fw-bold small text-dark">Completed Quiz: Light & Reflection</div>
            <div class="text-muted small" style="font-size:0.72rem;">Score: 100% • +100 XP Earned</div>
          </div>
        </div>
        <span class="text-muted small">Yesterday</span>
      </div>

      <div class="p-3 bg-light rounded-3 d-flex align-items-center justify-content-between mb-2">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-primary-subtle text-primary p-2 rounded-circle"><i class="fa-solid fa-play"></i></span>
          <div>
            <div class="fw-bold small text-dark">Watched Lesson: Solving Linear Equations</div>
            <div class="text-muted small" style="font-size:0.72rem;">Duration: 15 mins • Mathematics</div>
          </div>
        </div>
        <span class="text-muted small">2 days ago</span>
      </div>

      <div class="p-3 bg-light rounded-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-warning-subtle text-warning p-2 rounded-circle"><i class="fa-solid fa-award"></i></span>
          <div>
            <div class="fw-bold small text-dark">Unlocked Badge: Streak Master</div>
            <div class="text-muted small" style="font-size:0.72rem;">5-Day Study Streak Maintained</div>
          </div>
        </div>
        <span class="text-muted small">3 days ago</span>
      </div>
    `;
  }
};
