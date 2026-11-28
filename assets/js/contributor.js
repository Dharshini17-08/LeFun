/**
 * LeFun Learning Platform - Contributor Portal Scripts
 * Handles content creator dashboard, recent activities, lesson uploading, and submission history
 */

const ContributorApp = {
  currentContributor: null,

  async initDashboard() {
    this.currentContributor = AuthService.requireAuth(['contributor']);
    if (!this.currentContributor) return;

    if (typeof StorageService !== 'undefined' && typeof StorageService.syncSubmissions === 'function') {
      await StorageService.syncSubmissions();
    }

    this.renderStats();
    this.renderRecentSubmissions();
    this.renderActivities();
  },

  renderStats() {
    const c = this.currentContributor || {};
    const subs = (typeof StorageService !== 'undefined' && typeof StorageService.getSubmissions === 'function')
      ? (StorageService.getSubmissions() || [])
      : [];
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

    const subs = ((typeof StorageService !== 'undefined' && typeof StorageService.getSubmissions === 'function')
      ? (StorageService.getSubmissions() || [])
      : []).slice(0, 5);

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
        <td class="text-muted">${s.submittedDate || ''}</td>
        <td>
          <span class="badge ${badgeStyles[s.status] || 'bg-secondary'} rounded-pill px-3 py-1">
            ${s.status}
          </span>
        </td>
        <td>
          <button type="button" class="btn btn-sm btn-subtle-purple" onclick="viewSubmissionFeedback('${s.id}')">
            Feedback
          </button>
        </td>
      </tr>
    `).join('');
  },

  renderActivities() {
    const container =
      document.getElementById('contributorActivitiesList') ||
      document.getElementById('recentActivitiesList') ||
      document.getElementById('activitiesList');
    if (!container) return;

    const subs = (typeof StorageService !== 'undefined' && typeof StorageService.getSubmissions === 'function')
      ? (StorageService.getSubmissions() || [])
      : [];

    if (subs.length === 0) {
      container.innerHTML = `<div class="text-muted small py-3">No recent curriculum activities yet. Upload a lesson or quiz to get started.</div>`;
      return;
    }

    container.innerHTML = subs.slice(0, 6).map(s => {
      const statusText = s.status === 'Approved'
        ? `Approved "${s.title}" (${s.subject} • ${s.standard})`
        : s.status === 'Rejected'
          ? `Revision requested for "${s.title}" (${s.subject} • ${s.standard})`
          : `Submitted "${s.title}" (${s.subject} • ${s.standard}) for review`;

      const iconClass = s.status === 'Approved'
        ? 'fa-circle-check text-success'
        : s.status === 'Rejected'
          ? 'fa-circle-exclamation text-danger'
          : 'fa-clock text-warning';

      return `
        <div class="d-flex align-items-start justify-content-between gap-2 py-2 border-bottom">
          <div class="d-flex align-items-start gap-2">
            <i class="fa-solid ${iconClass} mt-1"></i>
            <div>
              <div class="small fw-semibold text-dark">${statusText}</div>
              ${s.feedback ? `<div class="small text-muted">${s.feedback}</div>` : ''}
            </div>
          </div>
          <span class="small text-muted text-nowrap">${s.submittedDate || ''}</span>
        </div>
      `;
    }).join('');
  }
};

function viewSubmissionFeedback(id) {
  const subs = (typeof StorageService !== 'undefined' && typeof StorageService.getSubmissions === 'function')
    ? (StorageService.getSubmissions() || [])
    : [];
  const sub = subs.find(item => String(item.id) === String(id));
  const msg = sub ? (sub.feedback || 'Content under review.') : 'Submission details not found.';

  const feedbackTextEl = document.getElementById('modalFeedbackText');
  const feedbackMetaEl = document.getElementById('modalFeedbackMeta');
  const modalEl = document.getElementById('feedbackModal');

  if (feedbackTextEl && feedbackMetaEl && modalEl && typeof bootstrap !== 'undefined') {
    feedbackTextEl.textContent = msg;
    feedbackMetaEl.textContent = sub ? `Content: ${sub.title} • Status: ${sub.status}` : 'LeFun Academic Review Board';
    new bootstrap.Modal(modalEl).show();
  } else if (typeof showToast === 'function') {
    showToast('Admin Feedback', msg, 'info');
  } else {
    alert(msg);
  }
}