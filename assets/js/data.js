/**
 * LeFun Learning Platform - Default Prepopulated Dataset
 * Initial seed data for LocalStorage persistence
 */

const DEFAULT_DATA = {
  users: [
    {
      id: "usr_student_1",
      username: "alex",
      email: "alex@lefun.edu",
      password: "password123",
      role: "student",
      fullName: "Alex Morgan",
      school: "Green Valley Public School",
      standard: "Class 8",
      parentMobile: "+91 98765 43210",
      avatar: "../assets/images/avatar-student.svg",
      xp: 1250,
      streak: 5,
      lastActiveDate: new Date().toISOString().split("T")[0],
      badges: ["streak_master", "math_wizard", "quiz_champion", "first_lesson", "science_pro", "speed_star", "night_owl", "olympiad_hero"],
      completedActivities: ["topic_math_1", "topic_math_2", "quiz_math_1", "topic_sci_1", "quiz_sci_1"],
      quizHistory: [
        { quizId: "quiz_math_1", title: "Linear Equations Quiz", score: 90, total: 100, date: "2026-10-30", passed: true, xpEarned: 150 },
        { quizId: "quiz_sci_1", title: "Light and Reflection Quiz", score: 100, total: 100, date: "2026-10-31", passed: true, xpEarned: 200 }
      ]
    },
    {
      id: "usr_parent_1",
      username: "robert",
      email: "robert.morgan@example.com",
      password: "password123",
      role: "parent",
      fullName: "Robert Morgan",
      mobile: "+91 98765 43210",
      avatar: "../assets/images/avatar-parent.svg",
      linkedStudentUsername: "alex",
      notificationsCount: 3
    },
    {
      id: "usr_contributor_1",
      username: "neha",
      email: "neha.educator@lefun.edu",
      password: "password123",
      role: "contributor",
      fullName: "Dr. Neha Sharma",
      mobile: "+91 98451 23456",
      qualification: "Ph.D. in Physics, Senior Science Educator",
      avatar: "../assets/images/avatar-contributor.svg",
      totalUploads: 14,
      approvedUploads: 12,
      pendingUploads: 2,
      totalViews: 4850,
      rating: 4.9
    },
    {
      id: "usr_admin_1",
      username: "admin",
      email: "admin@lefun.edu",
      password: "admin123",
      role: "admin",
      fullName: "System Administrator",
      mobile: "+91 90000 00000",
      avatar: "../assets/images/avatar-admin.svg"
    }
  ],

  badges: [
    { id: "streak_master", name: "Streak Master", desc: "Maintained a 5-day continuous learning streak", icon: "../assets/images/badge-streak.svg", xpRequirement: 100 },
    { id: "math_wizard", name: "Math Wizard", desc: "Completed 5 mathematics algebra exercises", icon: "../assets/images/badge-math.svg", xpRequirement: 250 },
    { id: "science_pro", name: "Science Pro", desc: "Achieved full marks in Physics & Chemistry quizzes", icon: "../assets/images/badge-science.svg", xpRequirement: 400 },
    { id: "quiz_champion", name: "Quiz Champion", desc: "Scored 100% in 3 multiple-choice quizzes", icon: "../assets/images/badge-quiz.svg", xpRequirement: 500 },
    { id: "speed_star", name: "Speedster", desc: "Answered all quiz questions in record time", icon: "../assets/images/badge-speed.svg", xpRequirement: 300 },
    { id: "olympiad_hero", name: "Olympiad Hero", desc: "Registered and competed in Inter-School Olympiad", icon: "../assets/images/badge-champion.svg", xpRequirement: 600 },
    { id: "first_lesson", name: "Curious Learner", desc: "Completed your first educational video lesson", icon: "../assets/images/badge-streak.svg", xpRequirement: 50 },
    { id: "night_owl", name: "Focus Master", desc: "Completed a comprehensive 45-minute study session", icon: "../assets/images/badge-quiz.svg", xpRequirement: 200 }
  ],

  subjects: [
    {
      id: "sub_math",
      name: "Mathematics",
      code: "MATH-08",
      standard: "Class 8",
      iconClass: "fa-solid fa-calculator",
      colorType: "math",
      totalChapters: 12,
      completedChapters: 8,
      progress: 68,
      chapters: [
        {
          id: "chap_math_1",
          title: "Linear Equations in One and Two Variables",
          order: 1,
          description: "Understanding algebraic variables, graphical representations and linear problem solving.",
          topics: [
            {
              id: "topic_math_1",
              title: "Introduction to Linear Expressions & Equations",
              duration: "12 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/l3XzepN03KQ",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "A linear equation is an algebraic equation where each term has an exponent of 1. When graphed, it produces a straight line. Standard form: ax + b = c.",
              xpAward: 50,
              quizId: "quiz_math_1"
            },
            {
              id: "topic_math_2",
              title: "Solving Equations with Variables on Both Sides",
              duration: "15 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/l3XzepN03KQ",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "Step 1: Simplify both sides. Step 2: Use inverse operations to collect variables on one side and constants on the other. Step 3: Solve for the variable.",
              xpAward: 50,
              quizId: "quiz_math_1"
            },
            {
              id: "topic_math_3",
              title: "Real World Word Problems on Linear Equations",
              duration: "18 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/l3XzepN03KQ",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "Translating verbal statements into mathematical symbols: Let unknown quantity be x. Formulate balance equations.",
              xpAward: 60,
              quizId: "quiz_math_1"
            }
          ]
        },
        {
          id: "chap_math_2",
          title: "Understanding Quadrilaterals & Geometry",
          order: 2,
          description: "Properties of parallelograms, rhombuses, rectangles, and angles of convex polygons.",
          topics: [
            {
              id: "topic_math_4",
              title: "Angle Sum Property of Polygons",
              duration: "14 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/l3XzepN03KQ",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "The sum of interior angles of an n-sided polygon is given by (n - 2) * 180 degrees. Exterior angle sum is always 360 degrees.",
              xpAward: 50,
              quizId: "quiz_math_2"
            }
          ]
        }
      ]
    },
    {
      id: "sub_sci",
      name: "Science",
      code: "SCI-08",
      standard: "Class 8",
      iconClass: "fa-solid fa-flask-vial",
      colorType: "science",
      totalChapters: 14,
      completedChapters: 10,
      progress: 72,
      chapters: [
        {
          id: "chap_sci_1",
          title: "Light, Reflection and Refraction",
          order: 1,
          description: "Study how light rays reflect, spherical mirrors, lenses, and the human eye.",
          topics: [
            {
              id: "topic_sci_1",
              title: "Laws of Reflection & Plane Mirrors",
              duration: "14 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/vt-zX7zNcvc",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "1. The angle of incidence equals the angle of reflection (i = r). 2. The incident ray, normal, and reflected ray all lie in the same plane.",
              xpAward: 50,
              quizId: "quiz_sci_1"
            },
            {
              id: "topic_sci_2",
              title: "Spherical Mirrors: Concave and Convex",
              duration: "16 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/1sIWez9HAbA",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "Concave mirrors are converging mirrors used in car headlights and solar furnaces. Convex mirrors are diverging mirrors giving wide field of view.",
              xpAward: 60,
              quizId: "quiz_sci_1"
            }
          ]
        },
        {
          id: "chap_sci_2",
          title: "Cell Structure and Functions",
          order: 2,
          description: "Basic building blocks of life, plant vs animal cells, and cell organelles.",
          topics: [
            {
              id: "topic_sci_3",
              title: "Discovery of Cell & Cell Organelles",
              duration: "15 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/URUJD5NEXC8",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "Robert Hooke observed cells in cork in 1665. Mitochondria are the powerhouse of the cell, while nucleus is the control center.",
              xpAward: 50,
              quizId: "quiz_sci_2"
            }
          ]
        }
      ]
    },
    {
      id: "sub_eng",
      name: "English",
      code: "ENG-08",
      standard: "Class 8",
      iconClass: "fa-solid fa-book-open",
      colorType: "english",
      totalChapters: 10,
      completedChapters: 6,
      progress: 60,
      chapters: [
        {
          id: "chap_eng_1",
          title: "Grammar: Active and Passive Voice",
          order: 1,
          description: "Transform sentences while preserving tense, subject-verb agreement and tone.",
          topics: [
            {
              id: "topic_eng_1",
              title: "Rules of Voice Transformation",
              duration: "12 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/W1_IRU6zx9g",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "Active: Subject performs the action. Passive: Subject receives the action. Rule: Object + auxiliary verb + past participle (V3) + by + Subject.",
              xpAward: 50,
              quizId: "quiz_eng_1"
            }
          ]
        }
      ]
    },
    {
      id: "sub_soc",
      name: "Social Studies",
      code: "SOC-08",
      standard: "Class 8",
      iconClass: "fa-solid fa-earth-americas",
      colorType: "social",
      totalChapters: 11,
      completedChapters: 7,
      progress: 64,
      chapters: [
        {
          id: "chap_soc_1",
          title: "Resources and Sustainable Development",
          order: 1,
          description: "Classification of natural, human-made and human resources, conservation ethics.",
          topics: [
            {
              id: "topic_soc_1",
              title: "Types of Resources & Conservation",
              duration: "15 mins",
              videoUrl: "https://www.youtube-nocookie.com/embed/eA1pvh_g5F4",
              html5VideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
              notes: "Renewable vs non-renewable resources. Sustainable development means meeting present needs without compromising future generations.",
              xpAward: 50,
              quizId: "quiz_soc_1"
            }
          ]
        }
      ]
    }
  ],

  quizzes: [
    {
      id: "quiz_math_1",
      title: "Linear Equations Mastery Quiz",
      subject: "Mathematics",
      standard: "Class 8",
      durationSeconds: 300,
      xpReward: 100,
      questions: [
        {
          id: "q1",
          question: "If 3x + 5 = 20, what is the value of x?",
          options: ["3", "5", "7", "15"],
          correctAnswer: 1,
          explanation: "3x + 5 = 20 -> 3x = 15 -> x = 15 / 3 = 5."
        },
        {
          id: "q2",
          question: "Which of the following represents a linear equation in two variables?",
          options: ["2x² + 3y = 7", "4x + 5y = 20", "x³ - y = 12", "xy + 4 = 9"],
          correctAnswer: 1,
          explanation: "In a linear equation, the maximum degree of each variable is 1. Thus 4x + 5y = 20 is linear."
        },
        {
          id: "q3",
          question: "Solve: 5(x - 2) = 3x + 4. What is x?",
          options: ["4", "5", "7", "8"],
          correctAnswer: 2,
          explanation: "5x - 10 = 3x + 4 -> 5x - 3x = 4 + 10 -> 2x = 14 -> x = 7."
        },
        {
          id: "q4",
          question: "The sum of three consecutive multiples of 5 is 60. What is the smallest multiple?",
          options: ["10", "15", "20", "25"],
          correctAnswer: 1,
          explanation: "Let multiples be x, x+5, x+10. Sum = 3x + 15 = 60 -> 3x = 45 -> x = 15."
        }
      ]
    },
    {
      id: "quiz_sci_1",
      title: "Light and Reflection Challenge",
      subject: "Science",
      standard: "Class 8",
      durationSeconds: 240,
      xpReward: 100,
      questions: [
        {
          id: "sq1",
          question: "What is the angle of reflection if the angle of incidence is 45 degrees?",
          options: ["0 degrees", "45 degrees", "90 degrees", "180 degrees"],
          correctAnswer: 1,
          explanation: "According to the First Law of Reflection, angle of incidence equals angle of reflection (i = r)."
        },
        {
          id: "sq2",
          question: "Which type of mirror is primarily used as rear-view mirrors in vehicles?",
          options: ["Concave Mirror", "Plane Mirror", "Convex Mirror", "Cylindrical Mirror"],
          correctAnswer: 2,
          explanation: "Convex mirrors produce virtual, erect, and diminished images giving a wider field of view."
        },
        {
          id: "sq3",
          question: "The splitting of white light into its seven constituent colours is called:",
          options: ["Reflection", "Refraction", "Dispersion", "Absorption"],
          correctAnswer: 2,
          explanation: "Dispersion is the phenomenon of splitting white light into VIBGYOR when passing through a prism."
        },
        {
          id: "sq4",
          question: "The point through which rays parallel to the principal axis converge after reflection is the:",
          options: ["Center of Curvature", "Pole", "Principal Focus", "Radius of Curvature"],
          correctAnswer: 2,
          explanation: "Parallel rays converge at or appear to diverge from the Principal Focus (F)."
        }
      ]
    },
    {
      id: "quiz_eng_1",
      title: "Active and Passive Voice Assessment",
      subject: "English",
      standard: "Class 8",
      durationSeconds: 240,
      xpReward: 100,
      questions: [
        {
          id: "eq1",
          question: "Convert to Passive: 'The chef cooked a delicious meal.'",
          options: [
            "A delicious meal was cooked by the chef.",
            "A delicious meal is cooked by the chef.",
            "A delicious meal had been cooked by chef.",
            "The meal was cooking by delicious chef."
          ],
          correctAnswer: 0,
          explanation: "Simple past active becomes 'was + cooked (V3)' in passive voice."
        },
        {
          id: "eq2",
          question: "Identify the sentence written in Passive Voice:",
          options: [
            "The committee approved the new proposal.",
            "The painter finished the portrait yesterday.",
            "The homework was submitted by Alex on time.",
            "Birds build nests during spring."
          ],
          correctAnswer: 2,
          explanation: "'The homework was submitted by Alex' has the recipient of the action as the subject."
        }
      ]
    },
    {
      id: "quiz_soc_1",
      title: "Resources & Sustainable Growth Quiz",
      subject: "Social Studies",
      standard: "Class 8",
      durationSeconds: 240,
      xpReward: 100,
      questions: [
        {
          id: "soq1",
          question: "Which of the following is an example of an abiotic renewable resource?",
          options: ["Coal", "Solar Energy", "Forests", "Petroleum"],
          correctAnswer: 1,
          explanation: "Solar energy is non-living (abiotic) and perpetually inexhaustible (renewable)."
        },
        {
          id: "soq2",
          question: "Balancing the need to use resources and conserving them for the future is called:",
          options: ["Resource Depletion", "Sustainable Development", "Over-exploitation", "Economic Growth"],
          correctAnswer: 1,
          explanation: "Sustainable development ensures present needs are met without compromising future generations."
        }
      ]
    }
  ],

  leaderboard: [
    { rank: 1, name: "Diya Sharma", school: "Delhi Public School, R.K. Puram", xp: 2480, avatar: "../assets/images/avatar-student.svg", streak: 12 },
    { rank: 2, name: "Aarav Patel", school: "National Public School, Indiranagar", xp: 2190, avatar: "../assets/images/avatar-student.svg", streak: 9 },
    { rank: 3, name: "Sneha Reddy", school: "Bharatiya Vidya Bhavan", xp: 1940, avatar: "../assets/images/avatar-student.svg", streak: 8 },
    { rank: 4, name: "Rohan Varma", school: "The Heritage School", xp: 1720, avatar: "../assets/images/avatar-student.svg", streak: 7 },
    { rank: 5, name: "Alex Morgan", school: "Green Valley Public School", xp: 1250, avatar: "../assets/images/avatar-student.svg", streak: 5, isCurrentStudent: true },
    { rank: 6, name: "Kavya Menon", school: "St. Xavier's Collegiate School", xp: 1180, avatar: "../assets/images/avatar-student.svg", streak: 4 },
    { rank: 7, name: "Tanmay Deshmukh", school: "Bishop Cotton Boys' School", xp: 950, avatar: "../assets/images/avatar-student.svg", streak: 3 }
  ],

  schoolLeaderboard: [
    { rank: 1, school: "Delhi Public School, R.K. Puram", city: "New Delhi", totalXP: 38400, studentsCount: 142 },
    { rank: 2, school: "National Public School, Indiranagar", city: "Bengaluru", totalXP: 34120, studentsCount: 128 },
    { rank: 3, school: "Green Valley Public School", city: "Coimbatore", totalXP: 29850, studentsCount: 110, isCurrentSchool: true },
    { rank: 4, school: "Bharatiya Vidya Bhavan", city: "Chennai", totalXP: 26400, studentsCount: 95 },
    { rank: 5, school: "St. Xavier's Collegiate School", city: "Kolkata", totalXP: 22100, studentsCount: 88 }
  ],

  competitions: [
    {
      id: "comp_1",
      title: "All-India Science & Mathematics Olympiad 2026",
      organizer: "National Educational Council & LeFun",
      startDate: "2026-11-10T10:00:00",
      endDate: "2026-11-15T18:00:00",
      status: "Active",
      totalPrizes: "₹50,000 + Merit Certificates",
      registeredSchools: 48,
      registeredStudents: 1240,
      description: "Compete against thousands of bright minds across India in physics, chemistry, biology, and applied mathematics.",
      syllabus: "Class 8 & 9 Combined CBSE & ICSE core concepts",
      isRegistered: true,
      quizData: {
        durationSeconds: 600,
        questions: [
          {
            q: "If the radius of curvature of a spherical mirror is 30 cm, its focal length is:",
            options: ["15 cm", "30 cm", "60 cm", "7.5 cm"],
            ans: 0
          },
          {
            q: "The solution of equation (2x - 1) / 3 = (x + 2) / 2 is:",
            options: ["x = 5", "x = 8", "x = 7", "x = 4"],
            ans: 1
          },
          {
            q: "Which organelle is known as the suicide bags of the cell?",
            options: ["Ribosomes", "Mitochondria", "Lysosomes", "Golgi apparatus"],
            ans: 2
          },
          {
            q: "The unit of electric current in SI system is:",
            options: ["Volt", "Ampere", "Ohm", "Watt"],
            ans: 1
          },
          {
            q: "Calculate 15% of a number if 20% of the number is 80:",
            options: ["40", "50", "60", "70"],
            ans: 2
          }
        ]
      }
    },
    {
      id: "comp_2",
      title: "Inter-School English Vocabulary & Grammar Quest",
      organizer: "Literary Guild of India",
      startDate: "2026-11-20T11:00:00",
      endDate: "2026-11-22T20:00:00",
      status: "Upcoming",
      totalPrizes: "₹25,000 + Gold Medals",
      registeredSchools: 32,
      registeredStudents: 810,
      description: "Test your grammar command, idiom mastery, reading comprehension, and speed verbal reasoning.",
      syllabus: "Idioms, Direct/Indirect Speech, Voice, Synonyms/Antonyms",
      isRegistered: false
    },
    {
      id: "comp_3",
      title: "Junior Social Science & Heritage Challenge 2026",
      organizer: "Heritage India Trust",
      startDate: "2026-10-15T10:00:00",
      endDate: "2026-10-18T18:00:00",
      status: "Completed",
      totalPrizes: "₹20,000 + Certificates",
      registeredSchools: 55,
      registeredStudents: 1450,
      description: "Indian history, world geography, constitutional principles, and environment sustainability.",
      syllabus: "History, Civics, Geography Class 8-10",
      isRegistered: true,
      myRank: 14,
      myScore: "92/100"
    }
  ],

  submissions: [
    {
      id: "subm_1",
      contributorId: "usr_contributor_1",
      contributorName: "Dr. Neha Sharma",
      title: "Spherical Mirrors: Ray Tracing & Focal Point Calculation",
      standard: "Class 8",
      subject: "Science",
      chapter: "Light, Reflection and Refraction",
      topic: "Spherical Mirrors: Concave and Convex",
      type: "Video Lesson & Study Notes",
      videoUrl: "https://www.youtube-nocookie.com/embed/1sIWez9HAbA",
      submittedDate: "2026-10-28",
      status: "Approved",
      feedback: "Excellent diagrams and clear voiceover explanation."
    },
    {
      id: "subm_2",
      contributorId: "usr_contributor_1",
      contributorName: "Dr. Neha Sharma",
      title: "Cell Division: Mitosis vs Meiosis Visual Simulation",
      standard: "Class 9",
      subject: "Science",
      chapter: "Fundamental Unit of Life",
      topic: "Cell Organelles",
      type: "Interactive Video",
      videoUrl: "https://www.youtube-nocookie.com/embed/URUJD5NEXC8",
      submittedDate: "2026-10-31",
      status: "Pending",
      feedback: "Under review by Academic Content Board."
    },
    {
      id: "subm_3",
      contributorId: "usr_contributor_1",
      contributorName: "Dr. Neha Sharma",
      title: "Advanced Algebraic Word Problems Set",
      standard: "Class 8",
      subject: "Mathematics",
      chapter: "Linear Equations",
      topic: "Word Problems",
      type: "Worksheet PDF",
      submittedDate: "2026-10-15",
      status: "Approved",
      feedback: "Approved and mapped to Chapter 1 syllabus."
    }
  ],

  auditLogs: [
    { id: "log_1", action: "User Login", user: "alex (Student)", ip: "192.168.1.42", timestamp: "2026-11-01 14:22:10" },
    { id: "log_2", action: "Quiz Completed", user: "alex (Student)", ip: "192.168.1.42", timestamp: "2026-10-31 16:05:44", details: "Scored 100% on Light & Reflection" },
    { id: "log_3", action: "Content Approved", user: "admin", ip: "10.0.0.1", timestamp: "2026-10-29 11:15:00", details: "Approved submission 'Spherical Mirrors'" },
    { id: "log_4", action: "New Submission", user: "neha (Contributor)", ip: "172.16.0.8", timestamp: "2026-10-31 09:40:22", details: "Uploaded 'Cell Division Visual Simulation'" },
    { id: "log_5", action: "Competition Published", user: "admin", ip: "10.0.0.1", timestamp: "2026-10-25 18:30:00", details: "Published Science & Math Olympiad" }
  ]
};


(function () {
  DEFAULT_DATA.quizzes.push(
    { id: "quiz_math_2", title: "Polygons & Angle Sum Quiz", subject: "Mathematics", standard: "Class 8", durationSeconds: 180, xpReward: 80,
      questions: [
        { id: "q1", question: "Sum of interior angles of a quadrilateral?", options: ["180°", "270°", "360°", "540°"], correctAnswer: 2, explanation: "(4 − 2) × 180 = 360°." },
        { id: "q2", question: "Sum of interior angles of a hexagon?", options: ["540°", "720°", "900°", "360°"], correctAnswer: 1, explanation: "(6 − 2) × 180 = 720°." },
        { id: "q3", question: "Sum of exterior angles of any polygon?", options: ["180°", "270°", "360°", "720°"], correctAnswer: 2, explanation: "Exterior angles always add up to 360°." }
      ] },
    { id: "quiz_sci_2", title: "Cell & Organelles Quiz", subject: "Science", standard: "Class 8", durationSeconds: 180, xpReward: 80,
      questions: [
        { id: "q1", question: "Who first observed cells in cork?", options: ["Robert Hooke", "Newton", "Darwin", "Pasteur"], correctAnswer: 0, explanation: "Robert Hooke, in 1665." },
        { id: "q2", question: "The powerhouse of the cell is the…", options: ["Nucleus", "Mitochondria", "Ribosome", "Vacuole"], correctAnswer: 1, explanation: "Mitochondria release energy." },
        { id: "q3", question: "The control centre of the cell?", options: ["Nucleus", "Cell wall", "Chloroplast", "Golgi body"], correctAnswer: 0, explanation: "The nucleus controls cell activities." }
      ] }
  );
})();

/* -------------------------------------------------------------
   EXTRA SEED CONTENT – Classes 5, 6, 7 and 9 (compact generator)
   Each subject: 1 chapter, 2 topics, 1 quiz of 3 MCQs.
   Videos use the same demo embed; replace via Contributor/Admin.
------------------------------------------------------------- */
(function () {
  const VID = "https://www.youtube-nocookie.com/embed/l3XzepN03KQ";
  const MP4 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
  const META = {
    Mathematics: ["MATH", "fa-solid fa-calculator", "math"],
    Science: ["SCI", "fa-solid fa-flask-vial", "science"],
    English: ["ENG", "fa-solid fa-book-open", "english"],
    "Social Studies": ["SOC", "fa-solid fa-earth-americas", "social"]
  };
  // [standard, subject, chapter, [[topic, notes],[topic, notes]], [[q, [opts], correctIdx, why] x3]]
  const C = [
    ["5","Mathematics","Fractions",[["Understanding Fractions","A fraction shows equal parts of a whole. In 3/4, 3 is the numerator (parts taken) and 4 the denominator (total equal parts)."],["Adding Like Fractions","To add fractions with the same denominator, add the numerators and keep the denominator: 2/7 + 3/7 = 5/7."]],
      [["What is the denominator in 5/8?",["5","8","13","3"],1,"The denominator is the bottom number: 8."],["2/9 + 4/9 = ?",["6/18","6/9","8/9","2/3 only"],1,"Same denominator: add 2+4 = 6, keep 9 → 6/9."],["Which fraction is the largest?",["1/2","1/4","3/4","1/8"],2,"With denominator 8: 4/8, 2/8, 6/8, 1/8 → 3/4 is largest."]]],
    ["5","Science","Parts of a Plant",[["Roots and Stems","Roots absorb water and minerals and hold the plant in soil. Stems carry water up and food down."],["Leaves and Photosynthesis","Leaves make food using sunlight, water and carbon dioxide. This process is called photosynthesis."]],
      [["Which part absorbs water from soil?",["Leaf","Root","Flower","Fruit"],1,"Roots absorb water and minerals."],["Plants make food through…",["Respiration","Digestion","Photosynthesis","Evaporation"],2,"Leaves make food by photosynthesis."],["Which gas do plants take in for photosynthesis?",["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],2,"Plants use carbon dioxide and release oxygen."]]],
    ["5","English","Nouns and Verbs",[["Naming Words (Nouns)","A noun names a person, place, animal or thing: teacher, Chennai, dog, book."],["Action Words (Verbs)","A verb tells what someone does: run, eat, write, sing."]],
      [["Which word is a noun?",["quickly","table","jump","happy"],1,"'Table' names a thing."],["Pick the verb: 'Meena sings a song.'",["Meena","sings","song","a"],1,"'Sings' is the action."],["'Coimbatore' is a…",["common noun","verb","proper noun","adjective"],2,"It names a particular place, so it is a proper noun."]]],
    ["5","Social Studies","Our Earth",[["Continents and Oceans","Earth has seven continents and five oceans. Asia is the largest continent; the Pacific is the largest ocean."],["Globe and Maps","A globe is a model of Earth. Maps show places on a flat surface using directions, scale and symbols."]],
      [["How many continents are there?",["5","6","7","8"],2,"Seven continents."],["The largest ocean is the…",["Atlantic","Indian","Arctic","Pacific"],3,"The Pacific Ocean is the largest."],["A model of the Earth is called a…",["Map","Globe","Atlas","Chart"],1,"A globe is a 3D model of Earth."]]],

    ["6","Mathematics","Integers",[["Positive and Negative Numbers","Integers include positive numbers, negative numbers and zero. On a number line, numbers increase to the right."],["Adding Integers","Same signs: add and keep the sign. Different signs: subtract the smaller from the larger and keep the sign of the larger."]],
      [["Which is the smallest?",["-2","0","-7","3"],2,"-7 is farthest left on the number line."],["(-3) + (-4) = ?",["-1","1","7","-7"],3,"Same signs: 3+4 = 7, keep negative → -7."],["(-9) + 5 = ?",["-14","-4","4","14"],1,"Different signs: 9-5 = 4, sign of larger (-) → -4."]]],
    ["6","Science","Food and Components",[["Nutrients","Food has carbohydrates, proteins, fats, vitamins, minerals and water. Each has a role in the body."],["Balanced Diet","A balanced diet has all nutrients in the right amount, plus roughage and water."]],
      [["Proteins help in…",["Energy only","Body building","Making bones transparent","Sleeping"],1,"Proteins are body-building foods."],["Which gives quick energy?",["Carbohydrates","Water","Roughage","Minerals"],0,"Carbohydrates are the main energy source."],["Deficiency of Vitamin C causes…",["Rickets","Scurvy","Goitre","Anaemia"],1,"Lack of Vitamin C causes scurvy."]]],
    ["6","English","Tenses and Sentences",[["Simple Present and Past","Simple present: habits and facts (She walks). Simple past: finished actions (She walked)."],["Subject and Predicate","The subject is who/what the sentence is about; the predicate tells what it does or is."]],
      [["Past tense of 'go'?",["goed","went","gone","going"],1,"'Go' is irregular: went."],["Subject in 'The cat drinks milk.'",["drinks","milk","The cat","The"],2,"'The cat' is the subject."],["Which is simple present?",["He played","He plays","He will play","He was playing"],1,"'Plays' is simple present."]]],
    ["6","Social Studies","Maps and Latitudes",[["Directions and Scale","The four main directions are N, S, E, W. Map scale lets us measure real distances."],["Latitudes and Longitudes","Latitudes run east–west (Equator is 0°). Longitudes run north–south (Prime Meridian is 0°)."]],
      [["The Equator is at…",["0° latitude","90° latitude","0° longitude","180° longitude"],0,"Equator = 0° latitude."],["Lines running north–south are…",["Latitudes","Longitudes","Tropics","Scales"],1,"Those are longitudes (meridians)."],["Map scale helps us find…",["Climate","Real distance","Population","Rainfall"],1,"Scale relates map distance to real distance."]]],

    ["7","Mathematics","Simple Equations",[["Forming Equations","An equation says two expressions are equal. 'A number plus 5 is 12' becomes x + 5 = 12."],["Solving Equations","Do the same operation on both sides. x + 5 = 12 → x = 12 − 5 = 7."]],
      [["Solve: x + 9 = 15",["4","6","24","9"],1,"x = 15 − 9 = 6."],["Solve: 3x = 21",["7","18","24","63"],0,"x = 21 ÷ 3 = 7."],["Solve: 2x − 3 = 11",["4","7","8","14"],1,"2x = 14 → x = 7."]]],
    ["7","Science","Heat",[["Temperature and Thermometers","Temperature measures how hot or cold something is. A clinical thermometer reads 35–42 °C."],["Conduction, Convection, Radiation","Heat moves by conduction (solids), convection (liquids/gases) and radiation (no medium needed)."]],
      [["Heat from the Sun reaches us by…",["Conduction","Convection","Radiation","None"],2,"Radiation needs no medium."],["Normal human body temperature?",["27 °C","37 °C","47 °C","57 °C"],1,"About 37 °C."],["Which is a good conductor?",["Wood","Plastic","Copper","Rubber"],2,"Metals like copper conduct heat well."]]],
    ["7","English","Parts of Speech",[["Adjectives and Adverbs","Adjectives describe nouns (red car). Adverbs describe verbs (runs quickly)."],["Prepositions and Conjunctions","Prepositions show relation (on, under). Conjunctions join words or clauses (and, but)."]],
      [["Adjective in 'a tall tree'?",["a","tall","tree","none"],1,"'Tall' describes the noun."],["Choose the adverb: 'She sang softly.'",["She","sang","softly","none"],2,"'Softly' tells how she sang."],["'but' is a…",["noun","preposition","conjunction","verb"],2,"It joins clauses."]]],
    ["7","Social Studies","Medieval India",[["The Delhi Sultanate","The Delhi Sultanate (1206–1526) was ruled by several dynasties from Delhi."],["The Mughal Empire","Babur founded the Mughal Empire in 1526 after the First Battle of Panipat."]],
      [["Who founded the Mughal Empire?",["Akbar","Babur","Shah Jahan","Humayun"],1,"Babur, in 1526."],["First Battle of Panipat year?",["1192","1526","1556","1707"],1,"1526."],["Delhi Sultanate began in…",["1026","1206","1306","1506"],1,"1206."]]],

    ["9","Mathematics","Number Systems",[["Rational and Irrational Numbers","Rational numbers can be written as p/q (q ≠ 0). Irrational numbers like √2 and π cannot."],["Laws of Exponents","aᵐ × aⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1."]],
      [["Which is irrational?",["1/2","0.75","√2","4"],2,"√2 is non-terminating, non-repeating."],["2³ × 2⁴ = ?",["2⁷","2¹²","4⁷","2¹"],0,"Add exponents: 3+4 = 7."],["Value of 5⁰?",["0","1","5","undefined"],1,"Any non-zero number to the power 0 is 1."]]],
    ["9","Science","Motion",[["Speed and Velocity","Speed = distance ÷ time (scalar). Velocity includes direction (vector)."],["Equations of Motion","v = u + at; s = ut + ½at²; v² = u² + 2as."]],
      [["Unit of speed in SI?",["km/h","m/s","m","s"],1,"Metres per second."],["A car covers 120 km in 2 h. Speed?",["30 km/h","60 km/h","120 km/h","240 km/h"],1,"120 ÷ 2 = 60 km/h."],["v = u + at: u=0, a=2, t=5 → v = ?",["5","7","10","25"],2,"v = 0 + 2×5 = 10 m/s."]]],
    ["9","English","Grammar in Use",[["Active and Passive Voice","Active: The boy kicked the ball. Passive: The ball was kicked by the boy."],["Direct and Indirect Speech","Direct: She said, 'I am happy.' Indirect: She said that she was happy."]],
      [["Passive of 'She writes a letter.'",["A letter is written by her.","A letter was written by her.","She is written a letter.","A letter writes her."],0,"Present simple → is + past participle."],["Indirect: He said, 'I am tired.'",["He said that he is tired.","He said that he was tired.","He said I was tired.","He says tired."],1,"Present becomes past in indirect speech."],["Which sentence is active?",["The cake was eaten.","The dog chased the cat.","The letter was sent.","Homework is done."],1,"The subject performs the action."]]],
    ["9","Social Studies","The French Revolution",[["Causes","Social inequality, heavy taxes and food shortages led to unrest in France before 1789."],["Key Events","The Bastille was stormed on 14 July 1789; the slogan was Liberty, Equality, Fraternity."]],
      [["The Revolution began in…",["1689","1789","1889","1989"],1,"1789."],["Slogan of the Revolution?",["Liberty, Equality, Fraternity","Land to the Tiller","Quit India","Unity in Diversity"],0,"Liberté, égalité, fraternité."],["The Bastille was a…",["Palace","Prison fortress","School","Church"],1,"A fortress-prison in Paris."]]]
  ];
  C.forEach(([std, subj, chap, topics, qs]) => {
    const [code, icon, color] = META[subj];
    const key = `${code.toLowerCase()}_c${std}`;
    const quizId = `quiz_${key}`;
    DEFAULT_DATA.subjects.push({
      id: `sub_${key}`, name: subj, code: `${code}-0${std}`, standard: `Class ${std}`,
      iconClass: icon, colorType: color, totalChapters: 1, completedChapters: 0, progress: 0,
      chapters: [{
        id: `chap_${key}_1`, title: chap, order: 1,
        description: `Core ideas of ${chap} for Class ${std}.`,
        topics: topics.map((t, i) => ({
          id: `topic_${key}_${i + 1}`, title: t[0], duration: `${10 + i * 3} mins`,
          videoUrl: VID, html5VideoUrl: MP4, notes: t[1], xpAward: 40, quizId
        }))
      }]
    });
    DEFAULT_DATA.quizzes.push({
      id: quizId, title: `${chap} Quiz`, subject: subj, standard: `Class ${std}`,
      durationSeconds: 180, xpReward: 80,
      questions: qs.map((q, i) => ({ id: `q${i + 1}`, question: q[0], options: q[1], correctAnswer: q[2], explanation: q[3] }))
    });
  });
  DEFAULT_DATA.dataVersion = 2;
})();
