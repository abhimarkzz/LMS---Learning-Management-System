// ============================================================
// SEED DATA — used as initial data for the LMS
// ============================================================

export const COURSES_DATA = [
  {
    id: 'c1',
    title: 'Machine Learning Fundamentals',
    description:
      'Master the core concepts of ML including supervised, unsupervised, and reinforcement learning with hands-on projects.',
    category: 'AI & ML',
    level: 'Intermediate',
    emoji: '🤖',
    color: 'linear-gradient(135deg, #4f8ef7, #7c3aed)',
    instructor: 'Dr. Sarah Chen',
    duration: '12 weeks',
    lessons: 48,
    enrolled: 2840,
    rating: 4.9,
    tags: ['Python', 'TensorFlow', 'Statistics'],
    chapters: [
      { id: 'ch1', title: 'Introduction to ML', lessons: 6, duration: '2h 30m' },
      { id: 'ch2', title: 'Supervised Learning', lessons: 10, duration: '4h 15m' },
      { id: 'ch3', title: 'Neural Networks', lessons: 8, duration: '3h 45m' },
      { id: 'ch4', title: 'Model Evaluation', lessons: 6, duration: '2h 00m' },
      { id: 'ch5', title: 'Advanced Topics', lessons: 18, duration: '7h 30m' },
    ],
  },
  {
    id: 'c2',
    title: 'Full-Stack Web Development',
    description:
      'Build production-ready web apps from scratch using React, Node.js, and cloud deployment strategies.',
    category: 'Web Dev',
    level: 'Beginner',
    emoji: '💻',
    color: 'linear-gradient(135deg, #0ea5e9, #10b981)',
    instructor: 'Alex Rivera',
    duration: '16 weeks',
    lessons: 64,
    enrolled: 5120,
    rating: 4.8,
    tags: ['React', 'Node.js', 'MongoDB'],
    chapters: [
      { id: 'ch1', title: 'HTML & CSS Mastery', lessons: 12, duration: '5h' },
      { id: 'ch2', title: 'JavaScript Deep Dive', lessons: 16, duration: '7h' },
      { id: 'ch3', title: 'React Fundamentals', lessons: 14, duration: '6h' },
      { id: 'ch4', title: 'Backend with Node.js', lessons: 12, duration: '5h' },
      { id: 'ch5', title: 'Deployment & CI/CD', lessons: 10, duration: '4h' },
    ],
  },
  {
    id: 'c3',
    title: 'Data Science & Analytics',
    description:
      'Transform raw data into actionable insights using Python, Pandas, and advanced visualization tools.',
    category: 'Data Science',
    level: 'Advanced',
    emoji: '📊',
    color: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    instructor: 'Prof. James Wright',
    duration: '10 weeks',
    lessons: 40,
    enrolled: 1920,
    rating: 4.7,
    tags: ['Python', 'Pandas', 'Tableau'],
    chapters: [
      { id: 'ch1', title: 'Python for Data Science', lessons: 8, duration: '3h' },
      { id: 'ch2', title: 'Data Wrangling', lessons: 10, duration: '4h' },
      { id: 'ch3', title: 'Statistical Analysis', lessons: 8, duration: '3h' },
      { id: 'ch4', title: 'Data Visualization', lessons: 8, duration: '3h' },
      { id: 'ch5', title: 'Business Intelligence', lessons: 6, duration: '2.5h' },
    ],
  },
  {
    id: 'c4',
    title: 'Cybersecurity Essentials',
    description:
      'Learn ethical hacking, network security, and modern defense strategies to protect digital infrastructure.',
    category: 'Security',
    level: 'Intermediate',
    emoji: '🔐',
    color: 'linear-gradient(135deg, #f43f5e, #7c3aed)',
    instructor: 'Maya Patel',
    duration: '8 weeks',
    lessons: 32,
    enrolled: 1450,
    rating: 4.9,
    tags: ['Networking', 'Cryptography', 'Ethical Hacking'],
    chapters: [
      { id: 'ch1', title: 'Security Fundamentals', lessons: 6, duration: '2.5h' },
      { id: 'ch2', title: 'Network Security', lessons: 8, duration: '3.5h' },
      { id: 'ch3', title: 'Cryptography', lessons: 6, duration: '2.5h' },
      { id: 'ch4', title: 'Penetration Testing', lessons: 12, duration: '5h' },
    ],
  },
  {
    id: 'c5',
    title: 'Cloud Architecture (AWS)',
    description:
      'Design scalable, fault-tolerant systems on AWS. Covers EC2, Lambda, RDS, and microservices patterns.',
    category: 'Cloud',
    level: 'Advanced',
    emoji: '☁️',
    color: 'linear-gradient(135deg, #10b981, #0ea5e9)',
    instructor: 'Tom Nakamura',
    duration: '14 weeks',
    lessons: 56,
    enrolled: 980,
    rating: 4.6,
    tags: ['AWS', 'Docker', 'Kubernetes'],
    chapters: [
      { id: 'ch1', title: 'AWS Core Services', lessons: 10, duration: '4h' },
      { id: 'ch2', title: 'Serverless Architecture', lessons: 12, duration: '5h' },
      { id: 'ch3', title: 'Containers & Orchestration', lessons: 14, duration: '6h' },
      { id: 'ch4', title: 'Security & Compliance', lessons: 10, duration: '4h' },
      { id: 'ch5', title: 'Cost Optimization', lessons: 10, duration: '4h' },
    ],
  },
  {
    id: 'c6',
    title: 'UI/UX Design Mastery',
    description:
      'Create world-class user experiences from wireframes to high-fidelity prototypes using Figma.',
    category: 'Design',
    level: 'Beginner',
    emoji: '🎨',
    color: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    instructor: 'Lea Moreau',
    duration: '10 weeks',
    lessons: 38,
    enrolled: 3200,
    rating: 4.8,
    tags: ['Figma', 'Prototyping', 'User Research'],
    chapters: [
      { id: 'ch1', title: 'Design Thinking', lessons: 6, duration: '2.5h' },
      { id: 'ch2', title: 'Visual Design', lessons: 10, duration: '4.5h' },
      { id: 'ch3', title: 'Figma Mastery', lessons: 12, duration: '5h' },
      { id: 'ch4', title: 'User Research', lessons: 10, duration: '4h' },
    ],
  },
];

export const QUIZZES_DATA = [
  {
    id: 'q1',
    courseId: 'c1',
    title: 'ML Fundamentals Quiz',
    description: 'Test your understanding of core machine learning concepts.',
    timeLimit: 600, // seconds
    passingScore: 70,
    questions: [
      {
        id: 'q1_1',
        text: 'Which of the following is an example of supervised learning?',
        options: [
          'Clustering customer segments without labels',
          'Predicting house prices from historical data',
          'Reducing image dimensionality using PCA',
          'Finding anomalies in unlabeled network traffic',
        ],
        correct: 1,
        explanation:
          'Supervised learning uses labeled data to train models. Predicting house prices uses historical labeled data (price + features).',
      },
      {
        id: 'q1_2',
        text: 'What does the term "overfitting" mean in machine learning?',
        options: [
          'The model is too simple to capture patterns',
          'The model performs well on training data but poorly on new data',
          'The model takes too long to train',
          'The model uses too many input features',
        ],
        correct: 1,
        explanation:
          'Overfitting occurs when a model memorizes training data too well, losing the ability to generalize to unseen examples.',
      },
      {
        id: 'q1_3',
        text: 'Which activation function outputs values between 0 and 1?',
        options: ['ReLU', 'Tanh', 'Sigmoid', 'Softplus'],
        correct: 2,
        explanation:
          'The Sigmoid function maps any input to a value between 0 and 1, making it useful for binary classification output layers.',
      },
      {
        id: 'q1_4',
        text: 'What is the purpose of the learning rate in gradient descent?',
        options: [
          'It determines how many training samples to use',
          'It sets the number of layers in a neural network',
          'It controls how much model weights change per update',
          'It defines the batch size for training',
        ],
        correct: 2,
        explanation:
          'The learning rate controls the step size during gradient descent, affecting convergence speed and stability.',
      },
      {
        id: 'q1_5',
        text: 'Which technique is used to prevent overfitting in neural networks?',
        options: [
          'Increasing model complexity',
          'Dropout regularization',
          'Removing validation set',
          'Using only one epoch',
        ],
        correct: 1,
        explanation:
          'Dropout randomly deactivates neurons during training, preventing co-adaptation and reducing overfitting.',
      },
    ],
  },
  {
    id: 'q2',
    courseId: 'c2',
    title: 'Web Development Quiz',
    description: 'Evaluate your knowledge of full-stack web development.',
    timeLimit: 480,
    passingScore: 75,
    questions: [
      {
        id: 'q2_1',
        text: 'What does the virtual DOM in React primarily solve?',
        options: [
          'Server-side rendering speed',
          'Efficient UI updates by minimizing direct DOM manipulation',
          'Database query optimization',
          'CSS specificity conflicts',
        ],
        correct: 1,
        explanation:
          "React's virtual DOM batches and minimizes actual DOM updates, improving rendering performance.",
      },
      {
        id: 'q2_2',
        text: 'Which HTTP method is idempotent AND safe?',
        options: ['POST', 'PUT', 'DELETE', 'GET'],
        correct: 3,
        explanation:
          'GET is both safe (read-only, no side effects) and idempotent (same result on repeated calls).',
      },
      {
        id: 'q2_3',
        text: 'What is the correct way to run code after component mount in React?',
        options: [
          'useEffect(() => {}, []) with empty dependency array',
          'componentMount() lifecycle method',
          'useState with a callback',
          'useCallback with no dependencies',
        ],
        correct: 0,
        explanation:
          'useEffect with an empty dependency array runs exactly once after the initial render, equivalent to componentDidMount.',
      },
    ],
  },
  {
    id: 'q3',
    courseId: 'c4',
    title: 'Cybersecurity Quiz',
    description: 'Test your knowledge of security fundamentals and attack vectors.',
    timeLimit: 420,
    passingScore: 80,
    questions: [
      {
        id: 'q3_1',
        text: "Which attack exploits trust between a user's browser and a web application?",
        options: [
          'SQL Injection',
          'Cross-Site Request Forgery (CSRF)',
          'Man-in-the-Middle',
          'Buffer Overflow',
        ],
        correct: 1,
        explanation:
          "CSRF tricks authenticated users into performing unintended actions by exploiting the browser's automatic cookie sending.",
      },
      {
        id: 'q3_2',
        text: 'What does AES stand for in cryptography?',
        options: [
          'Asymmetric Encryption Standard',
          'Advanced Encryption Standard',
          'Applied Encryption Scheme',
          'Automated Encryption System',
        ],
        correct: 1,
        explanation:
          'AES (Advanced Encryption Standard) is the most widely used symmetric encryption algorithm, approved by NIST in 2001.',
      },
    ],
  },
];

export const USERS_DATA = [
  {
    id: 'u1',
    name: 'Alex Johnson',
    email: 'alex@lms.dev',
    password: 'Student@123',
    role: 'student',
    avatar: 'AJ',
    avatarColor: '#4f8ef7',
    joinDate: '2024-01-15',
    enrolledCourses: ['c1', 'c2', 'c4'],
    completedCourses: [],
    progress: { c1: 65, c2: 30, c4: 88 },
    quizScores: { q1: 80, q3: 90 },
    certificates: [],
    xp: 2450,
    streak: 7,
    totalHours: 48,
  },
  {
    id: 'u2',
    name: 'Admin User',
    email: 'admin@lms.dev',
    password: 'Admin@123',
    role: 'admin',
    avatar: 'AU',
    avatarColor: '#7c3aed',
    joinDate: '2023-06-01',
    enrolledCourses: [],
    completedCourses: [],
    progress: {},
    quizScores: {},
    certificates: [],
    xp: 0,
    streak: 0,
    totalHours: 0,
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 'a1',
    title: 'New Course: Quantum Computing 101',
    body: "We've added a brand new course on quantum computing fundamentals. Enroll now!",
    date: '2025-01-10',
    type: 'new',
  },
  {
    id: 'a2',
    title: 'System Maintenance',
    body: 'Scheduled downtime on Jan 15 from 2–4 AM UTC. Plan accordingly.',
    date: '2025-01-08',
    type: 'info',
  },
  {
    id: 'a3',
    title: 'AI Tutor Feature Launched',
    body: 'Our AI-powered tutoring assistant is now available to all students. Try it today!',
    date: '2025-01-05',
    type: 'feature',
  },
];

export const LEADERBOARD = [
  { rank: 1, name: 'Priya Sharma', xp: 9800, courses: 8, avatar: 'PS', color: '#f59e0b' },
  { rank: 2, name: 'Marcus Webb', xp: 8650, courses: 7, avatar: 'MW', color: '#10b981' },
  { rank: 3, name: 'Liu Yang', xp: 7420, courses: 6, avatar: 'LY', color: '#8b5cf6' },
  { rank: 4, name: 'Sofia Garcia', xp: 6890, courses: 5, avatar: 'SG', color: '#0ea5e9' },
  { rank: 5, name: 'Alex Johnson', xp: 2450, courses: 3, avatar: 'AJ', color: '#4f8ef7' },
];

export const ADMIN_STATS = {
  totalStudents: 18420,
  totalCourses: 6,
  totalRevenue: 284500,
  completionRate: 68,
  monthlyEnrollments: [
    { month: 'Aug', value: 420 },
    { month: 'Sep', value: 680 },
    { month: 'Oct', value: 540 },
    { month: 'Nov', value: 890 },
    { month: 'Dec', value: 760 },
    { month: 'Jan', value: 1020 },
  ],
  categoryBreakdown: [
    { name: 'AI & ML', value: 35, color: '#4f8ef7' },
    { name: 'Web Dev', value: 28, color: '#10b981' },
    { name: 'Data Science', value: 18, color: '#f59e0b' },
    { name: 'Security', value: 10, color: '#f43f5e' },
    { name: 'Cloud', value: 9, color: '#0ea5e9' },
  ],
};
