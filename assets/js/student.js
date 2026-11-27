/**
 * LeFun Learning Platform - Student Portal Script
 * Powers Student Dashboard, Charts, Syllabus Explorer, Video Lessons, and Quizzes
 */

const StudentApp = {
  currentStudent: null,

  async initDashboard() {
    this.currentStudent = AuthService.requireAuth(['student']);
    if (!this.currentStudent) return;

    await StorageService.syncApprovedLessons(); this.renderStats();
    this.renderWeeklyChart();
    this.renderDailyGoal();
    this.renderSubjects();
    this.renderAchievements();
    this.renderLeaderboardWidget();
  },

  renderStats() {
    const s = this.currentStudent;
    const streakEl = document.getElementById('statStreak');
    const xpEl = document.getElementById('statXP');
    const badgesEl = document.getElementById('statBadges');
    const rankEl = document.getElementById('statRank');
    const greetingNameEl = document.getElementById('greetingName');

    if (greetingNameEl) greetingNameEl.textContent = s.fullName.split(' ')[0] || s.username;
    if (streakEl) streakEl.textContent = `${s.streak || 5} Days`;
    if (xpEl) xpEl.textContent = `${(s.xp || 1250).toLocaleString()} XP`;
    if (badgesEl) badgesEl.textContent = (s.badges ? s.badges.length : 8);
    if (rankEl) rankEl.textContent = '#12';
  },

  renderWeeklyChart() {
    const ctx = document.getElementById('weeklyProgressChart');
    if (!ctx) return;

    // Check if Chart is available
    if (typeof Chart === 'undefined') {
      console.warn("Chart.js not loaded.");
      return;
    }

    // Weekly Study Hours Chart
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Study Time (Minutes)',
            data: [45, 60, 30, 75, 50, 90, 65],
            backgroundColor: '#7135E8',
            borderRadius: 8,
            borderSkipped: false,
            barThickness: 24
          },
          {
            label: 'XP Earned',
            data: [100, 150, 50, 200, 120, 250, 180],
            type: 'line',
            borderColor: '#FFB800',
            backgroundColor: 'rgba(255, 184, 0, 0.15)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              font: { family: "'Plus Jakarta Sans', sans-serif", weight: '600' },
              color: '#321477'
            }
          },
          tooltip: {
            backgroundColor: '#321477',
            titleFont: { family: "'Plus Jakarta Sans', sans-serif", weight: 'bold' },
            bodyFont: { family: "'Inter', sans-serif" },
            padding: 10,
            cornerRadius: 8
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#64748B', font: { weight: '600' } }
          },
          y: {
            grid: { color: '#F1EDFA' },
            ticks: { color: '#64748B' },
            title: { display: true, text: 'Minutes', color: '#7135E8', font: { weight: '700' } }
          },
          y1: {
            position: 'right',
            grid: { display: false },
            ticks: { color: '#CA8A04' },
            title: { display: true, text: 'XP Points', color: '#CA8A04', font: { weight: '700' } }
          }
        }
      }
    });
  },

  renderDailyGoal() {
    const textEl = document.getElementById('dailyGoalPercent');
    const circle = document.querySelector('.circular-progress-bar');
    if (textEl && circle) {
      const percentage = 75;
      textEl.textContent = `${percentage}%`;
      // Circumference is 2 * PI * 40 = 251.2
      const offset = 251.2 - (251.2 * percentage) / 100;
      circle.style.strokeDashoffset = offset;
    }
  },

  renderSubjects() {
    const container = document.getElementById('subjectsContainer');
    if (!container) return;

    const subjects = StorageService.getSubjects();
    container.innerHTML = subjects.map(sub => `
      <div class="subject-card">
        <div>
          <div class="subject-card-top">
            <div class="subject-icon-box subject-icon-${sub.colorType || 'math'}">
              <i class="${sub.iconClass || 'fa-solid fa-book'}"></i>
            </div>
            <div>
              <h4 class="subject-card-title">${sub.name}</h4>
              <div class="subject-card-chapters">${sub.completedChapters}/${sub.totalChapters} Chapters Completed</div>
            </div>
          </div>
          <div class="mb-2">
            <div class="d-flex justify-content-between small text-muted mb-1">
              <span>Syllabus Progress</span>
              <span class="fw-bold text-dark">${sub.progress}%</span>
            </div>
            <div class="progress-lefun">
              <div class="progress-bar" style="width: ${sub.progress}%"></div>
            </div>
          </div>
        </div>
        <div class="subject-card-footer">
          <a href="my-learning.html?subject=${sub.id}" class="btn btn-sm btn-subtle-purple w-100">
            <span>Explore Syllabus</span> <i class="fa-solid fa-arrow-right ms-1"></i>
          </a>
        </div>
      </div>
    `).join('');
  },

  renderAchievements() {
    const container = document.getElementById('achievementsRow');
    if (!container) return;

    const allBadges = StorageService.getData().badges;
    const earnedIds = this.currentStudent.badges || [];

    const displayBadges = allBadges.slice(0, 4);
    container.innerHTML = displayBadges.map(b => {
      const isEarned = earnedIds.includes(b.id);
      return `
        <div class="achievement-badge-pill ${isEarned ? '' : 'opacity-50'}" title="${b.desc}">
          <img src="${b.icon}" alt="${b.name}">
          <div class="achievement-badge-name">${b.name}</div>
          <div class="small ${isEarned ? 'text-success fw-bold' : 'text-muted'}" style="font-size: 0.68rem;">
            ${isEarned ? '✓ Unlocked' : 'Locked'}
          </div>
        </div>
      `;
    }).join('');
  },

  renderLeaderboardWidget() {
    const container = document.getElementById('leaderboardWidgetList');
    if (!container) return;

    const leaderboard = StorageService.getData().leaderboard.slice(0, 5);
    const medalIcons = [
      '../assets/images/medal-gold.svg',
      '../assets/images/medal-silver.svg',
      '../assets/images/medal-bronze.svg'
    ];

    container.innerHTML = leaderboard.map((item, idx) => {
      const isCurrent = item.name === this.currentStudent.fullName || item.isCurrentStudent;
      const rankDisplay = idx < 3 
        ? `<img src="${medalIcons[idx]}" alt="Rank ${idx + 1}">` 
        : `#${item.rank}`;

      return `
        <div class="leaderboard-item ${isCurrent ? 'highlight-user' : ''}">
          <div class="leaderboard-rank">${rankDisplay}</div>
          <img src="${item.avatar}" alt="${item.name}" class="leaderboard-avatar">
          <div class="leaderboard-user-details">
            <div class="leaderboard-name">${item.name} ${isCurrent ? '<span class="badge bg-purple text-primary" style="font-size:0.65rem; background:#EDE4FF;">You</span>' : ''}</div>
            <div class="leaderboard-school">${item.school}</div>
          </div>
          <div class="leaderboard-xp">${item.xp.toLocaleString()} XP</div>
        </div>
      `;
    }).join('');
  }
};
