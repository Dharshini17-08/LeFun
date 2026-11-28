(
echo p = open('assets/js/syllabus-patch.js', encoding='utf-8'^).read(^)
echo old = "alert('Ensure Flask backend is running on port 5000.');"
echo new = """const d = StorageService.getData();
echo const chs = (d.chapters || []).filter(c =^> (c.subject || '').toLowerCase() === subject.toLowerCase() ^&^& (c.standard || '').toLowerCase() === standard.toLowerCase());
echo const pool = chs.length ? chs.map(c =^> c.title) : [topic || 'Core Concepts'];
echo const qs = Array.from({length: 20}, (_, i) =^> {
echo   const t = pool[i % pool.length];
echo   return {
echo     id: 'ai_q_' + (i + 1),
echo     question: `Q${i + 1}. Which core principle defines '${t}' in ${standard} ${subject}?`,
echo     options: [`Foundational rules, properties, and structured applications of ${t}`, `Unrelated concepts outside ${standard} ${subject}`, 'Guesswork without checking given conditions', `Ignoring standard ${subject} definitions`],
echo     correctAnswer: 0,
echo     explanation: `In ${standard} ${subject}, '${t}' establishes the core principles and problem-solving methods for this topic.`
echo   };
echo });
echo const qz = {id: `ai_quiz_${subject.toLowerCase().replace(/\\s+/g, '_')}_${standard.toLowerCase().replace(/\\s+/g, '_')}`, title: `AI ${subject} Mastery Quiz (${standard})`, subject, standard, durationSeconds: 1200, xpReward: 200, questions: qs};
echo d.quizzes = [qz, ...(d.quizzes || []).filter(q =^> q.id !== qz.id)];
echo StorageService.saveData(d);
echo window.location.href = `quiz-play.html?id=${encodeURIComponent(qz.id)}`;"""
echo assert old in p, "Target string not found"
echo open('assets/js/syllabus-patch.js', 'w', encoding='utf-8'^).write(p.replace(old, new^)^)
echo print("UPDATED FOR VERCEL!"^)
) > patch_vercel.py && backend\.venv\Scripts\python patch_vercel.py && del patch_vercel.py