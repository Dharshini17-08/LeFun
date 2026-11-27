/**
 * LeFun Learning Platform - Contributor Portal Scripts
 * Handles content creator dashboard, lesson uploading with preview, and submission history
 */

const ContributorApp = {
  currentContributor: null,

  async initDashboard() {
    this.currentContributor = AuthService.requireAuth(['contributor']);
    if (!this.currentContributor) return;

    await StorageService.syncSubmissions(); this.renderStats();
    this.renderRecentSubmissions();
  },

  renderStats() {
    const c = this.currentContributor;
    const subs = StorageService.getSubmissions();
    const approved = subs.filter(s => s.status === 'Approved').length;
    const pending = subs.filter(s => s.status === 'Pending').length;

    const totalEl = document.getElementById('statTotalUploads');
    const appEl = document.getElementById('statApprovedUploads');
    const pendEl = document.getElementById('statPendingUploads');
    const viewsEl = document.getElementById('statViews');

    if (totalEl) totalEl.textContent = subs.length;
    if (appEl) appEl.textContent = approved;
    if (pendEl) pendEl.textContent = pending;
    if (viewsEl) viewsEl.textContent = (c.totalViews || 4850).toLocaleString();
  },

  renderRecentSubmissions() {
    const tbody = document.getElementById('recentSubmissionsBody');
    if (!tbody) return;

    const subs = StorageService.getSubmissions().slice(0, 5);
    if (subs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No content submissions yet. Click 'Upload Lesson' to submit!</td></tr>`;
      return;
    }

    const badgeStyles = {
      'Approved': 'bg-success-subtle text-success',
      'Pending': 'bg-warning-subtle text-warning',
      'Rejected': 'bg-danger-subtle text-danger'
    };

    tbody.innerHTML = subs.map(s => `
      <tr>
        <td><strong class="text-dark">${s.title}</strong></td>
        <td><span class="badge-custom badge-purple">${s.subject} • ${s.standard}</span></td>
        <td class="text-muted small">${s.type || 'Video Lesson'}</td>
        <td class="text-muted">${s.submittedDate}</td>
        <td>
          <span class="badge ${badgeStyles[s.status] || 'bg-secondary'} rounded-pill px-3 py-1">
            ${s.status}
          </span>
        </td>
        <td>
          <button class="btn btn-sm btn-subtle-purple" onclick="viewSubmissionFeedback('${s.id}')">
            Feedback
          </button>
        </td>
      </tr>
    `).join('');
  }
};
