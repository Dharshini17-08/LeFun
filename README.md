# LeFun – Learning Platform for School Students
**Tagline:** *Learn • Play • Earn • Improve*

**Project:** Web Application Development (WAD) Project Demonstration  
**Institution:** PSG College of Technology, Coimbatore – 641 004  
**Department:** Department of Computer Applications  
**Academic Year:** 2026–2027 | Course: 26MX17 Web Application Development  
**Team:** 2) & NEXUS ARCHITECTURE (Roll Nos: 26MX313, 26MX314, 26MX334)  
**Faculty Guide:** Mr. C. Sundar  

---

## 1. Project Overview & Architecture

**LeFun** is a comprehensive, responsive, interactive, and gamified educational web application designed for school students (Classes 5–9). Built strictly as a **frontend-only web application** using HTML5, CSS3, vanilla JavaScript (ES6+), Bootstrap 5, Chart.js, Font Awesome, and browser `LocalStorage` for state and data persistence.

The application reproduces the approved UI prototypes with high fidelity:
- **Deep Purple:** `#321477` (Sidebar, deep contrast headings, dark pills)
- **Primary Purple:** `#7135E8` (Brand gradients, primary buttons, active tabs, progress fills)
- **Light Purple:** `#EDE4FF` (Subtle badges, card hovers, active role states)
- **White:** `#FFFFFF` (Content cards, surfaces)
- **Background Tint:** `#F8F5FF` (Body canvas background)

---

## 2. Pre-Configured Demo Accounts

For immediate evaluation, the application includes 1-click demo login buttons on `login.html`:

| Role | Username | Password | Full Name & Persona | Direct Target Page |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | `alex` | `password123` | Alex Morgan (Class 8, Green Valley High) | `student/dashboard.html` |
| **Parent** | `robert` | `password123` | Robert Morgan (Alex's Guardian) | `parent/dashboard.html` |
| **Contributor** | `neha` | `password123` | Dr. Neha Sharma (Senior Physics Educator) | `contributor/dashboard.html` |
| **Administrator** | `admin` | `admin123` | System Administrator (Academic Board) | `admin/dashboard.html` |

*Tip: You can also switch between portals on-the-fly using the profile dropdown in the top navigation bar.*

---

## 3. Implemented Modules & File Structure

```text
LeFun/
│
├── index.html                       # Public Landing Page & Features Showcase
├── login.html                       # 4-Role Login Screen (matching prototype)
├── register.html                    # Role-Based Registration (Student, Parent, Contributor)
├── forgot-password.html             # Email verification request
├── otp-verification.html            # 4-Digit Segmented OTP Verification (Code: 4829)
├── reset-password.html              # Password update confirmation
│
├── student/                         # MODULE 01 – STUDENT PORTAL
│   ├── dashboard.html               # Approved Student Dashboard Prototype (Streak, XP, Badges, Rank, Chart, Subjects)
│   ├── my-learning.html             # Syllabus Navigator: Standard → Subject → Chapter → Topic
│   ├── video-lesson.html            # Video Player, Study Notes, Transcript, Mark Complete (+XP)
│   ├── quizzes.html                 # Quiz Catalog & Past History by Subject
│   ├── quiz-play.html               # Timed MCQ Quiz Arena with Live Countdown & Question Palette
│   ├── quiz-results.html            # Score Summary, Review Answers with Explanations, Duplicate-XP Safeguard
│   ├── achievements.html            # XP Level Progression (Scholar Level 3), 7-Day Streak, Badges
│   ├── leaderboard.html             # Top 3 Podium, Student & School Rankings
│   └── settings.html                # Profile info, School, Parent Phone, Avatar & Security
│
├── parent/                          # MODULE 02 – PARENT PORTAL
│   ├── dashboard.html               # Child Overview, Radar Competency Chart, Study Hours Line Chart
│   ├── child-progress.html          # Subject-wise curriculum completion percentages
│   ├── quiz-performance.html        # Diagnostic reports, strengths, and practice areas
│   ├── achievements.html            # Child's earned badges and certificate generation
│   ├── competition-results.html     # Olympiad test rankings & school contributions
│   ├── notifications.html           # Weekly digest & streak alerts
│   └── settings.html                # Guardian profile & linked student account
│
├── contributor/                     # MODULE 03 – CONTRIBUTOR PORTAL
│   ├── dashboard.html               # Educator stats, student views, approval metrics
│   ├── upload.html                  # Multi-field content upload with file preview
│   ├── my-submissions.html          # Status tracking (Approved, Pending, Revision) & Admin Feedback
│   └── profile.html                 # Academic qualifications and educator bio
│
├── admin/                           # MODULE 04 – ADMIN PORTAL
│   ├── dashboard.html               # Platform metrics, user growth charts, quick queues
│   ├── users.html                   # Full CRUD for Students, Parents, Contributors & Admins
│   ├── content-approvals.html       # Video/document evaluation, Approve & Reject with feedback
│   ├── syllabus.html                # Subject, Chapter & Topic CRUD management
│   ├── quiz-management.html         # Quiz bank & MCQ question editor
│   ├── competition-management.html  # Inter-School Olympiad tournament publisher
│   ├── reports.html                 # Platform analytics, subject popularity doughnut chart
│   ├── audit-logs.html              # Filterable security & mutation event log
│   └── settings.html                # Gamification XP multipliers & data backup/reset
│
├── competitions/                    # MODULE 05 – INTER-SCHOOL COMPETITION
│   ├── index.html                   # Olympiad Hub: Active, Upcoming & Past Challenges
│   ├── details.html                 # Rules, prize pool, syllabus & 1-click registration
│   ├── arena.html                   # Live proctored contest with 10-minute timer & 5 MCQs
│   └── leaderboard.html             # Official national rankings, medals & prize winners
│
├── assets/
│   ├── css/
│   │   ├── main.css                 # Color tokens, buttons, cards, badges, toast notifications
│   │   ├── auth.css                 # Auth layouts, 4-role grid, OTP boxes
│   │   ├── dashboard.css            # Sidebar, topbar, welcome hero, 4-stat cards, grids
│   │   └── quiz.css                 # Timed quiz player, question palette, result styles
│   ├── js/
│   │   ├── data.js                  # Initial seed dataset (users, subjects, quizzes, comps)
│   │   ├── storage.js               # LocalStorage manager with duplicate-XP prevention
│   │   ├── auth.js                  # Role authentication, session management, OTP logic
│   │   ├── app.js                   # Universal toast notifications, sidebar toggle, search
│   │   ├── student.js               # Student dashboard Chart.js setup & syllabus logic
│   │   ├── parent.js                # Parent radar & line charts
│   │   ├── contributor.js           # Submissions management
│   │   ├── admin.js                 # Admin analytics charts & approval queues
│   │   └── competition.js           # Olympiad enrollment & arena scoring
│   └── images/                      # SVG logos, avatars, subject icons, medals & badges
│
└── README.md
```

---

## 4. Key Interactive Capabilities

1. **Gamification & Anti-Duplication Protection:**
   - Real XP points, study streak calendar, and badge unlocks.
   - **Duplicate-XP Safeguard:** Prevents duplicate XP rewards when re-watching a completed lesson or re-taking a completed quiz. First attempt awards full XP; subsequent attempts provide practice with duplicate notifications.
2. **Triple-Mode Resilient Video Learning Architecture:**
   - **Mode 1: YouTube Stream:** Verified educational video streams delivered via privacy-enhanced `youtube-nocookie.com` with strict origin referrers.
   - **Mode 2: Direct HTML5 Video Player:** Native browser video player with speed controls (1x, 1.25x, 1.5x) playing direct MP4 video streams, ensuring continuous playback even on restricted college networks, proxy firewalls, or offline environments.
   - **Mode 3: Interactive Visual Lab Simulator:** Dynamic hands-on visual laboratory (such as the interactive Angle of Incidence ray optics simulator for Science, and algebraic balance scale solver for Math).
   - **One-Click Player Switcher:** Dedicated top toolbar allowing students and evaluators to toggle effortlessly between YouTube stream, Direct HTML5 player, and Interactive simulator.
3. **Interactive MCQ Engine:**
   - Real-time countdown timer with warning alerts when time is under 60 seconds.
   - Question palette dots (1–4) showing answered and active states.
   - Immediate automatic evaluation, diagnostic explanation for every choice, and retake capability.
3. **Admin CRUD Operations:**
   - Full LocalStorage CRUD on users, syllabus chapters, quizzes, and competitions.
   - Contributor uploads directly appear in the Admin Review Queue (`admin/content-approvals.html`). Approving or rejecting with feedback immediately updates the Contributor dashboard and submission list!
4. **Data Persistence & Reset:**
   - Any modifications (new users, completed lessons, approved content, competition enrollments) persist across page refreshes.
   - An easy "Reset Demo Data" button is provided in the Admin header to revert back to the fresh seed data at any time.

---

## 5. How to Run Locally with VS Code & Live Server

### Prerequisites:
- Visual Studio Code installed.
- VS Code Extension: **Live Server** (by *Ritwick Dey*).

### Step-by-Step Execution:
1. Open Visual Studio Code.
2. Open the project root folder:
   ```text
   File -> Open Folder -> Select D:\PROJECT
   ```
3. In the VS Code File Explorer, right-click on `index.html` or `login.html`.
4. Click **"Open with Live Server"** (or click the **"Go Live"** button in the bottom status bar).
5. The application will launch in your browser at:
   ```text
   http://127.0.0.1:5500/index.html
   ```
   *(or `http://127.0.0.1:5500/login.html`)*

### Quick Exploration Path:
1. Open `login.html` -> Click **"Student (Alex)"** under 1-Click Demo Login -> Click **"Login"**.
2. Explore the approved **Student Dashboard**, interactive **My Learning** videos, and take a **Quiz**.
3. Use the top profile menu to switch to **Parent Portal**, **Contributor Portal**, or **Admin Portal**.
4. Test uploading a lesson as Contributor (`contributor/upload.html`) -> Log into Admin (`admin/content-approvals.html`) -> Approve the content!

---

*All files, components, and logic are fully self-contained and ready for college project demonstration.*
