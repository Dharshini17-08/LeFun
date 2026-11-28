from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import mysql.connector
import json
import os

app = Flask(__name__, static_folder='../', static_url_path='')
CORS(app)

ROLE_MAP = {'student': 1, 'parent': 2, 'contributor': 3, 'admin': 4}

DB_CONFIG = {
    'host': os.environ.get('DB_HOST', '127.0.0.1'),
    'user': os.environ.get('DB_USER', 'root'),
    'password': os.environ.get('DB_PASSWORD', ''),
    'port': int(os.environ.get('DB_PORT', 3306)),
    'database': os.environ.get('DB_NAME', 'lefun_db')
}


def get_db():
    return mysql.connector.connect(**DB_CONFIG)


def ensure_topic(c, standard_str, subject_name, chapter_title, topic_title):
    class_num = int(''.join(ch for ch in str(standard_str) if ch.isdigit()) or 8)
    c.execute('SELECT class_id FROM classes WHERE grade_number=%s', (class_num,))
    row = c.fetchone()
    class_id = row[0] if row else 4

    c.execute('SELECT subject_id FROM subjects WHERE class_id=%s AND LOWER(name)=%s', (class_id, subject_name.lower()))
    row = c.fetchone()
    if row:
        subject_id = row[0]
    else:
        c.execute(
            'INSERT INTO subjects (class_id, name, code, display_order, is_active) VALUES (%s, %s, %s, 1, 1)',
            (class_id, subject_name, f'{subject_name[:4].upper()}_{class_num}')
        )
        subject_id = c.lastrowid

    chap = chapter_title or 'General Chapter'
    c.execute('SELECT chapter_id FROM chapters WHERE subject_id=%s AND LOWER(title)=%s', (subject_id, chap.lower()))
    row = c.fetchone()
    if row:
        chapter_id = row[0]
    else:
        c.execute('INSERT INTO chapters (subject_id, chapter_number, title, is_active) VALUES (%s, 1, %s, 1)', (subject_id, chap))
        chapter_id = c.lastrowid

    top = topic_title or chap
    c.execute('SELECT topic_id FROM topics WHERE chapter_id=%s AND LOWER(title)=%s', (chapter_id, top.lower()))
    row = c.fetchone()
    if row:
        return row[0]

    c.execute(
        'INSERT INTO topics (chapter_id, topic_number, title, estimated_minutes, xp_reward, is_active) VALUES (%s, 1, %s, 15, 50, 1)',
        (chapter_id, top)
    )
    return c.lastrowid


@app.route('/')
def index():
    return send_from_directory('../', 'index.html')


@app.route('/api/health')
def health():
    conn = get_db()
    c = conn.cursor()
    c.execute('SELECT DATABASE()')
    db = c.fetchone()[0]
    c.close()
    conn.close()
    return jsonify({'status': 'success', 'database': db})


@app.route('/api/register', methods=['POST'])
def register():
    u = request.get_json(silent=True) or {}
    username = u.get('username', '').strip()
    email = u.get('email', '').strip().lower()
    password = u.get('password', '')
    role = u.get('role', 'student')
    full_name = u.get('fullName', username)

    if not username or not email or not password:
        return jsonify({'success': False, 'message': 'Username, email, and password are required.'}), 400

    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute('SELECT username, email FROM users WHERE LOWER(username)=%s OR LOWER(email)=%s', (username.lower(), email))
    existing = c.fetchone()
    if existing:
        c.close()
        conn.close()
        msg = 'Username is already taken.' if existing['username'].lower() == username.lower() else 'Email is already registered.'
        return jsonify({'success': False, 'message': msg}), 409

    user_obj = {k: v for k, v in u.items() if k != 'password'}
    c.execute(
        'INSERT INTO users (role_id, username, email, password_hash, full_name, profile_json) VALUES (%s, %s, %s, %s, %s, %s)',
        (ROLE_MAP.get(role, 1), username, email, generate_password_hash(password), full_name, json.dumps(user_obj))
    )
    conn.commit()
    user_obj['db_user_id'] = c.lastrowid
    c.close()
    conn.close()
    return jsonify({'success': True, 'user': user_obj}), 201


@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json(silent=True) or {}
    ident = data.get('identifier', '').strip().lower()
    password = data.get('password', '').strip()
    role = data.get('role', '').strip()

    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute(
        'SELECT u.user_id, u.password_hash, u.profile_json, r.name AS role_name '
        'FROM users u JOIN roles r ON u.role_id = r.role_id '
        'WHERE LOWER(u.username)=%s OR LOWER(u.email)=%s',
        (ident, ident)
    )
    row = c.fetchone()
    c.close()
    conn.close()

    if not row or not check_password_hash(row['password_hash'], password):
        return jsonify({'success': False, 'message': 'Invalid username/email or password.'}), 401
    if role and str(row['role_name']).lower() != role.lower():
        return jsonify({'success': False, 'message': f"This account is registered as '{row['role_name']}'. Please select the '{row['role_name']}' role card above."}), 403

    user_obj = json.loads(row['profile_json']) if row.get('profile_json') else {}
    user_obj['db_user_id'] = row['user_id']
    user_obj['role'] = str(row['role_name']).lower()
    return jsonify({'success': True, 'user': user_obj})


@app.route('/api/submissions', methods=['GET'])
def get_submissions():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute(
        "SELECT lm.material_id, lm.title, lm.description, lm.material_type, lm.video_url, lm.status, lm.admin_feedback, "
        "DATE_FORMAT(lm.created_at, '%%Y-%%m-%%d') AS submittedDate, t.title AS topic, ch.title AS chapter, "
        "s.name AS subject, cl.name AS standard, COALESCE(u.full_name, 'Contributor') AS contributorName "
        "FROM learning_materials lm "
        "JOIN topics t ON lm.topic_id = t.topic_id "
        "JOIN chapters ch ON t.chapter_id = ch.chapter_id "
        "JOIN subjects s ON ch.subject_id = s.subject_id "
        "JOIN classes cl ON s.class_id = cl.class_id "
        "LEFT JOIN users u ON lm.uploaded_by = u.user_id "
        "ORDER BY lm.material_id DESC"
    )
    rows = c.fetchall()
    c.close()
    conn.close()

    tmap = {'video': 'Video Lesson', 'pdf': 'PDF Document', 'notes': 'Study Notes'}
    out = [
        {
            'id': 'db_' + str(r['material_id']),
            'db_material_id': r['material_id'],
            'title': r['title'],
            'description': r['description'] or '',
            'subject': r['subject'],
            'standard': r['standard'],
            'chapter': r['chapter'],
            'topic': r['topic'],
            'type': tmap.get(r['material_type'], 'Video Lesson'),
            'videoUrl': r['video_url'] or '',
            'contributorName': r['contributorName'],
            'submittedDate': r['submittedDate'],
            'status': (r['status'] or 'pending').capitalize(),
            'feedback': r['admin_feedback'] or 'Submitted for academic administrator review.'
        }
        for r in rows
    ]
    return jsonify({'success': True, 'submissions': out})


@app.route('/api/submissions', methods=['POST'])
def create_submission():
    d = request.get_json(silent=True) or {}
    conn = get_db()
    c = conn.cursor()

    contrib_id = d.get('db_user_id')
    if not contrib_id:
        c.execute('SELECT user_id FROM users WHERE role_id=3 LIMIT 1')
        r = c.fetchone()
        contrib_id = r[0] if r else 1

    topic_id = ensure_topic(c, d.get('standard', 'Class 8'), d.get('subject', 'Science'), d.get('chapter', ''), d.get('topic', ''))
    rt = (d.get('type') or '').lower()
    mtype = 'pdf' if 'pdf' in rt else ('notes' if 'note' in rt else 'video')

    c.execute(
        "INSERT INTO learning_materials (topic_id, uploaded_by, material_type, title, description, video_url, duration_seconds, status, admin_feedback) "
        "VALUES (%s, %s, %s, %s, %s, %s, 600, 'pending', 'Submitted for academic administrator review.')",
        (topic_id, contrib_id, mtype, d.get('title', 'Untitled'), d.get('description', ''), d.get('videoUrl', ''))
    )
    mat_id = c.lastrowid
    c.execute("INSERT INTO material_submissions (material_id, contributor_id, status) VALUES (%s, %s, 'pending')", (mat_id, contrib_id))
    conn.commit()
    c.close()
    conn.close()
    return jsonify({'success': True, 'id': 'db_' + str(mat_id), 'db_material_id': mat_id}), 201


@app.route('/api/submissions/<sub_id>/review', methods=['PUT'])
def review_submission(sub_id):
    d = request.get_json(silent=True) or {}
    mat_id = int(str(sub_id).replace('db_', ''))
    st = d.get('status', 'approved').lower()
    fb = d.get('feedback', '')

    conn = get_db()
    c = conn.cursor()
    c.execute('SELECT user_id FROM users WHERE role_id=4 LIMIT 1')
    r = c.fetchone()
    rev_id = d.get('reviewer_id') or (r[0] if r else None)

    c.execute(
        'UPDATE learning_materials SET status=%s, admin_feedback=%s, reviewed_by=%s, reviewed_at=NOW() WHERE material_id=%s',
        (st, fb, rev_id, mat_id)
    )
    c.execute(
        'UPDATE material_submissions SET status=%s, feedback=%s, reviewer_id=%s, reviewed_at=NOW() WHERE material_id=%s',
        (st, fb, rev_id, mat_id)
    )
    conn.commit()
    c.close()
    conn.close()
    return jsonify({'success': True})


@app.route('/api/student/approved-lessons', methods=['GET'])
def get_approved_lessons():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute(
        "SELECT lm.material_id, lm.topic_id, lm.title, lm.description, lm.video_url, lm.duration_seconds, "
        "t.title AS topic_title, t.xp_reward, ch.title AS chapter_title, s.name AS subject_name, cl.name AS standard "
        "FROM learning_materials lm "
        "JOIN topics t ON lm.topic_id = t.topic_id "
        "JOIN chapters ch ON t.chapter_id = ch.chapter_id "
        "JOIN subjects s ON ch.subject_id = s.subject_id "
        "JOIN classes cl ON s.class_id = cl.class_id "
        "WHERE lm.status = 'approved' ORDER BY lm.material_id DESC"
    )
    rows = c.fetchall()
    c.close()
    conn.close()
    return jsonify({'success': True, 'lessons': rows})


@app.route('/api/student/progress', methods=['POST'])
def save_student_progress():
    d = request.get_json(silent=True) or {}
    conn = get_db()
    c = conn.cursor()

    db_uid = d.get('db_user_id')
    if not db_uid and d.get('username'):
        c.execute('SELECT user_id FROM users WHERE LOWER(username)=%s', (d['username'].lower(),))
        r = c.fetchone()
        db_uid = r[0] if r else None
    if not db_uid:
        c.execute('SELECT user_id FROM users WHERE role_id=1 LIMIT 1')
        r = c.fetchone()
        db_uid = r[0] if r else None
    if not db_uid:
        c.close()
        conn.close()
        return jsonify({'success': False, 'message': 'No student in DB'}), 200

    profile = d.get('profile')
    if profile:
        c.execute('UPDATE users SET profile_json=%s WHERE user_id=%s', (json.dumps(profile), db_uid))

    qr_in = d.get('quiz_record') or d.get('quizResult')
    xp_event = d.get('xp_event') or (
        {'activityId': f"quiz_{qr_in.get('quizId', 1)}", 'points': qr_in.get('xpEarned', 50), 'activityName': qr_in.get('title', 'Quiz Completed')}
        if qr_in else None
    )

    if xp_event and int(xp_event.get('points', 0)) > 0:
        src_id = str(xp_event.get('activityId', ''))
        src_type = 'quiz_pass' if 'quiz' in src_id.lower() else 'material_complete'
        c.execute(
            'INSERT INTO xp_ledger (student_id, source_type, source_ref_id, points, description) VALUES (%s, %s, %s, %s, %s)',
            (db_uid, src_type, src_id, int(xp_event['points']), xp_event.get('activityName', src_id))
        )
        if src_id.startswith('db_topic_'):
            mat_id = int(src_id.replace('db_topic_', ''))
            c.execute('SELECT progress_id FROM material_progress WHERE student_id=%s AND material_id=%s', (db_uid, mat_id))
            if not c.fetchone():
                c.execute(
                    'INSERT INTO material_progress (student_id, material_id, watched_seconds, is_completed, completed_at) VALUES (%s, %s, 600, 1, NOW())',
                    (db_uid, mat_id)
                )

    if qr_in:
        raw_qid = str(qr_in.get('quizId', '1'))
        num_qid = int(''.join(ch for ch in raw_qid if ch.isdigit()) or 1)
        c.execute('SELECT quiz_id FROM quizzes WHERE quiz_id=%s', (num_qid,))
        if not c.fetchone():
            c.execute('SELECT topic_id FROM topics LIMIT 1')
            tr = c.fetchone()
            tid = tr[0] if tr else 1
            c.execute(
                "INSERT INTO quizzes (quiz_id, topic_id, title, source_type, status, time_limit_minutes, pass_percentage, xp_reward, created_by) "
                "VALUES (%s, %s, %s, 'manual', 'approved', 15, 70.00, 50, %s)",
                (num_qid, tid, qr_in.get('title', 'Practice Quiz'), db_uid)
            )
        raw_sc = float(qr_in.get('rawScore', 5))
        max_sc = float(qr_in.get('totalQuestions', 5))
        pct = float(qr_in.get('score', 100))
        xp_aw = int(qr_in.get('xpEarned', 50))
        c.execute(
            "INSERT INTO quiz_attempts (quiz_id, student_id, question_order_json, score, max_score, percentage, passed, xp_awarded, time_taken_seconds, status, started_at, submitted_at) "
            "VALUES (%s, %s, '[]', %s, %s, %s, %s, %s, 120, 'submitted', NOW(), NOW())",
            (num_qid, db_uid, raw_sc, max_sc, pct, 1 if pct >= 70 else 0, xp_aw)
        )

    conn.commit()
    c.close()
    conn.close()
    return jsonify({'success': True})


@app.route('/api/parent/child-data', methods=['GET'])
def get_parent_child_data():
    p_username = request.args.get('parent', '').strip().lower()
    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute(
        "SELECT u.user_id, u.username, u.full_name, u.email, u.profile_json "
        "FROM parent_student_links psl "
        "JOIN users p ON psl.parent_id = p.user_id "
        "JOIN users u ON psl.student_id = u.user_id "
        "WHERE LOWER(p.username) = %s AND psl.status = 'verified' LIMIT 1",
        (p_username,)
    )
    child = c.fetchone()
    if not child:
        c.execute('SELECT user_id, username, full_name, email, profile_json FROM users WHERE role_id = 1 LIMIT 1')
        child = c.fetchone()
    if not child:
        c.close()
        conn.close()
        return jsonify({'success': False, 'message': 'No linked student found'}), 404

    prof = json.loads(child['profile_json']) if child.get('profile_json') else {}
    c.execute('SELECT COALESCE(SUM(points), 0) AS total_xp FROM xp_ledger WHERE student_id = %s', (child['user_id'],))
    xp_row = c.fetchone()
    ledger_xp = int(xp_row['total_xp']) if xp_row else 0

    c.execute(
        "SELECT qa.attempt_id, qa.quiz_id, COALESCE(q.title, CONCAT('Quiz #', qa.quiz_id)) AS title, "
        "qa.score AS rawScore, qa.max_score AS totalQuestions, ROUND(qa.percentage) AS score, qa.passed, "
        "qa.xp_awarded AS xpEarned, DATE_FORMAT(qa.submitted_at, '%%Y-%%m-%%d') AS date "
        "FROM quiz_attempts qa LEFT JOIN quizzes q ON qa.quiz_id = q.quiz_id "
        "WHERE qa.student_id = %s ORDER BY qa.attempt_id DESC",
        (child['user_id'],)
    )
    q_rows = c.fetchall()

    c.execute('SELECT COUNT(*) AS cnt FROM material_progress WHERE student_id = %s AND is_completed = 1', (child['user_id'],))
    mp_row = c.fetchone()
    c.close()
    conn.close()

    student_obj = {
        'id': prof.get('id', f"usr_db_{child['user_id']}"),
        'db_user_id': child['user_id'],
        'username': child['username'],
        'fullName': child['full_name'],
        'email': child['email'],
        'role': 'student',
        'school': prof.get('school', 'Delhi Public School'),
        'standard': prof.get('standard', 'Class 8'),
        'xp': max(int(prof.get('xp', 0)), ledger_xp),
        'streak': prof.get('streak', 5),
        'badges': prof.get('badges', []),
        'completedLessonsCount': int(mp_row['cnt']) if mp_row else 0,
        'quizHistory': q_rows if q_rows else prof.get('quizHistory', [])
    }
    return jsonify({'success': True, 'student': student_obj})


@app.route('/api/admin/users', methods=['GET'])
def get_admin_users():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute(
        'SELECT u.user_id, u.username, u.full_name, u.email, u.status, u.profile_json, r.name AS role_name '
        'FROM users u JOIN roles r ON u.role_id = r.role_id ORDER BY u.user_id DESC'
    )
    rows = c.fetchall()
    c.close()
    conn.close()

    out = []
    for r in rows:
        prof = json.loads(r['profile_json']) if r.get('profile_json') else {}
        role = r['role_name'].lower()
        out.append({
            'id': prof.get('id', f"usr_db_{r['user_id']}"),
            'db_user_id': r['user_id'],
            'username': r['username'],
            'fullName': r['full_name'],
            'email': r['email'],
            'role': role,
            'status': (r.get('status') or 'active').capitalize(),
            'school': prof.get('school', 'LeFun Academy'),
            'standard': prof.get('standard', 'Class 8'),
            'xp': prof.get('xp', 0),
            'avatar': f'../assets/images/avatar-{role}.svg'
        })
    return jsonify({'success': True, 'users': out})


@app.route('/api/admin/syllabus', methods=['GET', 'POST'])
def admin_syllabus():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    if request.method == 'POST':
        d = request.get_json(silent=True) or {}
        std = d.get('standard', 'Class 8')
        sub_name = d.get('subject_name', 'General')
        chap_title = d.get('chapter_title', '').strip()
        chap_order = int(d.get('order', 1))

        c.execute('SELECT class_id FROM classes WHERE name=%s LIMIT 1', (std,))
        cl = c.fetchone()
        if not cl:
            gnum = int(''.join(ch for ch in std if ch.isdigit()) or 8)
            c.execute('INSERT INTO classes (name, grade_number) VALUES (%s, %s)', (std, gnum))
            cl_id = c.lastrowid
        else:
            cl_id = cl['class_id']

        c.execute('SELECT subject_id FROM subjects WHERE class_id=%s AND LOWER(name)=%s LIMIT 1', (cl_id, sub_name.lower()))
        sb = c.fetchone()
        if not sb:
            c.execute('INSERT INTO subjects (class_id, name) VALUES (%s, %s)', (cl_id, sub_name))
            sb_id = c.lastrowid
        else:
            sb_id = sb['subject_id']

        c.execute('SHOW COLUMNS FROM chapters')
        ch_cols = [col['Field'] for col in c.fetchall()]
        ord_col = next((x for x in ch_cols if 'order' in x or 'seq' in x or 'num' in x), None)
        if ord_col:
            c.execute(f'INSERT INTO chapters (subject_id, title, {ord_col}) VALUES (%s, %s, %s)', (sb_id, chap_title, chap_order))
        else:
            c.execute('INSERT INTO chapters (subject_id, title) VALUES (%s, %s)', (sb_id, chap_title))
        ch_id = c.lastrowid
        c.execute('INSERT INTO topics (chapter_id, title, xp_reward) VALUES (%s, %s, 50)', (ch_id, f'{chap_title} - Core Concepts'))
        conn.commit()
        c.close()
        conn.close()
        return jsonify({'success': True, 'chapter_id': ch_id})

    c.execute(
        'SELECT cl.name AS standard, s.subject_id, s.name AS subject_name, ch.chapter_id, ch.title AS chapter_title, '
        't.topic_id, t.title AS topic_title, t.xp_reward '
        'FROM subjects s JOIN classes cl ON s.class_id = cl.class_id '
        'LEFT JOIN chapters ch ON ch.subject_id = s.subject_id '
        'LEFT JOIN topics t ON t.chapter_id = ch.chapter_id '
        'ORDER BY cl.grade_number, s.subject_id, ch.chapter_id, t.topic_id'
    )
    rows = c.fetchall()
    c.close()
    conn.close()
    return jsonify({'success': True, 'rows': rows})


@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute(
        'SELECT u.user_id, u.username, u.full_name, u.profile_json, COALESCE(SUM(x.points), 0) AS ledger_xp '
        'FROM users u LEFT JOIN xp_ledger x ON u.user_id = x.student_id '
        'WHERE u.role_id = 1 GROUP BY u.user_id, u.username, u.full_name, u.profile_json'
    )
    rows = c.fetchall()
    c.close()
    conn.close()

    students = []
    for r in rows:
        prof = json.loads(r['profile_json']) if r.get('profile_json') else {}
        xp = max(int(prof.get('xp', 0)), int(r['ledger_xp'] or 0))
        students.append({
            'username': r['username'],
            'name': r['full_name'],
            'school': prof.get('school', 'Delhi Public School'),
            'streak': prof.get('streak', 5),
            'xp': xp,
            'avatar': '../assets/images/avatar-student.svg'
        })
    students.sort(key=lambda s: s['xp'], reverse=True)
    return jsonify({'success': True, 'students': students})


@app.route('/api/competitions', methods=['GET', 'POST'])
def handle_competitions():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    if request.method == 'POST':
        d = request.get_json(silent=True) or {}
        c.execute('SELECT user_id FROM users WHERE role_id=4 LIMIT 1')
        adm = c.fetchone()
        uid = adm['user_id'] if adm else 1
        s_at = (d.get('startDate') or '2026-12-01T10:00:00').replace('T', ' ')
        m_yr = s_at[:7]
        st = (d.get('status') or 'upcoming').lower()
        if st not in ('upcoming', 'active', 'completed'):
            st = 'upcoming'
        c.execute(
            'INSERT INTO competitions (title, description, organizer, total_prizes, month_year, start_at, end_at, status, created_by) '
            'VALUES (%s, %s, %s, %s, %s, %s, DATE_ADD(%s, INTERVAL 7 DAY), %s, %s)',
            (d.get('title'), d.get('description', ''), d.get('organizer', 'LeFun'), d.get('totalPrizes', 'Certificates'), m_yr, s_at, s_at, st, uid)
        )
        cid = c.lastrowid
        conn.commit()
        c.close()
        conn.close()
        return jsonify({'success': True, 'competition_id': cid})

    c.execute(
        "SELECT competition_id, title, description, organizer, total_prizes AS totalPrizes, "
        "DATE_FORMAT(start_at, '%%Y-%%m-%%dT%%H:%%i:%%s') AS startDate, status "
        "FROM competitions ORDER BY competition_id DESC"
    )
    rows = c.fetchall()
    c.close()
    conn.close()
    for r in rows:
        r['id'] = f"db_comp_{r['competition_id']}"
        r['status'] = (r['status'] or 'upcoming').capitalize()
        r['registeredSchools'] = 15
    return jsonify({'success': True, 'competitions': rows})


@app.route('/api/competitions/<int:cid>', methods=['DELETE'])
def delete_competition(cid):
    conn = get_db()
    c = conn.cursor()
    c.execute('DELETE FROM competitions WHERE competition_id=%s', (cid,))
    conn.commit()
    c.close()
    conn.close()
    return jsonify({'success': True})


@app.route('/api/audit-logs', methods=['GET', 'POST'])
def handle_audit_logs():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    if request.method == 'POST':
        d = request.get_json(silent=True) or {}
        det = json.dumps({'user': d.get('user', 'System'), 'details': d.get('details', '')})
        c.execute(
            'INSERT INTO audit_logs (action, entity_type, details_json, ip_address) VALUES (%s, %s, %s, %s)',
            (d.get('action', 'Activity'), 'platform', det, request.remote_addr or '127.0.0.1')
        )
        conn.commit()
        c.close()
        conn.close()
        return jsonify({'success': True})

    c.execute(
        "SELECT audit_id, action, details_json, ip_address AS ip, DATE_FORMAT(created_at, '%%Y-%%m-%%d %%H:%%i:%%s') AS timestamp "
        "FROM audit_logs ORDER BY audit_id DESC LIMIT 100"
    )
    rows = c.fetchall()
    c.close()
    conn.close()

    out = []
    for r in rows:
        det = json.loads(r['details_json']) if r.get('details_json') else {}
        out.append({
            'action': r['action'],
            'user': det.get('user', 'System'),
            'ip': r['ip'] or '127.0.0.1',
            'details': det.get('details', ''),
            'timestamp': r['timestamp']
        })
    return jsonify({'success': True, 'logs': out})


@app.route('/api/admin/quizzes', methods=['GET', 'POST'])
def handle_admin_quizzes():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    if request.method == 'POST':
        d = request.get_json(silent=True) or {}
        c.execute('SELECT user_id FROM users WHERE role_id=4 LIMIT 1')
        adm = c.fetchone()
        uid = adm['user_id'] if adm else 1
        c.execute('SELECT topic_id FROM topics LIMIT 1')
        tr = c.fetchone()
        tid = tr['topic_id'] if tr else 1
        mins = max(1, int(d.get('durationSeconds', 300)) // 60)
        xp = int(d.get('xpReward', 100))
        c.execute(
            "INSERT INTO quizzes (topic_id, title, description, source_type, status, time_limit_minutes, pass_percentage, xp_reward, created_by) "
            "VALUES (%s, %s, %s, 'manual', 'approved', %s, 60.00, %s, %s)",
            (tid, d.get('title', 'Admin Quiz'), f"{d.get('subject','General')} - {d.get('standard','Class 8')}", mins, xp, uid)
        )
        qid = c.lastrowid
        for idx, q in enumerate(d.get('questions', []), 1):
            opts = q.get('options', [])
            ans_idx = int(q.get('correctAnswer', 0))
            ans_txt = opts[ans_idx] if 0 <= ans_idx < len(opts) else str(ans_idx)
            c.execute(
                "INSERT INTO quiz_questions (quiz_id, question_type, question_text, correct_answer, explanation, difficulty, marks, order_index) "
                "VALUES (%s, 'mcq', %s, %s, %s, 'medium', 1, %s)",
                (qid, q.get('question', ''), ans_txt, q.get('explanation', ''), idx)
            )
        conn.commit()
        c.close()
        conn.close()
        return jsonify({'success': True, 'quiz_id': qid})

    c.execute(
        'SELECT q.quiz_id, q.title, q.description, q.time_limit_minutes, q.xp_reward, COUNT(qq.question_id) AS q_count '
        'FROM quizzes q LEFT JOIN quiz_questions qq ON q.quiz_id = qq.quiz_id '
        'GROUP BY q.quiz_id, q.title, q.description, q.time_limit_minutes, q.xp_reward ORDER BY q.quiz_id DESC'
    )
    rows = c.fetchall()
    c.close()
    conn.close()
    out = [
        {
            'id': f"db_quiz_{r['quiz_id']}",
            'title': r['title'],
            'subject': (r.get('description') or 'General - Class 8').split(' - ')[0],
            'standard': ((r.get('description') or '').split(' - ')[1] if ' - ' in (r.get('description') or '') else 'Class 8'),
            'durationSeconds': int(r['time_limit_minutes'] or 5) * 60,
            'xpReward': int(r['xp_reward'] or 100),
            'questions': [{}] * max(1, int(r['q_count'] or 1))
        }
        for r in rows
    ]
    return jsonify({'success': True, 'quizzes': out})


@app.route('/api/admin/quizzes/<int:qid>', methods=['DELETE'])
def delete_admin_quiz(qid):
    conn = get_db()
    c = conn.cursor()
    c.execute('DELETE FROM quiz_questions WHERE quiz_id=%s', (qid,))
    c.execute('DELETE FROM quizzes WHERE quiz_id=%s', (qid,))
    conn.commit()
    c.close()
    conn.close()
    return jsonify({'success': True})


@app.route('/api/admin/reports', methods=['GET'])
def get_admin_reports():
    conn = get_db()
    c = conn.cursor(dictionary=True)
    c.execute(
        'SELECT s.name AS subject, COUNT(lm.material_id) AS total '
        'FROM subjects s LEFT JOIN chapters ch ON s.subject_id = ch.subject_id '
        'LEFT JOIN topics t ON ch.chapter_id = t.chapter_id '
        'LEFT JOIN learning_materials lm ON t.topic_id = lm.topic_id GROUP BY s.name'
    )
    subj_rows = c.fetchall()
    c.execute('SELECT COUNT(*) AS attempts, COALESCE(ROUND(AVG(percentage), 1), 0) AS avg_pct FROM quiz_attempts')
    qa = c.fetchone()
    c.close()
    conn.close()
    return jsonify({'success': True, 'subjects': subj_rows, 'attempts': qa['attempts'], 'avg_pct': float(qa['avg_pct'])})


@app.route('/api/ai-quiz/generate', methods=['POST'])
def generate_ai_quiz():
    d = request.get_json(silent=True) or {}
    subject = d.get('subject', 'Science').strip()
    standard = d.get('standard', 'Class 8').strip()
    topic = d.get('topic', 'Core Concepts').strip()
    count = max(20, int(d.get('count', 20)))

    conn = get_db()
    c = conn.cursor()
    c.execute(
        """
        SELECT ch.title FROM chapters ch
        JOIN subjects s ON ch.subject_id = s.subject_id
        JOIN classes cl ON s.class_id = cl.class_id
        WHERE LOWER(s.name) = %s AND LOWER(cl.name) = %s
        ORDER BY ch.chapter_number
        """,
        (subject.lower(), standard.lower())
    )
    db_topics = [r[0] for r in c.fetchall()]
    c.close()
    conn.close()
    if not db_topics:
        db_topics = [topic]

    templates = [
        (
            "Which fundamental principle best defines '{t}' in {std} {subj}?",
            [
                "It establishes the core rules and relationships governing {t}",
                "It applies only to unrelated historical events",
                "It eliminates the need for measurement or analysis",
                "It contradicts standard {std} syllabus laws"
            ],
            0,
            "In {std} {subj}, '{t}' defines the foundational rules, properties, and analytical steps used in this unit."
        ),
        (
            "When solving a {std} {subj} problem on '{t}', what is the first essential step?",
            [
                "Identify the given values, definitions, and conditions of {t}",
                "Ignore units and boundary conditions",
                "Skip directly to an unverified estimate",
                "Replace standard formulas with random constants"
            ],
            0,
            "Accurate problem-solving in '{t}' always begins by identifying known quantities, definitions, and constraints."
        ),
        (
            "Which statement about '{t}' ({std} {subj}) is academically accurate?",
            [
                "It follows consistent, verifiable rules taught in {std} {subj}",
                "Its outcome changes randomly without cause",
                "It has no practical or real-world application",
                "It is excluded from standard curriculum assessments"
            ],
            0,
            "'{t}' is governed by consistent principles in {std} {subj} that connect theory to real-world applications."
        ),
        (
            "How is '{t}' applied in real-world {subj} scenarios for {std} learners?",
            [
                "By analyzing patterns, structures, or quantitative relationships",
                "By disregarding observation and evidence",
                "By avoiding structured reasoning",
                "Only in non-academic guesswork"
            ],
            0,
            "Real-world applications of '{t}' rely on structured analysis of patterns and relationships covered in {std} {subj}."
        )
    ]

    questions = []
    for i in range(count):
        t_name = topic if (i == 0 and topic and topic != 'All Topics') else db_topics[i % len(db_topics)]
        q_tmpl, opts_tmpl, ans_idx, exp_tmpl = templates[i % len(templates)]
        questions.append({
            "id": f"ai_q_{i+1}",
            "question": f"Q{i+1}. " + q_tmpl.format(t=t_name, std=standard, subj=subject),
            "options": [o.format(t=t_name, std=standard, subj=subject) for o in opts_tmpl],
            "correctAnswer": ans_idx,
            "explanation": exp_tmpl.format(t=t_name, std=standard, subj=subject)
        })

    return jsonify({
        "success": True,
        "quiz": {
            "id": f"ai_quiz_{subject.lower().replace(' ','_')}_{standard.lower().replace(' ','_')}",
            "title": f"AI {subject} Mastery Quiz ({standard} - {topic})",
            "subject": subject,
            "standard": standard,
            "durationSeconds": 1200,
            "xpReward": 200,
            "questions": questions
        }
    })


@app.route('/api/admin/users/<int:uid>/verify', methods=['PUT'])
def verify_contributor_user(uid):
    conn = get_db()
    c = conn.cursor()
    c.execute("UPDATE users SET is_verified = 1 WHERE user_id = %s", (uid,))
    conn.commit()
    c.close()
    conn.close()
    return jsonify({"success": True})


if __name__ == '__main__':
    app.run(debug=True, port=5000)