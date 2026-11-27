/**
 * LeFun Learning Platform - Admin Portal Scripts
 * Full LocalStorage CRUD Operations, Analytics Charts, Approvals, and Audit Logs
 */

const AdminApp = {
  currentAdmin: null,

  async initDashboard() {
    this.currentAdmin = AuthService.requireAuth(['admin']);
    if (!this.currentAdmin) return;

    await StorageService.syncAdminUsers(); await StorageService.syncAdminUsers(); await StorageService.syncSubmissions(); this.renderStats();
    this.renderAnalyticsChart();
    this.renderPendingApprovals();
    this.renderRecentAuditLogs();
  },

  renderStats() {
    const data = StorageService.getData();
    const students = data.users.filter(u => u.role === 'student').length;
    const pendingSubs = data.submissions.filter(s => s.status === 'Pending').length;
    const comps = data.competitions.length;

    const uEl = document.getElementById('statTotalUsers');
    const sEl = document.getElementById('statActiveStudents');
    const pEl = document.getElementById('statPendingApprovals');
    const cEl = document.getElementById('statActiveCompetitions');

    if (uEl) uEl.textContent = data.users.length;
    if (sEl) sEl.textContent = students;
    if (pEl) pEl.textContent = pendingSubs;
    if (cEl) cEl.textContent = comps;
  },

  renderAnalyticsChart() {
    const ctx = document.getElementById('adminPlatformGrowthChart');
    if (!ctx || typeof Chart === 'undefined') return;

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        datasets: [
          {
            label: 'Active Students',
            data: [420, 680, 890, 1150, 1420, 1680],
            borderColor: '#7135E8',
            backgroundColor: 'rgba(113, 53, 232, 0.1)',
            fill: true,
            tension: 0.35,
            borderWidth: 3
          },
          {
            label: 'Quizzes Completed',
            data: [950, 1400, 2100, 2800, 3600, 4250],
            borderColor: '#10B981',
            backgroundColor: 'transparent',
            tension: 0.35,
            borderWidth: 2,
            borderDash: [5, 5]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' }
        },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: '#F1EDFA' } }
        }
      }
    });
  },

  renderPendingApprovals() {
    const tbody = document.getElementById('dashboardPendingApprovalsBody');
    if (!tbody) return;

    const subs = StorageService.getSubmissions().filter(s => s.status === 'Pending');
    if (subs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center py-3 text-muted">All submissions have been reviewed!</td></tr>`;
      return;
    }

    tbody.innerHTML = subs.map(s => `
      <tr>
        <td><strong>${s.title}</strong></td>
        <td>${s.contributorName}</td>
        <td><span class="badge-custom badge-purple">${s.subject} • ${s.standard}</span></td>
        <td>${s.submittedDate}</td>
        <td>
          <a href="content-approvals.html" class="btn btn-sm btn-purple">Review</a>
        </td>
      </tr>
    `).join('');
  },

  renderRecentAuditLogs() {
    const tbody = document.getElementById('dashboardAuditLogsBody');
    if (!tbody) return;

    const logs = StorageService.getAuditLogs().slice(0, 5);
    tbody.innerHTML = logs.map(l => `
      <tr>
        <td><strong>${l.action}</strong></td>
        <td>${l.user}</td>
        <td class="text-muted small">${l.details || '-'}</td>
        <td class="text-muted small">${l.timestamp}</td>
      </tr>
    `).join('');
  }
};
