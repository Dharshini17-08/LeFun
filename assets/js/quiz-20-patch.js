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
        {
          q: `In the linear equation 2x + 6 = 14, what is the value of x?`,
          opts: ['4', '10', '3', '8'],
          ans: 0,
          exp: 'Subtract 6 from both sides to get 2x = 8, then divide by 2 to get x = 4.'
        },
        {
          q: `Which expression represents a linear equation in one variable?`,
          opts: ['5x - 3 = 12', 'x² + 2x = 5', '2/x + 1 = 7', 'x³ - 4 = 0'],
          ans: 0,
          exp: 'A linear equation in one variable has the variable raised only to the first power (degree 1).'
        },
        {
          q: `Solve for y: 4y - 7 = 13.`,
          opts: ['y = 5', 'y = 1.5', 'y = 6', 'y = 20'],
          ans: 0,
          exp: 'Add 7 to both sides (4y = 20) and divide by 4 (y = 5).'
        },
        {
          q: `If 3(x - 2) = 15, what is x?`,
          opts: ['7', '3', '5', '17'],
          ans: 0,
          exp: 'Divide by 3 to get x - 2 = 5, then add 2 so x = 7.'
        },
        {
          q: `What happens to the equality 7x = 21 if both sides are divided by 7?`,
          opts: ['It gives the equivalent equation x = 3', 'It changes the solution of x', 'It makes the equation invalid', 'It turns x into a negative number'],
          ans: 0,
          exp: 'Dividing both sides of an equation by the same non-zero number preserves its solution.'
        },
        {
          q: `Solve: (x / 4) + 3 = 8.`,
          opts: ['x = 20', 'x = 44', 'x = 11', 'x = 12'],
          ans: 0,
          exp: 'Subtract 3 so x / 4 = 5, then multiply both sides by 4 to get x = 20.'
        },
        {
          q: `A number increased by 9 equals 25. Which linear equation models this?`,
          opts: ['n + 9 = 25', '9n = 25', '25 - n = 9', 'n / 9 = 25'],
          ans: 0,
          exp: '"Increased by 9" translates to adding 9 to the unknown variable n.'
        },
        {
          q: `If 5x + 4 = 2x + 16, what is x?`,
          opts: ['4', '12', '6', '2'],
          ans: 0,
          exp: 'Subtract 2x from both sides (3x + 4 = 16), subtract 4 (3x = 12), and divide by 3 (x = 4).'
        }
      );
    } else if (tLower.includes('light') || tLower.includes('reflection')) {
      specificBank.push(
        {
          q: `According to the laws of reflection, how does the angle of incidence compare to the angle of reflection?`,
          opts: [
            'Angle of incidence equals the angle of reflection',
            'Angle of reflection is always twice the angle of incidence',
            'Angle of incidence is always 90°',
            'They are unrelated on smooth surfaces'
          ],
          ans: 0,
          exp: 'The first law of reflection states that ∠i = ∠r (measured from the normal).'
        },
        {
          q: `Where is the normal line drawn when measuring angles of reflection?`,
          opts: [
            'Perpendicular (90°) to the reflecting surface at the point of incidence',
            'Parallel to the incident ray',
            'Along the mirror surface itself',
            'Only behind a plane mirror'
          ],
          ans: 0,
          exp: 'The normal is an imaginary line perpendicular to the surface at the point where the ray strikes.'
        },
        {
          q: `What type of image is formed by a plane mirror?`,
          opts: [
            'Virtual, erect, and laterally inverted',
            'Real, inverted, and smaller',
            'Real and magnified',
            'Inverted and uninverted sideways'
          ],
          ans: 0,
          exp: 'A plane mirror forms a virtual, upright image of the same size with left-right (lateral) inversion.'
        },
        {
          q: `Regular (specular) reflection occurs primarily on which type of surface?`,
          opts: [
            'Smooth, polished surfaces like a mirror or still water',
            'Rough, uneven walls or unpolished wood',
            'Opaque fabrics with heavy folds',
            'Crushed paper'
          ],
          ans: 0,
          exp: 'Parallel rays striking a smooth surface reflect in a single parallel direction.'
        },
        {
          q: `What causes diffused (irregular) reflection?`,
          opts: [
            'Irregularities on a rough surface scattering reflected rays in different directions',
            'Light traveling faster than in a vacuum',
            'Failure of the laws of reflection at each micro-surface',
            'Absence of a light source'
          ],
          ans: 0,
          exp: 'Each ray still obeys ∠i = ∠r locally, but surface roughness scatters rays in many directions.'
        },
        {
          q: `If an object is placed 15 cm in front of a plane mirror, how far behind the mirror does the image appear?`,
          opts: ['15 cm', '30 cm', '7.5 cm', '0 cm'],
          ans: 0,
          exp: 'In a plane mirror, image distance behind the mirror equals object distance in front of it.'
        }
      );
    } else if (tLower.includes('active') || tLower.includes('passive') || tLower.includes('voice')) {
      specificBank.push(
        {
          q: `In active voice, what role does the grammatical subject play?`,
          opts: [
            'The subject performs the action expressed by the verb',
            'The subject always receives the action',
            'The sentence has no verb',
            'The object becomes the main verb'
          ],
          ans: 0,
          exp: 'Active voice highlights the doer of the action as the subject (Subject + Verb + Object).'
        },
        {
          q: `Which sentence is written in passive voice?`,
          opts: [
            'The letter was written by Meera.',
            'Meera wrote the letter.',
            'Meera is posting a letter.',
            'Who wrote the letter?'
          ],
          ans: 0,
          exp: '"Was written by Meera" uses a form of "be" + past participle with the receiver as subject.'
        },
        {
          q: `Convert to passive voice: "The gardener waters the plants."`,
          opts: [
            'The plants are watered by the gardener.',
            'The plants were watering the gardener.',
            'The gardener is watered by plants.',
            'The plants had water by gardener.'
          ],
          ans: 0,
          exp: 'Simple present active ("waters") becomes "are + past participle (watered)" in passive voice.'
        },
        {
          q: `Convert to active voice: "The project was completed by the team."`,
          opts: [
            'The team completed the project.',
            'The project completed the team.',
            'The team is completing the project.',
            'Completed was the project by team.'
          ],
          ans: 0,
          exp: 'Move the agent ("the team") to the subject position with simple past active ("completed").'
        },
        {
          q: `Which verb form is always used as the main verb in a passive voice clause?`,
          opts: [
            'Past participle (V3) preceded by an appropriate form of "be"',
            'Base infinitive without "to"',
            'Present participle (-ing) alone',
            'Comparative adjective'
          ],
          ans: 0,
          exp: 'Passive constructions pair a form of "to be" (is, are, was, were, been, being) with the past participle.'
        }
      );
    } else if (tLower.includes('resource') || tLower.includes('sustainable')) {
      specificBank.push(
        {
          q: `What is the central goal of sustainable development regarding resources?`,
          opts: [
            'Meeting present needs without compromising future generations’ ability to meet their own needs',
            'Using all non-renewable resources as quickly as possible',
            'Stopping all economic and educational activity',
            'Treating resources as unlimited with zero conservation'
          ],
          ans: 0,
          exp: 'Sustainable development balances current human needs with long-term ecological and resource availability.'
        },
        {
          q: `Which of the following is a renewable resource when managed properly?`,
          opts: ['Solar energy', 'Coal', 'Petroleum', 'Natural gas'],
          ans: 0,
          exp: 'Solar energy is naturally replenished on a human timescale, unlike fossil fuels.'
        },
        {
          q: `What turns a physical substance into a "resource"?`,
          opts: [
            'Utility or value along with technology/accessibility to satisfy human needs',
            'Being found only underground',
            'Having a high market price alone',
            'Being non-recyclable'
          ],
          ans: 0,
          exp: 'Utility and usability give substances value as resources.'
        },
        {
          q: `Which practice best supports sustainable resource use in daily life?`,
          opts: [
            'Reducing waste, reusing items, and recycling materials',
            'Leaving taps and lights on continuously',
            'Discarding usable electronics without recycling',
            'Over-extracting groundwater'
          ],
          ans: 0,
          exp: 'Reducing, reusing, and recycling lower extraction pressure and waste.'
        }
      );
    }

    const generalTopicBank = [
      {
        q: `In ${topic} (${subj}), which concept or rule is most central to solving standard questions on this topic?`,
        opts: [
          `Applying the core definition and rule of ${topic} accurately to the given case`,
          `Ignoring given conditions and rules of ${topic}`,
          `Applying a formula from an unrelated subject without checking validity`,
          `Guessing without reading the problem statement`
        ],
        ans: 0,
        exp: `Questions on ${topic} test whether you can apply its core definition and rules correctly.`
      },
      {
        q: `When studying ${topic} in ${subj}, why is breaking a problem into smaller steps helpful?`,
        opts: [
          `It keeps intermediate values and rules organized and reduces mistakes in ${topic}`,
          `It makes simple problems longer for no reason`,
          `It removes the need to check units or conditions`,
          `It changes the final answer every time`
        ],
        ans: 0,
        exp: `Step-by-step reasoning makes errors in ${topic} easier to spot and avoid.`
      },
      {
        q: `Which statement best describes how to verify an answer for a question on ${topic}?`,
        opts: [
          `Re-check the step against the rule/condition of ${topic} and confirm units or meaning`,
          `Assume the first option is always correct`,
          `Skip checking negative signs or constraints`,
          `Pick the longest option`
        ],
        ans: 0,
        exp: `Verifying against the rules and constraints of ${topic} ensures accuracy.`
      },
      {
        q: `How does ${topic} connect to broader concepts in ${subj}?`,
        opts: [
          `It builds foundational skills/knowledge used in more advanced ${subj} topics`,
          `It has no connection to any other concept in ${subj}`,
          `It only applies to one isolated example`,
          `It replaces basic arithmetic or reading skills`
        ],
        ans: 0,
        exp: `Mastering ${topic} supports later topics across ${subj}.`
      },
      {
        q: `What is a common error students make when answering questions on ${topic}?`,
        opts: [
          `Overlooking key wording, signs, or conditions specific to ${topic}`,
          `Reading the question carefully before selecting an choice`,
          `Checking intermediate steps`,
          `Reviewing the explanation after a practice attempt`
        ],
        ans: 0,
        exp: `Careful reading of conditions and signs prevents common mistakes in ${topic}.`
      },
      {
        q: `In ${subj}, if two choices look similar on a ${topic} question, how should you decide?`,
        opts: [
          `Compare each choice directly against the exact rule or definition of ${topic}`,
          `Choose at random`,
          `Eliminate the right answer first`,
          `Ignore the question's specific requirement`
        ],
        ans: 0,
        exp: `Matching each option against the exact rule of ${topic} distinguishes the right answer from distractors.`
      },
      {
        q: `Why is practicing varied examples of ${topic} important before an assessment?`,
        opts: [
          `It helps recognize how ${topic} appears in different question formats`,
          `It guarantees memorizing only one exact number`,
          `It makes reading questions unnecessary`,
          `It changes ${sLower} rules`
        ],
        ans: 0,
        exp: `Practicing varied examples of ${topic} builds flexibility across different question styles.`
      },
      {
        q: `Which habit improves retention when revising ${topic} in ${subj}?`,
        opts: [
          `Summarizing key rules of ${topic} in your own words and testing yourself`,
          `Rereading passively without recalling key points`,
          `Skipping explanations for missed questions`,
          `Studying only when distracted`
        ],
        ans: 0,
        exp: `Active recall and concise summaries strengthen memory of ${topic}.`
      }
    ];

    const pool = [...specificBank, ...generalTopicBank];
    const output = [];

    const normalizedExisting = Array.isArray(existingQuestions) ? existingQuestions : [];
    normalizedExisting.forEach((item, idx) => {
      if (output.length < TARGET_QUESTIONS && item && item.question) {
        output.push({
          id: item.id || `q_${idx + 1}`,
          question: item.question,
          options: Array.isArray(item.options) && item.options.length === 4
            ? item.options
            : ['Option A', 'Option B', 'Option C', 'Option D'],
          correctAnswer: typeof item.correctAnswer === 'number' ? item.correctAnswer : 0,
          explanation: item.explanation || `Concept review for ${topic} (${subj}).`
        });
      }
    });

    let cursor = 0;
    while (output.length < TARGET_QUESTIONS) {
      const entry = pool[cursor % pool.length];
      const cycle = Math.floor(cursor / pool.length);
      const qNum = output.length + 1;
      const suffix = cycle > 0 ? ` (Practice #${qNum})` : '';
      output.push({
        id: `q_${qNum}`,
        question: `${entry.q}${suffix}`,
        options: [...entry.opts],
        correctAnswer: entry.ans,
        explanation: entry.exp
      });
      cursor++;
    }

    return output;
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

  function upgradeAllQuizzesTo20() {
    if (typeof StorageService === 'undefined') return;
    const data = StorageService.getData();
    if (!data || !Array.isArray(data.quizzes)) return;

    let changed = false;
    data.quizzes = data.quizzes.map((q) => {
      const lenBefore = Array.isArray(q.questions) ? q.questions.length : 0;
      const upgraded = ensureQuizHas20(q);
      const lenAfter = Array.isArray(upgraded.questions) ? upgraded.questions.length : 0;
      if (lenAfter !== lenBefore) changed = true;
      return upgraded;
    });

    if (changed) {
      StorageService.saveData(data);
    }
  }

  function patchStorageGetters() {
    if (typeof StorageService === 'undefined') return;

    if (typeof StorageService.getQuizById === 'function' && !StorageService._quiz20WrappedById) {
      const origGetQuizById = StorageService.getQuizById.bind(StorageService);
      StorageService.getQuizById = function (id) {
        const quiz = origGetQuizById(id);
        return ensureQuizHas20(quiz);
      };
      StorageService._quiz20WrappedById = true;
    }

    if (typeof StorageService.getQuizzes === 'function' && !StorageService._quiz20WrappedAll) {
      const origGetQuizzes = StorageService.getQuizzes.bind(StorageService);
      StorageService.getQuizzes = function () {
        const list = origGetQuizzes();
        return Array.isArray(list) ? list.map(ensureQuizHas20) : list;
      };
      StorageService._quiz20WrappedAll = true;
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
        const merged = ensureQuizHas20({
          ...res.quiz,
          subject: res.quiz.subject || cleanSubject,
          standard: res.quiz.standard || cleanStandard,
          title: res.quiz.title || `${cleanTopic} (${cleanSubject} - 20Q)`
        });
        return merged;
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

  patchStorageGetters();
  upgradeAllQuizzesTo20();

  document.addEventListener('DOMContentLoaded', () => {
    patchStorageGetters();
    upgradeAllQuizzesTo20();
  });
})();