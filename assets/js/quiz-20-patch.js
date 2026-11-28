(function () {
  const TARGET_QUESTIONS = 20;

  function extractTopicName(subject, title) {
    const raw = (title || subject || 'Core Concepts')
      .replace(/\b(Mastery Quiz|Challenge|Assessment|Practice Quiz|Quiz|Test)\b/gi, '')
      .replace(/\(\s*Class\s*\d+.*?\)/gi, '')
      .replace(/\(\s*\d+\s*Q\s*\)/gi, '')
      .replace(/[-–—|]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return raw || subject || 'Core Concepts';
  }

  function buildTopicQuestions(subject, title, existingQuestions = []) {
    const subj = (subject || 'General Studies').trim();
    const topic = extractTopicName(subj, title);
    const tLower = topic.toLowerCase();
    const sLower = subj.toLowerCase();

    const specificBank = [];

    if (tLower.includes('linear equation')) {
      specificBank.push(
        { q: 'In 2x + 6 = 14, what is the value of x?', opts: ['4', '10', '3', '8'], ans: 0, exp: '2x = 8 gives x = 4.' },
        { q: 'Which equation is a linear equation in one variable?', opts: ['5x - 3 = 12', 'x² + 2x = 5', '2/x + 1 = 7', 'x³ - 4 = 0'], ans: 0, exp: 'Degree of x is 1.' },
        { q: 'Solve for y: 4y - 7 = 13.', opts: ['y = 5', 'y = 1.5', 'y = 6', 'y = 20'], ans: 0, exp: '4y = 20 gives y = 5.' },
        { q: 'If 3(x - 2) = 15, what is x?', opts: ['7', '3', '5', '17'], ans: 0, exp: 'x - 2 = 5 gives x = 7.' },
        { q: 'Solve: (x / 4) + 3 = 8.', opts: ['x = 20', 'x = 44', 'x = 11', 'x = 12'], ans: 0, exp: 'x / 4 = 5 gives x = 20.' },
        { q: 'If 5x + 4 = 2x + 16, what is x?', opts: ['4', '12', '6', '2'], ans: 0, exp: '3x = 12 gives x = 4.' }
      );
    } else if (tLower.includes('light') || tLower.includes('reflection')) {
      specificBank.push(
        { q: 'By the law of reflection, the angle of incidence is:', opts: ['Equal to the angle of reflection', 'Always 90°', 'Twice the angle of reflection', 'Zero on all mirrors'], ans: 0, exp: 'Angle i = Angle r.' },
        { q: 'Where is the normal drawn at the point of incidence?', opts: ['Perpendicular (90°) to the surface', 'Parallel to the mirror', 'Along the incident ray', 'Behind the observer'], ans: 0, exp: 'The normal is perpendicular to the reflecting surface.' },
        { q: 'Which image is formed by a plane mirror?', opts: ['Virtual, erect, and laterally inverted', 'Real and inverted', 'Real and magnified', 'Upside down'], ans: 0, exp: 'Plane mirrors form virtual, upright, laterally inverted images.' },
        { q: 'Regular reflection happens best on:', opts: ['Smooth, polished surfaces', 'Rough walls', 'Crushed paper', 'Thick cloth'], ans: 0, exp: 'Smooth surfaces reflect parallel rays together.' }
      );
    } else if (tLower.includes('active') || tLower.includes('passive') || tLower.includes('voice')) {
      specificBank.push(
        { q: 'In active voice, the subject:', opts: ['Performs the action', 'Always receives the action', 'Is omitted', 'Becomes a preposition'], ans: 0, exp: 'Active voice puts the doer as subject.' },
        { q: 'Which sentence is in passive voice?', opts: ['The letter was written by Meera.', 'Meera wrote the letter.', 'Meera is writing a letter.', 'Who wrote the letter?'], ans: 0, exp: 'Uses "was written" (be + past participle).' },
        { q: 'Passive of "The gardener waters the plants":', opts: ['The plants are watered by the gardener.', 'The plants were watering the gardener.', 'The gardener is watered by plants.', 'Plants watering gardener.'], ans: 0, exp: 'Simple present passive uses are + past participle.' },
        { q: 'Active of "The task was finished by Ravi":', opts: ['Ravi finished the task.', 'The task finished Ravi.', 'Ravi is finishing task.', 'Finished Ravi the task.'], ans: 0, exp: 'Ravi is the doer in active voice.' }
      );
    } else if (tLower.includes('resource') || tLower.includes('sustainable')) {
      specificBank.push(
        { q: 'Sustainable development focuses on:', opts: ['Meeting present needs without harming future generations’ needs', 'Using up all resources quickly', 'Stopping all growth', 'Ignoring conservation'], ans: 0, exp: 'Balances current use with future availability.' },
        { q: 'Which is a renewable energy resource?', opts: ['Solar energy', 'Coal', 'Petroleum', 'Natural gas'], ans: 0, exp: 'Solar energy replenishes continuously.' },
        { q: 'A substance becomes a resource when it has:', opts: ['Utility or value for human needs', 'No practical use', 'Zero availability', 'Only high cost'], ans: 0, exp: 'Utility gives a material resource value.' },
        { q: 'Which habit supports resource sustainability?', opts: ['Reduce, reuse, and recycle', 'Wasting water', 'Burning useful recyclables', 'Over-extracting groundwater'], ans: 0, exp: 'The 3Rs conserve materials and energy.' }
      );
    }

    const generalBank = [
      {
        q: `Which rule or concept is most important when answering questions on ${topic} (${subj})?`,
        opts: [
          `Applying the core definition and rule of ${topic} accurately`,
          `Ignoring given values and conditions of ${topic}`,
          `Using rules from an unrelated topic without checking`,
          `Guessing without reading the question`
        ],
        ans: 0,
        exp: `Questions on ${topic} test direct understanding of its rules in ${subj}.`
      },
      {
        q: `When solving a ${topic} problem in ${subj}, what helps avoid mistakes?`,
        opts: [
          `Working step-by-step and checking signs, units, and conditions of ${topic}`,
          `Skipping intermediate steps`,
          `Ignoring negative signs or constraints`,
          `Rushing to pick the first option`
        ],
        ans: 0,
        exp: `Step-by-step checks catch sign, unit, and logic errors in ${topic}.`
      },
      {
        q: `How do you verify a solution for a question on ${topic}?`,
        opts: [
          `Check whether the result satisfies the rule or condition of ${topic}`,
          `Assume the first choice is always right`,
          `Ignore the units or sentence meaning`,
          `Change the question numbers`
        ],
        ans: 0,
        exp: `Verifying against the rules of ${topic} confirms accuracy.`
      },
      {
        q: `How does ${topic} help in ${subj}?`,
        opts: [
          `It builds core understanding needed for related ${subj} concepts`,
          `It has no relation to ${subj}`,
          `It applies to only one single number forever`,
          `It replaces reading the question`
        ],
        ans: 0,
        exp: `${topic} is a key part of ${subj}.`
      },
      {
        q: `What is a common mistake on ${topic} questions in ${subj}?`,
        opts: [
          `Missing key words, signs, or conditions in the ${topic} question`,
          `Reading the prompt carefully`,
          `Checking units before answering`,
          `Reviewing explanations`
        ],
        ans: 0,
        exp: `Careful reading prevents misreading ${topic} conditions.`
      },
      {
        q: `When comparing similar options on ${topic} (${subj}), how should you choose?`,
        opts: [
          `Match each option directly against the exact rule for ${topic}`,
          `Pick randomly`,
          `Ignore the subject (${sLower}) context`,
          `Choose without checking constraints`
        ],
        ans: 0,
        exp: `Comparing against the exact ${topic} rule separates the right answer from distractors.`
      }
    ];

    const pool = [...specificBank, ...generalBank];
    const questions = [];

    if (Array.isArray(existingQuestions)) {
      existingQuestions.forEach((item, idx) => {
        if (questions.length < TARGET_QUESTIONS && item && item.question) {
          questions.push({
            id: item.id || `q_${idx + 1}`,
            question: item.question,
            options: Array.isArray(item.options) && item.options.length === 4
              ? item.options
              : ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswer: typeof item.correctAnswer === 'number' ? item.correctAnswer : 0,
            explanation: item.explanation || `Review of ${topic} in ${subj}.`
          });
        }
      });
    }

    let i = 0;
    while (questions.length < TARGET_QUESTIONS) {
      const tpl = pool[i % pool.length];
      const qNo = questions.length + 1;
      const extraTag = i >= pool.length ? ` [Practice #${qNo}]` : '';
      questions.push({
        id: `q_${qNo}`,
        question: `${tpl.q}${extraTag}`,
        options: [...tpl.opts],
        correctAnswer: tpl.ans,
        explanation: tpl.exp
      });
      i++;
    }

    return questions;
  }

  function ensureQuizHas20(quiz) {
    if (!quiz || typeof quiz !== 'object') return quiz;
    const subject = quiz.subject || 'General Studies';
    const topic = extractTopicName(subject, quiz.title);
    const qs = Array.isArray(quiz.questions) ? quiz.questions : [];
    if (qs.length < TARGET_QUESTIONS) {
      return {
        ...quiz,
        durationSeconds: Math.max(Number(quiz.durationSeconds) || 0, 1200),
        xpReward: Math.max(Number(quiz.xpReward) || 0, 200),
        questions: buildTopicQuestions(subject, topic, qs)
      };
    }
    return quiz;
  }

  function upgradeDataObject(data) {
    if (!data || !Array.isArray(data.quizzes)) return data;
    data.quizzes = data.quizzes.map(ensureQuizHas20);
    return data;
  }

  function upgradeAllQuizzesTo20() {
    if (typeof StorageService === 'undefined' || typeof StorageService.getData !== 'function') return;
    const data = StorageService.getData();
    if (!data || !Array.isArray(data.quizzes)) return;
    let changed = false;
    data.quizzes = data.quizzes.map((q) => {
      const beforeLen = Array.isArray(q.questions) ? q.questions.length : 0;
      const upgraded = ensureQuizHas20(q);
      const afterLen = Array.isArray(upgraded.questions) ? upgraded.questions.length : 0;
      if (afterLen !== beforeLen) changed = true;
      return upgraded;
    });
    if (changed && typeof StorageService.saveData === 'function') {
      StorageService.saveData(data);
    }
  }

  function patchStorageService() {
    if (typeof StorageService === 'undefined') return;

    if (typeof StorageService.getData === 'function' && !StorageService._q20DataPatched) {
      const origGetData = StorageService.getData.bind(StorageService);
      StorageService.getData = function () {
        return upgradeDataObject(origGetData());
      };
      StorageService._q20DataPatched = true;
    }

    if (typeof StorageService.getQuizById === 'function' && !StorageService._q20ByIdPatched) {
      const origGetQuizById = StorageService.getQuizById.bind(StorageService);
      StorageService.getQuizById = function (id) {
        return ensureQuizHas20(origGetQuizById(id));
      };
      StorageService._q20ByIdPatched = true;
    }
  }

  async function generateAI20Quiz(subject, topic, standard) {
    const cleanSubject = (subject || 'Science').trim();
    const cleanTopic = (topic || 'Core Concepts').trim();
    const cleanStandard = (standard || 'Class 8').trim();

    try {
      const resp = await fetch('/api/ai-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: cleanSubject,
          standard: cleanStandard,
          topic: cleanTopic,
          count: TARGET_QUESTIONS
        })
      });
      const res = await resp.json();
      if (res && res.success && res.quiz) {
        return ensureQuizHas20({
          ...res.quiz,
          subject: res.quiz.subject || cleanSubject,
          standard: res.quiz.standard || cleanStandard,
          title: res.quiz.title || `${cleanTopic} (${cleanSubject} - 20Q)`
        });
      }
    } catch (err) {
      console.warn('Using topic question bank fallback:', err);
    }

    return {
      id: `topic_quiz_${Date.now()}`,
      title: `${cleanTopic} (${cleanSubject} - 20Q)`,
      subject: cleanSubject,
      standard: cleanStandard,
      durationSeconds: 1200,
      xpReward: 200,
      questions: buildTopicQuestions(cleanSubject, cleanTopic, [])
    };
  }

  window.LeFunQuiz20 = {
    upgradeAllQuizzesTo20,
    generateAI20Quiz,
    ensureQuizHas20
  };

  patchStorageService();
  upgradeAllQuizzesTo20();
})();