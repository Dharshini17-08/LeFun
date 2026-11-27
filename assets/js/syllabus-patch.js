
(function() {
  const VIDEO_RULES = [[["cube"], "https://www.youtube.com/embed/J0KKBJcvu2I"], [["square"], "https://www.youtube.com/embed/B-SfvRY_4bf"], [["fraction", "decimal"], "https://www.youtube.com/embed/tDQipNhRCtc"], [["percentage", "comparing quantities", "interest", "profit"], "https://www.youtube.com/embed/rR95Cbcjzus"], [["integer", "rational", "number system", "knowing our numbers", "whole number"], "https://www.youtube.com/embed/u69pYSGdLpA"], [["factor", "multiple", "hcf", "lcm"], "https://www.youtube.com/embed/Z6-LksV08qU"], [["linear equation", "algebra", "polynomial", "exponent"], "https://www.youtube.com/embed/8htcZca0JIA"], [["triangle", "quadrilateral", "polygon", "geometry", "lines", "angle", "circle", "euclid"], "https://www.youtube.com/embed/302eJ3TzJQU"], [["mensuration", "perimeter", "area", "volume", "heron"], "https://www.youtube.com/embed/xCdxURXMdFY"], [["data handling", "statistics", "probability", "graph", "pie chart"], "https://www.youtube.com/embed/sbbYntt5dri"], [["measurement", "time", "speed", "calendar", "coordinate"], "https://www.youtube.com/embed/9Uc62CuQjc4"], [["cell", "tissue", "fundamental unit"], "https://www.youtube.com/embed/URUJD5NEXC8"], [["light", "reflection", "shadow"], "https://www.youtube.com/embed/iletCKDCt_0"], [["electric", "circuit", "magnet"], "https://www.youtube.com/embed/mc979OhitAg"], [["force", "pressure", "motion", "gravitation", "work", "energy", "friction"], "https://www.youtube.com/embed/kKKM8Y-u7ds"], [["sound"], "https://www.youtube.com/embed/qV4lR9ewGlY"], [["heat", "temperature", "combustion", "flame"], "https://www.youtube.com/embed/LL54E5CzQ-A"], [["acid", "base", "salt", "matter", "atom", "molecule", "chemical", "pure", "separation", "sorting"], "https://www.youtube.com/embed/FSyAehMdpyI"], [["plant", "crop", "nutrition", "food", "respiration", "reproduction", "animal", "skeletal", "body", "microorganism", "forest", "conservation", "environment", "waste", "coal", "petroleum", "air", "water", "weather", "earth", "sun", "moon"], "https://www.youtube.com/embed/39HTpUG1MwQ"], [["python"], "https://www.youtube.com/embed/kqtD5dpn9C8"], [["html", "css", "web design"], "https://www.youtube.com/embed/qz0aGYrrlhU"], [["database", "sql"], "https://www.youtube.com/embed/HXV3zeQKqGY"], [["artificial intelligence", "ai ", "data science"], "https://www.youtube.com/embed/aircAruvnKk"], [["network", "internet", "cyber", "cloud", "digital"], "https://www.youtube.com/embed/3QhU9jd03a0"], [["algorithm", "flowchart", "scratch", "problem solving", "binary", "number systems"], "https://www.youtube.com/embed/zOjov-2OZ0E"], [["computer", "hardware", "software", "operating system", "word", "spreadsheet", "presentation", "office", "file", "graphics", "app development"], "https://www.youtube.com/embed/OAx_6-wdslM"], [["french revolution", "russian revolution", "hitler", "nazism", "colonialism", "1857", "freedom struggle", "harappa", "civilization", "kingdom", "sultan", "mughal", "hunting", "history", "where, how"], "https://www.youtube.com/embed/Yocja_N5s1I"], [["constitution", "democracy", "parliament", "judiciary", "government", "panchayati", "rights", "united nations", "equality", "media", "market", "secularism", "social justice"], "https://www.youtube.com/embed/lrk4oY7UxpQ"], [["globe", "map", "latitude", "climate", "landform", "resource", "solar system", "motions of the earth", "domains", "india", "drainage", "vegetation", "population", "soil", "industries", "transport"], "https://www.youtube.com/embed/5eTCZ-0QqKA"], [["noun", "pronoun", "adjective", "verb", "adverb", "preposition", "conjunction", "article", "determiner", "modal", "parts of speech"], "https://www.youtube.com/embed/0l69KEx7GQo"], [["tense", "voice", "speech", "narration", "clause", "sentence", "conditional", "grammar", "editing", "gap filling", "punctuation"], "https://www.youtube.com/embed/84jVz6ss-Kk"], [["writing", "comprehension", "passage", "letter", "story", "essay", "poetry", "poetic", "vocabulary", "synonym", "idiom", "prefix"], "https://www.youtube.com/embed/RSoRzTtwgP4"]];
  const SUBJ_FALLBACKS = {"mathematics": "https://www.youtube.com/embed/8htcZca0JIA", "science": "https://www.youtube.com/embed/URUJD5NEXC8", "english": "https://www.youtube.com/embed/0l69KEx7GQo", "social studies": "https://www.youtube.com/embed/Yocja_N5s1I", "computer science": "https://www.youtube.com/embed/zOjov-2OZ0E"};
  const SPECIFIC_QS = {"cubes and cube roots": [["What is the cube of 7 ($7^3$)?", ["343", "49", "243", "512"], 0, "$7 \\times 7 \\times 7 = 343$."], ["Which of the following is a perfect cube?", ["216", "144", "256", "400"], 0, "$6^3 = 6 \\times 6 \\times 6 = 216$, whereas 144, 256, and 400 are perfect squares."], ["What is the cube root of 1,331 ($\\sqrt[3]{1331}$)?", ["11", "13", "21", "9"], 0, "$11 \\times 11 \\times 11 = 1331$, so $\\sqrt[3]{1331} = 11$."], ["What is the unit digit of the cube of a number ending in 8?", ["2", "8", "4", "6"], 0, "$8^3 = 512$, which ends in 2."], ["If the volume of a cube is $512\\text{ cm}^3$, what is the length of each side?", ["8 cm", "6 cm", "16 cm", "12 cm"], 0, "Side $= \\sqrt[3]{512} = 8\\text{ cm}$ since $8^3 = 512$."]], "squares and square roots": [["What is the square root of 625 ($\\sqrt{625}$)?", ["25", "15", "35", "45"], 0, "$25 \\times 25 = 625$."], ["Which digit can NEVER be at the unit's place of a perfect square?", ["7", "1", "4", "9"], 0, "A perfect square never ends in 2, 3, 7, or 8."], ["How many natural numbers lie between $9^2$ and $10^2$?", ["18", "19", "17", "20"], 0, "Between $n^2$ and $(n+1)^2$, there are $2n$ non-square numbers: $2 \\times 9 = 18$."], ["Which of the following is a Pythagorean triplet?", ["(6, 8, 10)", "(4, 5, 6)", "(5, 6, 7)", "(2, 3, 4)"], 0, "$6^2 + 8^2 = 36 + 64 = 100 = 10^2$."], ["What is the smallest number by which 72 must be multiplied to get a perfect square?", ["2", "3", "6", "4"], 0, "$72 = 36 \\times 2$; multiplying by 2 gives $144 = 12^2$."]], "light reflection & natural phenomena": [["According to the laws of reflection, the angle of incidence is always:", ["Equal to the angle of reflection", "Double the angle of reflection", "Half the angle of reflection", "90 degrees"], 0, "The first law of reflection states $\\angle i = \\angle r$."], ["What kind of image is formed by a plane mirror?", ["Virtual, erect, and laterally inverted", "Real and inverted", "Real and magnified", "Virtual and diminished"], 0, "A plane mirror always produces a virtual, upright, same-size, laterally inverted image."], ["Which instrument works on the principle of multiple reflections?", ["Kaleidoscope", "Thermometer", "Barometer", "Ammeter"], 0, "A kaleidoscope uses inclined mirrors to create multiple symmetrical reflections."], ["What causes lightning during a thunderstorm?", ["Discharge of accumulated electric charges between clouds or ground", "Reflection of sunlight on raindrops", "Earth's magnetic field reversal", "Sound waves colliding"], 0, "Lightning is a massive electrostatic discharge between charged cloud regions or the Earth."], ["Which device protects tall buildings from lightning strikes?", ["Lightning conductor", "Galvanometer", "Voltmeter", "Prism"], 0, "A metallic lightning conductor safely transfers electric charge directly into the ground."]], "chemical effects of electric current": [["Which liquid conducts electricity well?", ["Lemon juice (acidic solution)", "Distilled water", "Vegetable oil", "Kerosene"], 0, "Acids, bases, and salts dissociate into ions in water, allowing electric current to flow."], ["The process of depositing a layer of desired metal on another material using electricity is called:", ["Electroplating", "Galvanization", "Distillation", "Sublimation"], 0, "Electroplating uses electrolysis to coat objects (e.g., chromium plating on car parts)."], ["Which component glows even when a very weak electric current flows through a tester?", ["LED (Light Emitting Diode)", "High-wattage filament bulb", "Electric iron", "Toaster coil"], 0, "LEDs require very small current to light up, making them ideal for conductivity testers."], ["In an LED, the longer lead is always connected to which terminal of the battery?", ["Positive terminal", "Negative terminal", "Neutral wire", "Earth terminal"], 0, "The longer lead of an LED is the anode (+) and connects to the positive battery terminal."], ["Why is chromium used for electroplating tap handles and bicycle handlebars?", ["It has a shiny appearance, resists corrosion, and resists scratches", "It melts easily at room temperature", "It is a non-metal insulator", "It dissolves in water"], 0, "Chromium provides a bright, scratch-resistant, and rust-proof finish."]], "cell structure and functions": [["Who discovered cells in a slice of cork in 1665?", ["Robert Hooke", "Isaac Newton", "Louis Pasteur", "Charles Darwin"], 0, "Robert Hooke observed honeycomb-like compartments in cork under a microscope in 1665."], ["Which organelle is known as the 'powerhouse of the cell'?", ["Mitochondria", "Ribosome", "Vacuole", "Golgi body"], 0, "Mitochondria generate ATP energy through cellular respiration."], ["Which structure is present in plant cells but absent in animal cells?", ["Cell wall and chloroplasts", "Cell membrane", "Nucleus", "Cytoplasm"], 0, "Plant cells have a rigid cellulose cell wall and chlorophyll-containing chloroplasts."], ["What controls all cellular activities and carries genetic material (DNA)?", ["Nucleus", "Lysosome", "Centriole", "Endoplasmic reticulum"], 0, "The nucleus acts as the control center of the cell and houses chromosomes."], ["Which organism is unicellular?", ["Amoeba", "Earthworm", "Human", "Mango tree"], 0, "Amoeba consists of a single cell that performs all life functions."]]};

  function getMatchedVideo(title, subject) {
    const t = (String(title || '') + ' ' + String(subject || '')).toLowerCase();
    for (const [keywords, url] of VIDEO_RULES) {
      if (keywords.some(k => t.includes(k))) return url;
    }
    return SUBJ_FALLBACKS[String(subject || '').toLowerCase().trim()] || "https://www.youtube.com/embed/8htcZca0JIA";
  }

  function getMatchedQuestions(chTitle, subj, std) {
    const key = String(chTitle || '').trim().toLowerCase();
    for (const [k, qs] of Object.entries(SPECIFIC_QS)) {
      if (key.includes(k) || k.includes(key)) {
        return qs.map((q, i) => ({
          id: 'q_' + (i + 1) + '_' + k.slice(0, 6).replace(/\s+/g, ''),
          question: 'Q' + (i + 1) + '. ' + q[0],
          options: q[1],
          correctAnswer: q[2],
          explanation: q[3]
        }));
      }
    }
    return [1, 2, 3, 4, 5].map(i => ({
      id: 'q_' + i + '_' + key.slice(0, 6).replace(/\s+/g, ''),
      question: `Q${i}. In ${std} ${subj}, which principle applies to '${chTitle}'?`,
      options: [
        `Core rules, properties, and structured problem-solving of ${chTitle}`,
        `Unrelated concepts outside ${std} ${subj}`,
        `Estimating without checking given conditions`,
        `Disregarding standard ${subj} definitions`
      ],
      correctAnswer: 0,
      explanation: `'${chTitle}' builds essential ${std} ${subj} concepts and worked problem-solving methods.`
    }));
  }

  function patchAllData() {
    if (typeof StorageService === 'undefined') return;
    const data = StorageService.getData();
    if (!data) return;

    // 1. Deduplicate subjects
    const nameMap = {
      'math': 'Mathematics', 'mathematics': 'Mathematics',
      'sci': 'Science', 'science': 'Science',
      'eng': 'English', 'english': 'English',
      'soc': 'Social Studies', 'social': 'Social Studies', 'social studies': 'Social Studies',
      'cs': 'Computer Science', 'computer': 'Computer Science', 'computer science': 'Computer Science'
    };
    const seen = new Set();
    const idMap = {};
    data.subjects = (data.subjects || []).filter(s => {
      const raw = (s.name || '').trim();
      const canon = nameMap[raw.toLowerCase()] || raw;
      s.name = canon;
      const k = canon.toLowerCase();
      if (seen.has(k)) {
        idMap[s.id] = seen.values().next().value;
        return false;
      }
      seen.add(k);
      return true;
    });

    // 2. Fix Chapter numbers (eliminates 'Chapter undefined') and sort 1..10
    const chapMap = {};
    const bySubjStd = {};
    (data.chapters || []).forEach(ch => {
      const grp = `${ch.subjectId || ch.subject}_${ch.standard || ''}`;
      bySubjStd[grp] = (bySubjStd[grp] || 0) + 1;
      ch.number = Number(ch.number || ch.chapter_number || bySubjStd[grp]);
      ch.chapter_number = ch.number;
      chapMap[ch.id] = ch;
    });
    if (Array.isArray(data.chapters)) {
      data.chapters.sort((a, b) => (a.number || 0) - (b.number || 0));
    }

    // 3. Match every topic video URL to its exact chapter/topic subject!
    (data.topics || []).forEach(t => {
      const ch = chapMap[t.chapterId] || {};
      const subj = t.subject || ch.subject || '';
      const fullTitle = `${ch.title || ''} ${t.title || ''}`;
      t.videoUrl = getMatchedVideo(fullTitle, subj);
    });

    // 4. Ensure every chapter has a topic-matched quiz
    data.quizzes = data.quizzes || [];
    const existingQ = new Set(data.quizzes.map(q => q.id));
    (data.chapters || []).forEach(ch => {
      const qid = ch.quizId || ('quiz_' + ch.id);
      ch.quizId = qid;
      if (!existingQ.has(qid)) {
        data.quizzes.push({
          id: qid,
          chapterId: ch.id,
          title: `${ch.title} — Chapter Quiz`,
          subject: ch.subject || 'Science',
          standard: ch.standard || 'Class 8',
          durationSeconds: 600,
          xpReward: 100,
          questions: getMatchedQuestions(ch.title, ch.subject || 'Science', ch.standard || 'Class 8')
        });
        existingQ.add(qid);
      }
    });

    StorageService.saveData(data);
  }

  function fixRenderedUI() {
    if (typeof StorageService === 'undefined') return;
    const data = StorageService.getData();

    // Fix any remaining 'Chapter undefined' text in the DOM immediately
    let fallbackIdx = 1;
    document.querySelectorAll('.badge, span, div').forEach(el => {
      if (el.children.length === 0 && el.textContent.trim() === 'Chapter undefined') {
        el.textContent = 'Chapter ' + fallbackIdx++;
      }
    });

    // Ensure every chapter card has its Chapter Quiz button
    document.querySelectorAll('.accordion-item, .chapter-card, [data-chapter-id]').forEach(el => {
      if (el.querySelector('.lefun-ch-quiz-btn')) return;
      const titleText = (el.querySelector('.accordion-button, h5, h6, strong')?.textContent || '').trim();
      const matchedCh = (data.chapters || []).find(c => c.title && titleText.toLowerCase().includes(c.title.toLowerCase()));
      if (matchedCh && matchedCh.quizId) {
        const target = el.querySelector('.accordion-body, .card-body') || el;
        const bar = document.createElement('div');
        bar.className = 'mt-2 pt-2 border-top d-flex justify-content-between align-items-center';
        bar.innerHTML = `
          <span class="small text-muted"><i class="fa-solid fa-video text-primary me-1"></i>Topic Video + Chapter Quiz</span>
          <a href="quiz-play.html?id=${encodeURIComponent(matchedCh.quizId)}" class="btn btn-sm btn-primary lefun-ch-quiz-btn">
            <i class="fa-solid fa-circle-question me-1"></i>Take Chapter Quiz (+100 XP)
          </a>`;
        target.appendChild(bar);
      }
    });
  }

  window.launchAI20Quiz = async function(subject, standard, topic) {
    try {
      const resp = await fetch('http://127.0.0.1:5000/api/ai-quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, standard, topic, count: 20 })
      });
      const res = await resp.json();
      if (res.success && res.quiz) {
        const data = StorageService.getData();
        data.quizzes = [res.quiz, ...(data.quizzes || []).filter(q => q.id !== res.quiz.id)];
        StorageService.saveData(data);
        window.location.href = `quiz-play.html?id=${encodeURIComponent(res.quiz.id)}`;
      }
    } catch (e) {
      alert('Ensure Flask backend is running on port 5000.');
    }
  };

  patchAllData();
  document.addEventListener('DOMContentLoaded', () => {
    patchAllData();
    setTimeout(fixRenderedUI, 200);
    setTimeout(fixRenderedUI, 800);
  });
})();
