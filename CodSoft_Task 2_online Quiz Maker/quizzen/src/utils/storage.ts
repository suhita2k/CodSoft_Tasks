import { User, Quiz, QuizAttempt } from '@/types';

const USERS_KEY = 'quizzen_users';
const QUIZZES_KEY = 'quizzen_quizzes';
const ATTEMPTS_KEY = 'quizzen_attempts';
const AUTH_TOKEN_KEY = 'quizzen_auth_token';

// Simple hash function (for demo purposes - use bcrypt in production)
export function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

// Generate unique ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// User operations
export function getUsers(): User[] {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email: string): User | undefined {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  return getUsers().find(u => u.id === id);
}

export function createUser(username: string, email: string, password: string): User {
  const user: User = {
    id: generateId(),
    username,
    email: email.toLowerCase(),
    password: simpleHash(password),
    createdAt: new Date().toISOString(),
  };
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return user;
}

// Auth token operations
export function setAuthToken(userId: string): string {
  const token = generateId() + '_' + userId;
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  return token;
}

export function getAuthToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function clearAuthToken(): void {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}

export function getUserFromToken(): User | null {
  const token = getAuthToken();
  if (!token) return null;
  const userId = token.split('_')[1];
  return findUserById(userId) || null;
}

// Quiz operations
export function getQuizzes(): Quiz[] {
  const data = localStorage.getItem(QUIZZES_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveQuizzes(quizzes: Quiz[]): void {
  localStorage.setItem(QUIZZES_KEY, JSON.stringify(quizzes));
}

export function getQuizById(id: string): Quiz | undefined {
  return getQuizzes().find(q => q.id === id);
}

export function createQuiz(quiz: Omit<Quiz, 'id' | 'createdAt'>): Quiz {
  const newQuiz: Quiz = {
    ...quiz,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  const quizzes = getQuizzes();
  quizzes.unshift(newQuiz);
  saveQuizzes(quizzes);
  return newQuiz;
}

export function deleteQuiz(id: string): void {
  const quizzes = getQuizzes().filter(q => q.id !== id);
  saveQuizzes(quizzes);
}

export function getUserQuizzes(userId: string): Quiz[] {
  return getQuizzes().filter(q => q.creatorId === userId);
}

// Quiz attempt operations
export function getAttempts(): QuizAttempt[] {
  const data = localStorage.getItem(ATTEMPTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveAttempts(attempts: QuizAttempt[]): void {
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
}

export function saveAttempt(attempt: Omit<QuizAttempt, 'id' | 'completedAt'>): QuizAttempt {
  const newAttempt: QuizAttempt = {
    ...attempt,
    id: generateId(),
    completedAt: new Date().toISOString(),
  };
  const attempts = getAttempts();
  attempts.unshift(newAttempt);
  saveAttempts(attempts);
  return newAttempt;
}

// Initialize with sample data if empty
export function initializeSampleData(): void {
  const quizzes = getQuizzes();
  if (quizzes.length === 0) {
    const sampleQuizzes: Quiz[] = [
      {
        id: 'sample1',
        title: 'General Knowledge Quiz',
        description: 'Test your general knowledge with these fun questions!',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'General',
        questions: [
          {
            id: 'q1',
            text: 'What is the capital of France?',
            options: ['London', 'Berlin', 'Paris', 'Madrid'],
            correctAnswer: 2,
          },
          {
            id: 'q2',
            text: 'Which planet is known as the Red Planet?',
            options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
            correctAnswer: 1,
          },
          {
            id: 'q3',
            text: 'What is the largest ocean on Earth?',
            options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
            correctAnswer: 3,
          },
          {
            id: 'q4',
            text: 'Who painted the Mona Lisa?',
            options: ['Vincent van Gogh', 'Leonardo da Vinci', 'Pablo Picasso', 'Michelangelo'],
            correctAnswer: 1,
          },
          {
            id: 'q5',
            text: 'What is the chemical symbol for gold?',
            options: ['Go', 'Gd', 'Au', 'Ag'],
            correctAnswer: 2,
          },
        ],
        createdAt: new Date().toISOString(),
      },
      {
        id: 'sample2',
        title: 'Science Trivia',
        description: 'Challenge yourself with these science questions!',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'Science',
        questions: [
          {
            id: 'q1',
            text: 'What is the powerhouse of the cell?',
            options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Endoplasmic Reticulum'],
            correctAnswer: 1,
          },
          {
            id: 'q2',
            text: 'What gas do plants absorb from the atmosphere?',
            options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
            correctAnswer: 2,
          },
          {
            id: 'q3',
            text: 'What is the speed of light?',
            options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '100,000 km/s'],
            correctAnswer: 0,
          },
          {
            id: 'q4',
            text: 'Which element has the atomic number 1?',
            options: ['Helium', 'Hydrogen', 'Lithium', 'Carbon'],
            correctAnswer: 1,
          },
        ],
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: 'sample3',
        title: 'History Quiz',
        description: 'How well do you know world history?',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'History',
        questions: [
          {
            id: 'q1',
            text: 'In which year did World War II end?',
            options: ['1943', '1944', '1945', '1946'],
            correctAnswer: 2,
          },
          {
            id: 'q2',
            text: 'Who was the first President of the United States?',
            options: ['John Adams', 'Thomas Jefferson', 'Benjamin Franklin', 'George Washington'],
            correctAnswer: 3,
          },
          {
            id: 'q3',
            text: 'The Great Wall of China was primarily built to protect against which group?',
            options: ['Romans', 'Mongols', 'Vikings', 'Persians'],
            correctAnswer: 1,
          },
        ],
        createdAt: new Date(Date.now() - 172800000).toISOString(),
      },
      // Engineering Quizzes
      {
        id: 'eng_cse1',
        title: 'Data Structures Fundamentals',
        description: 'Test your knowledge of basic data structures and algorithms!',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'Engineering',
        branch: 'CSE',
        subject: 'Data Structures',
        questions: [
          {
            id: 'q1',
            text: 'Which data structure uses LIFO (Last In First Out) principle?',
            options: ['Queue', 'Stack', 'Linked List', 'Tree'],
            correctAnswer: 1,
          },
          {
            id: 'q2',
            text: 'What is the time complexity of binary search?',
            options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
            correctAnswer: 2,
          },
          {
            id: 'q3',
            text: 'Which sorting algorithm has the best average case time complexity?',
            options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'],
            correctAnswer: 1,
          },
          {
            id: 'q4',
            text: 'What data structure is used for BFS traversal of a graph?',
            options: ['Stack', 'Queue', 'Heap', 'Array'],
            correctAnswer: 1,
          },
        ],
        createdAt: new Date(Date.now() - 100000).toISOString(),
      },
      {
        id: 'eng_ece1',
        title: 'Digital Electronics Basics',
        description: 'Fundamental concepts in digital electronics and logic gates.',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'Engineering',
        branch: 'ECE',
        subject: 'Digital Electronics',
        questions: [
          {
            id: 'q1',
            text: 'Which gate gives output 1 only when all inputs are 1?',
            options: ['OR Gate', 'AND Gate', 'XOR Gate', 'NAND Gate'],
            correctAnswer: 1,
          },
          {
            id: 'q2',
            text: 'What is the binary equivalent of decimal 15?',
            options: ['1110', '1111', '1101', '1011'],
            correctAnswer: 1,
          },
          {
            id: 'q3',
            text: 'A flip-flop is which type of circuit?',
            options: ['Combinational', 'Sequential', 'Analog', 'Linear'],
            correctAnswer: 1,
          },
          {
            id: 'q4',
            text: 'Which number system is used in digital computers?',
            options: ['Decimal', 'Octal', 'Binary', 'Hexadecimal'],
            correctAnswer: 2,
          },
        ],
        createdAt: new Date(Date.now() - 200000).toISOString(),
      },
      {
        id: 'eng_eee1',
        title: 'Power Systems Engineering',
        description: 'Basic concepts of electrical power generation and distribution.',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'Engineering',
        branch: 'EEE',
        subject: 'Power Systems',
        questions: [
          {
            id: 'q1',
            text: 'What is the frequency of AC power in most countries?',
            options: ['30 Hz', '50 Hz or 60 Hz', '100 Hz', '25 Hz'],
            correctAnswer: 1,
          },
          {
            id: 'q2',
            text: 'Which device is used to step up or step down voltage?',
            options: ['Capacitor', 'Inductor', 'Transformer', 'Resistor'],
            correctAnswer: 2,
          },
          {
            id: 'q3',
            text: 'What is the unit of electrical power?',
            options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
            correctAnswer: 3,
          },
          {
            id: 'q4',
            text: 'Which law states that V = IR?',
            options: ['Kirchhoff\'s Law', 'Ohm\'s Law', 'Faraday\'s Law', 'Lenz\'s Law'],
            correctAnswer: 1,
          },
        ],
        createdAt: new Date(Date.now() - 300000).toISOString(),
      },
      {
        id: 'eng_mech1',
        title: 'Thermodynamics Basics',
        description: 'Fundamental principles of thermodynamics and heat transfer.',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'Engineering',
        branch: 'MECH',
        subject: 'Thermodynamics',
        questions: [
          {
            id: 'q1',
            text: 'What is the first law of thermodynamics about?',
            options: ['Entropy', 'Conservation of Energy', 'Absolute Zero', 'Heat Transfer'],
            correctAnswer: 1,
          },
          {
            id: 'q2',
            text: 'Which cycle is used in petrol engines?',
            options: ['Diesel Cycle', 'Otto Cycle', 'Carnot Cycle', 'Rankine Cycle'],
            correctAnswer: 1,
          },
          {
            id: 'q3',
            text: 'What is absolute zero temperature in Celsius?',
            options: ['-100°C', '-273.15°C', '-373°C', '0°C'],
            correctAnswer: 1,
          },
          {
            id: 'q4',
            text: 'Which mode of heat transfer requires a medium?',
            options: ['Radiation', 'Conduction', 'Convection', 'Both B and C'],
            correctAnswer: 3,
          },
        ],
        createdAt: new Date(Date.now() - 400000).toISOString(),
      },
      {
        id: 'eng_civil1',
        title: 'Structural Engineering Basics',
        description: 'Fundamental concepts of structural analysis and design.',
        creatorId: 'system',
        creatorName: 'Quiz Zen',
        category: 'Engineering',
        branch: 'CIVIL',
        subject: 'Structural Engineering',
        questions: [
          {
            id: 'q1',
            text: 'What is the ratio of stress to strain called?',
            options: ['Poisson\'s Ratio', 'Young\'s Modulus', 'Bulk Modulus', 'Shear Modulus'],
            correctAnswer: 1,
          },
          {
            id: 'q2',
            text: 'Which type of beam is fixed at both ends?',
            options: ['Cantilever', 'Simply Supported', 'Fixed Beam', 'Continuous Beam'],
            correctAnswer: 2,
          },
          {
            id: 'q3',
            text: 'What is the most common material used in reinforced concrete?',
            options: ['Aluminum', 'Steel', 'Copper', 'Brass'],
            correctAnswer: 1,
          },
          {
            id: 'q4',
            text: 'What does RCC stand for?',
            options: ['Rapid Concrete Construction', 'Reinforced Cement Concrete', 'Rigid Column Construction', 'Regular Cement Compound'],
            correctAnswer: 1,
          },
        ],
        createdAt: new Date(Date.now() - 500000).toISOString(),
      },
    ];
    saveQuizzes(sampleQuizzes);
  }
}
