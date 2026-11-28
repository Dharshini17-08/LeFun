<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Syllabus Management – LeFun Admin Portal</title>
  
  <!-- Bootstrap 5 CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <!-- Font Awesome 6 Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <!-- Core Design System -->
  <link rel="stylesheet" href="../assets/css/main.css">
  <link rel="stylesheet" href="../assets/css/dashboard.css">
</head>
<body>

  <div id="toast-container"></div>

  <div class="app-layout">
    <!-- ADMIN SIDEBAR -->
    <aside class="app-sidebar">
      <div class="sidebar-header">
        <a href="dashboard.html" class="sidebar-brand">
          <img src="../assets/images/logo-white.svg" alt="LeFun Logo">
        </a>
        <button class="sidebar-close-btn"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <div class="sidebar-menu-wrapper">
        <div class="sidebar-section-title">Administration</div>
        <ul class="sidebar-nav">
          <li class="sidebar-nav-item"><a href="dashboard.html" class="nav-link"><i class="fa-solid fa-gauge-high"></i><span>Dashboard</span></a></li>
          <li class="sidebar-nav-item"><a href="users.html" class="nav-link"><i class="fa-solid fa-users"></i><span>User Management</span></a></li>
          <li class="sidebar-nav-item"><a href="content-approvals.html" class="nav-link"><i class="fa-solid fa-clipboard-check"></i><span>Content Approvals</span></a></li>
          <li class="sidebar-nav-item"><a href="syllabus.html" class="nav-link active"><i class="fa-solid fa-sitemap"></i><span>Syllabus & Topics</span></a></li>
          <li class="sidebar-nav-item"><a href="quiz-management.html" class="nav-link"><i class="fa-solid fa-circle-question"></i><span>Quiz Manager</span></a></li>
          <li class="sidebar-nav-item"><a href="competition-management.html" class="nav-link"><i class="fa-solid fa-trophy"></i><span>Competitions</span></a></li>
        </ul>

        <div class="sidebar-section-title">Governance</div>
        <ul class="sidebar-nav">
          <li class="sidebar-nav-item"><a href="reports.html" class="nav-link"><i class="fa-solid fa-chart-line"></i><span>Analytics & Reports</span></a></li>
          <li class="sidebar-nav-item"><a href="audit-logs.html" class="nav-link"><i class="fa-solid fa-shield-halved"></i><span>Audit Logs</span></a></li>
          <li class="sidebar-nav-item"><a href="settings.html" class="nav-link"><i class="fa-solid fa-sliders"></i><span>System Settings</span></a></li>
          <li class="sidebar-nav-item"><a href="../index.html" class="nav-link"><i class="fa-solid fa-globe"></i><span>Public Site</span></a></li>
        </ul>
      </div>

      <div class="sidebar-footer">
        <div class="user-mini-card">
          <img src="../assets/images/avatar-admin.svg" alt="Avatar" class="user-mini-avatar">
          <div class="user-mini-info">
            <div class="user-mini-name">System Admin</div>
            <div class="user-mini-role">Super Administrator</div>
          </div>
          <button class="user-mini-logout" onclick="App.logoutUser()"><i class="fa-solid fa-right-from-bracket"></i></button>
        </div>
      </div>
    </aside>

    <!-- MAIN APP CONTENT -->
    <div class="app-main">
      <header class="app-topbar">
        <div class="topbar-left">
          <button class="sidebar-toggle-btn"><i class="fa-solid fa-bars"></i></button>
          <div class="topbar-search-box">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" class="topbar-search-input" placeholder="Search chapters & topics...">
          </div>
        </div>
        <div class="topbar-right">
          <button type="button" class="btn btn-purple btn-sm" onclick="openAddChapterModal()">
            <i class="fa-solid fa-plus me-1"></i> Add Chapter
          </button>
          <div class="user-profile-chip">
            <img src="../assets/images/avatar-admin.svg" alt="Admin">
            <div class="user-profile-chip-info">
              <span class="user-profile-chip-name">System Admin</span>
              <span class="user-profile-chip-sub">ADMINISTRATOR</span>
            </div>
          </div>
        </div>
      </header>

      <main class="app-content">
        <!-- Breadcrumb -->
        <ul class="breadcrumb-custom">
          <li><a href="dashboard.html">Admin Portal</a></li>
          <li class="separator"><i class="fa-solid fa-chevron-right"></i></li>
          <li>Syllabus & Curriculum Management</li>
        </ul>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
          <div>
            <h2 class="fw-bold text-dark mb-1">Curriculum Architecture</h2>
            <p class="text-muted small mb-0">Manage hierarchical structure: <strong>Standard → Subject → Chapter → Topic</strong>.</p>
          </div>
          <div>
            <select class="form-select form-select-sm" style="width: 140px;" id="adminStdFilter" onchange="renderAdminSyllabus()">
              <option>Class 5</option>
              <option>Class 6</option>
              <option>Class 7</option>
              <option selected>Class 8</option>
              <option>Class 9</option>
            </select>
          </div>
        </div>

        <!-- Subjects & Chapters List -->
        <div id="adminSyllabusContainer">
          <!-- Dynamically populated -->
        </div>
      </main>
    </div>
  </div>

  <!-- Add Chapter Modal -->
  <div class="modal fade" id="chapterModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content modal-content-custom">
        <div class="modal-header modal-header-custom">
          <h5 class="modal-title fw-bold text-dark">Add New Chapter</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <form onsubmit="saveChapterForm(event)">
          <div class="modal-body p-4">
            <div class="mb-3">
              <label class="form-label">Target Subject *</label>
              <select class="form-select" id="chapModalSubject" required>
                <option value="sub_math">Mathematics</option>
                <option value="sub_sci">Science</option>
                <option value="sub_eng">English</option>
                <option value="sub_soc">Social Studies</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Chapter Title *</label>
              <input type="text" class="form-control" id="chapModalTitle" placeholder="e.g. Chemical Reactions and Equations" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Order / Chapter Number</label>
              <input type="number" class="form-control" id="chapModalOrder" value="3" required min="1">
            </div>
            <div class="mb-3">
              <label class="form-label">Chapter Description</label>
              <textarea class="form-control" id="chapModalDesc" rows="2" placeholder="Brief outline of syllabus concepts..."></textarea>
            </div>
          </div>
          <div class="modal-footer modal-footer-custom">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="submit" class="btn btn-purple">Add Chapter</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/storage.js"></script>
  <script src="../assets/js/syllabus-patch.js"></script>
  <script src="../assets/js/auth.js"></script>
  <script src="../assets/js/app.js"></script>

  <script>
    document.addEventListener('DOMContentLoaded', async () => {
      AuthService.requireAuth(['admin']);
      await StorageService.syncAdminSyllabus();
      renderAdminSyllabus();
    });

    function renderAdminSyllabus() {
      const container = document.getElementById('adminSyllabusContainer');
      const stdF = (document.getElementById('adminStdFilter') || {}).value;
      const subjects = StorageService.getSubjects().filter(s => !stdF || s.standard === stdF);
      if (!subjects.length) {
        container.innerHTML = '<div class="card-custom text-center py-5 text-muted">No subjects for this standard yet.</div>';
        return;
      }

      container.innerHTML = subjects.map(sub => `
        <div class="card-custom mb-4">
          <div class="d-flex align-items-center justify-content-between pb-3 border-bottom mb-3">
            <div class="d-flex align-items-center gap-2">
              <div class="subject-icon-box subject-icon-${sub.colorType || 'math'}" style="width:38px; height:38px;">
                <i class="${sub.iconClass || 'fa-solid fa-book'}"></i>
              </div>
              <h4 class="fw-bold mb-0">${sub.name} <span class="badge bg-purple text-primary ms-1" style="font-size:0.75rem; background:#EDE4FF;">${sub.standard}</span></h4>
            </div>
            <span class="small text-muted">${(sub.chapters || []).length} Chapters</span>
          </div>

          <div class="d-flex flex-column gap-3">
            ${(sub.chapters || []).map(c => `
              <div class="p-3 border rounded-3 bg-light">
                <div class="d-flex align-items-center justify-content-between mb-2">
                  <div class="fw-bold text-dark">
                    <span class="badge bg-secondary me-2">Ch ${c.order}</span> ${c.title}
                  </div>
                  <div>
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteChapter('${sub.id}', '${c.id}')">
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                </div>
                <div class="small text-muted mb-2">${c.description || ''}</div>
                <div class="ps-3 border-start border-primary border-2">
                  <div class="small fw-bold text-primary mb-1">Topics:</div>
                  ${(c.topics || []).map(t => `
                    <div class="small text-secondary py-1 d-flex justify-content-between">
                      <span>• ${t.title} (${t.duration})</span>
                      <span class="text-warning fw-bold">+${t.xpAward} XP</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    function openAddChapterModal() {
      new bootstrap.Modal(document.getElementById('chapterModal')).show();
    }

    async function saveChapterForm(e) {
      e.preventDefault();
      const subId = document.getElementById('chapModalSubject').value;
      const title = document.getElementById('chapModalTitle').value.trim();
      const order = Number(document.getElementById('chapModalOrder').value);
      const desc = document.getElementById('chapModalDesc').value.trim();

      const sub = StorageService.getSubjectById(subId);
      if (!sub) return;

      sub.chapters = sub.chapters || [];
      const newChap = {
        id: 'chap_' + Date.now(),
        title,
        order,
        description: desc,
        topics: [
          {
            id: 'topic_' + Date.now(),
            title: title + ' - Fundamentals & Core Concepts',
            duration: '14 mins',
            videoUrl: 'https://www.youtube-nocookie.com/embed/l3XzepN03KQ',
            html5VideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            notes: 'Comprehensive syllabus theory and practice questions.',
            xpAward: 50
          }
        ]
      };

      sub.chapters.push(newChap);
      StorageService.saveSubject(sub);
      showToast('Chapter Added', `Added chapter '${title}' to ${sub.name}!`, 'success');
      const modalInstance = bootstrap.Modal.getInstance(document.getElementById('chapterModal'));
      if (modalInstance) modalInstance.hide();
      await StorageService.syncAdminSyllabus();
      renderAdminSyllabus();
    }

    async function deleteChapter(subId, chapId) {
      if (confirm("Are you sure you want to delete this chapter?")) {
        const sub = StorageService.getSubjectById(subId);
        if (sub) {
          sub.chapters = (sub.chapters || []).filter(c => c.id !== chapId);
          StorageService.saveSubject(sub);
          showToast('Chapter Deleted', 'Chapter removed from syllabus.', 'info');
          await StorageService.syncAdminSyllabus();
          renderAdminSyllabus();
        }
      }
    }
  </script>
</body>
</html>