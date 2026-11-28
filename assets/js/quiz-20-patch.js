(function () {
  const TARGET_QUESTIONS = 20;

  function cleanTopicName(subject, title) {
    const raw = (title || subject || 'Core Concepts')
      .replace(/Mastery Quiz|Challenge|Assessment|Quiz|\(20Q\)/gi, '')
      .replace(/\(Class\s*\d+\)/gi, '')
      .trim();
    return raw || subject || 'Core Concepts';
  }

  function buildSubjectTopicQuestions(subject, topic, existingQuestions = []) {
    const subj = (subject || 'General').trim();
    const subjLower = subj.toLowerCase();
    const top = cleanTopicName(subj, topic);
    const topLower = top.toLowerCase();

    const bank = [];

    if (subjLower.includes('math')) {
      bank.push(
        {
          q: `In ${top} (${subj}), if an expression or equation is simplified step-by-step, which operation preserves equality on both sides?`,
          opts: [
            `Adding or subtracting the same non-zero quantity to both sides`,
            `Multiplying only one side by a number`,
            `Dropping negative signs during transposition`,
            `Dividing only the constant term`
          ],
          ans: 0,
          exp: `Performing identical valid operations on both sides keeps the mathematical relationship equivalent in ${top}.`
        },
        {
          q: `When solving word problems on ${top}, what is the most reliable first step?`,
          opts: [
            `Guessing an answer from the choices`,
            `Defining the unknown variable(s) and writing an equation/expression for ${top}`,
            `Ignoring constraints in the problem statement`,
            `Converting all numbers into percentages regardless of context`
          ],
          ans: 1,
          exp: `Translating the ${top} condition into a clear mathematical expression sets up an accurate solution.`
        },
        {
          q: `In ${top}, why is checking your final value by substituting back into the original problem important?`,
          opts: [
            `It verifies arithmetic and sign accuracy for ${top}`,
            `It changes the degree of the equation`,
            `It removes the need for units or fractions`,
            `It makes every value an integer`
          ],
          ans: 0,
          exp: `Substitution confirms that the value satisfies the exact condition of ${top}.`
        },
        {
          q: `Which mistake most commonly causes errors in ${top} questions?`,
          opts: [
            `Simplifying like terms carefully`,
            `Sign errors when moving terms across '=' or combining fractions/angles`,
            `Writing steps neatly in order`,
            `Checking whether the answer is reasonable`
          ],
          ans: 1,
          exp: `Sign and rule errors during manipulation are the most frequent pitfall in ${top}.`
        }
      );
    } else if (subjLower.includes('science')) {
      bank.push(
        {
          q: `In ${top} (${subj}), which scientific principle or observation best explains how the phenomenon behaves?`,
          opts: [
            `Observable physical/biological laws governing ${top} under stated conditions`,
            `Arbitrary changes with no repeatable cause`,
            `Violation of conservation and structural rules`,
            `Behavior independent of medium, structure, or interacting factors`
          ],
          ans: 0,
          exp: `Scientific concepts like ${top} follow repeatable laws and observable mechanisms.`
        },
        {
          q: `In an experiment or lab observation related to ${top}, why are controlled variables essential?`,
          opts: [
            `They ensure changes in the result come from the factor being tested in ${top}`,
            `They prevent anyone from recording measurements`,
            `They replace the need for a hypothesis`,
            `They make all readings identical automatically`
          ],
          ans: 0,
          exp: `Controlling other variables isolates the true effect of ${top}.`
        },
        {
          q: `How does understanding structure or properties help in ${top}?`,
          opts: [
            `Structure and properties directly determine function and behavior in ${top}`,
            `Structure never relates to function in ${subj}`,
            `Properties only matter in theory, never in observation`,
            `They only apply when temperature is zero`
          ],
          ans: 0,
          exp: `In ${subj}, functional behavior in ${top} is closely tied to underlying structure and properties.`
        },
        {
          q: `Which real-world example is most directly connected to ${top}?`,
          opts: [
            `A practical situation demonstrating the rules or processes of ${top}`,
            `An unrelated topic with no link to ${top}`,
            `A fictional rule outside ${subj}`,
            `An unverified rumor without evidence`
          ],
          ans: 0,
          exp: `Connecting ${top} to real-world examples reinforces conceptual understanding.`
        }
      );
    } else if (subjLower.includes('english')) {
      bank.push(
        {
          q: `In ${top} (${subj}), which choice demonstrates the clearest and most grammatically accurate usage?`,
          opts: [
            `A sentence that follows the standard rule for ${top} with matching tense and agreement`,
            `A fragment missing a finite verb with mismatched number`,
            `A sentence with contradictory tense markers for no reason`,
            `Random punctuation inserted mid-phrase`
          ],
          ans: 0,
          exp: `Proper application of ${top} keeps grammar, agreement, and meaning clear.`
        },
        {
          q: `When applying ${top} to rewrite or analyze a sentence, what should you check first?`,
          opts: [
            `The subject, verb/action, and intended meaning required by ${top}`,
            `Only the length of the longest word`,
            `Whether every word starts with the same letter`,
            `Removing punctuation marks completely`
          ],
          ans: 0,
          exp: `Identifying the core grammatical roles ensures ${top} preserves the original meaning.`
        },
        {
          q: `Why does mastering ${top} improve writing and reading comprehension in ${subj}?`,
          opts: [
            `It clarifies emphasis, structure, and relationships between ideas in ${top}`,
            `It forces writers to use obscure jargon`,
            `It eliminates sentence structure`,
            `It applies only to poetry`
          ],
          ans: 0,
          exp: `Using ${top} accurately makes sentences clearer and more effective.`
        },
        {
          q: `Which error should you avoid when working with ${top}?`,
          opts: [
            `Matching subject number/person and keeping consistent structure`,
            `Altering the intended meaning or breaking subject-verb agreement during ${top}`,
            `Reading the full sentence before choosing an answer`,
            `Checking context clues around the blank`
          ],
          ans: 1,
          exp: `Changing intended meaning or breaking agreement is a common pitfall in ${top}.`
        }
      );
    } else {
      bank.push(
        {
          q: `In ${top} (${subj}), what is a key factor to consider when analyzing its impact or importance?`,
          opts: [
            `How ${top} interacts with people, environment, resources, or historical context`,
            `Treating ${top} in complete isolation from society`,
            `Ignoring cause-and-effect relationships`,
            `Assuming conditions never change over time`
          ],
          ans: 0,
          exp: `${subj} topics like ${top} are best understood through context, cause, and impact.`
        },
        {
          q: `Why is sustainable or balanced management relevant to ${top} in ${subj}?`,
          opts: [
            `It balances present needs with long-term availability and stability in ${top}`,
            `It encourages exhausting limited resources immediately`,
            `It ignores future consequences`,
            `It applies only to a single day`
          ],
          ans: 0,
          exp: `Balanced management supports long-term continuity in ${top}.`
        },
        {
          q: `When studying ${top}, how do maps, timelines, data, or real cases help?`,
          opts: [
            `They show patterns, distribution, and real outcomes connected to ${top}`,
            `They replace factual evidence with guesswork`,
            `They hide regional differences`,
            `They make every event happen simultaneously`
          ],
          ans: 0,
          exp: `Evidence and examples clarify how ${top} operates in practice.`
        },
        {
          q: `Which approach best answers analytical questions on ${top}?`,
          opts: [
            `Identifying the core issue, relevant facts, and consequence of ${top}`,
            `Picking an extreme statement without checking facts`,
            `Confusing unrelated chapters`,
            `Skipping the question's main focus`
          ],
          ans: 0,
          exp: `Focusing on core facts and consequences leads to accurate answers on ${top}.`
        }
      );
    }

    const combined = existingQuestions.map((item, idx) => ({
      id: item.id || `q_${idx + 1}`,
      question: item.question || `Question ${idx + 1} on ${top} (${subj})`,
      options: Array.isArray(item.options) && item.options.length === 4
        ? item.options
        : ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswer: typeof item.correctAnswer === 'number' ? item.correctAnswer : 0,
      explanation: item.explanation || `Focus on ${top} within ${subj}.`
    }));

    let i = combined.length;
    while (combined.length < TARGET_QUESTIONS) {
      const item = bank[i % bank.length];
      const round = Math.floor(i / bank.length) + 1;
      combined.push({
        id: `q_${subjLower.replace(/[^a-z0-9]/g, '')}_${i + 1}`,
        question: `Q${combined.length + 1} [${subj} — ${top}, Set ${round}]: ${item.q}`,
        options: item.options,
        correctAnswer: item.ans,
        explanation: item.exp
      });
      i++;
    }

    return combined;
  }

  function upgradeAllQuizzesTo20() {
    if (typeof StorageService === 'undefined') return;
    const data = StorageService.getData();
    if (!data || !Array.isArray(data.quizzes)) return;

    let changed = false;
    data.quizzes = data.quizzes.map((quiz) => {
      const currentQs = Array.isArray(quiz.questions) ? quiz.questions : [];
      if (currentQs.length < TARGET_QUESTIONS) {
        changed = true;
        const subject = quiz.subject || 'General';
        const topic = cleanTopicName(subject, quiz.title);
        return {
          ...quiz,
          durationSeconds: Math.max(quiz.durationSeconds || 0, 1200),
          xpReward: Math.max(quiz.xpReward || 0, 200),
          questions: buildSubjectTopicQuestions(subject, topic, currentQs)
        };
      }
      return quiz;
    });

    if (changed) {
      StorageService.saveData(data);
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
      if (res.success && res.quiz && Array.isArray(res.quiz.questions) && res.quiz.questions.length > 0) {
        res.quiz.questions = buildSubjectTopicQuestions(cleanSubject, cleanTopic, res.quiz.questions);
        return res.quiz;
      }
    } catch (err) {
      console.warn('Using subject/topic question bank fallback:', err);
    }

    return {
      id: `topic_quiz_${Date.now()}`,
      title: `${cleanTopic} (${cleanSubject} - 20Q)`,
      subject: cleanSubject,
      standard: cleanStandard,
      durationSeconds: 1200,
      xpReward: 200,
      questions: buildSubjectTopicQuestions(cleanSubject, cleanTopic, [])
    };
  }

  window.LeFunQuiz20 = {
    upgradeAllQuizzesTo20,
    generateAI20Quiz
  };

  document.addEventListener('DOMContentLoaded', () => {
    upgradeAllQuizzesTo20();
  });
})();