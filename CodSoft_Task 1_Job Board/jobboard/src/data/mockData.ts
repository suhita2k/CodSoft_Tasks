import { Job, User, Application, Company } from '../types';

export const companies: Company[] = [
  {
    id: 'c1',
    name: 'TechVision Inc',
    logo: 'https://ui-avatars.com/api/?name=TV&background=14b8a6&color=fff',
    description: 'Leading technology company focused on AI and machine learning solutions.',
    website: 'https://techvision.com',
    location: 'San Francisco, CA',
    size: '500-1000',
    industry: 'Technology'
  },
  {
    id: 'c2',
    name: 'CloudScale Solutions',
    logo: 'https://ui-avatars.com/api/?name=CS&background=10b981&color=fff',
    description: 'Cloud infrastructure and DevOps solutions provider.',
    website: 'https://cloudscale.io',
    location: 'Seattle, WA',
    size: '100-500',
    industry: 'Cloud Computing'
  },
  {
    id: 'c3',
    name: 'FinanceHub',
    logo: 'https://ui-avatars.com/api/?name=FH&background=f59e0b&color=fff',
    description: 'Financial technology company revolutionizing digital payments.',
    website: 'https://financehub.com',
    location: 'New York, NY',
    size: '1000-5000',
    industry: 'FinTech'
  },
  {
    id: 'c4',
    name: 'HealthFirst',
    logo: 'https://ui-avatars.com/api/?name=HF&background=ef4444&color=fff',
    description: 'Healthcare technology solutions for modern hospitals.',
    website: 'https://healthfirst.io',
    location: 'Boston, MA',
    size: '200-500',
    industry: 'Healthcare'
  },
  {
    id: 'c5',
    name: 'EduTech Global',
    logo: 'https://ui-avatars.com/api/?name=EG&background=06b6d4&color=fff',
    description: 'Online education platform connecting students worldwide.',
    website: 'https://edutech.global',
    location: 'Austin, TX',
    size: '50-200',
    industry: 'Education'
  },
  {
    id: 'c6',
    name: 'GameForge Studios',
    logo: 'https://ui-avatars.com/api/?name=GF&background=8b5cf6&color=fff',
    description: 'Award-winning game development studio creating immersive gaming experiences.',
    website: 'https://gameforge.com',
    location: 'Los Angeles, CA',
    size: '200-500',
    industry: 'Gaming'
  },
  {
    id: 'c7',
    name: 'GreenEnergy Corp',
    logo: 'https://ui-avatars.com/api/?name=GE&background=22c55e&color=fff',
    description: 'Sustainable energy solutions for a greener tomorrow.',
    website: 'https://greenenergy.com',
    location: 'Denver, CO',
    size: '500-1000',
    industry: 'Clean Energy'
  },
  {
    id: 'c8',
    name: 'CyberShield Security',
    logo: 'https://ui-avatars.com/api/?name=CS&background=dc2626&color=fff',
    description: 'Enterprise cybersecurity solutions protecting businesses worldwide.',
    website: 'https://cybershield.io',
    location: 'Washington, DC',
    size: '100-500',
    industry: 'Cybersecurity'
  },
  {
    id: 'c9',
    name: 'RetailMax',
    logo: 'https://ui-avatars.com/api/?name=RM&background=ec4899&color=fff',
    description: 'E-commerce platform powering thousands of online stores.',
    website: 'https://retailmax.com',
    location: 'Chicago, IL',
    size: '1000-5000',
    industry: 'E-commerce'
  },
  {
    id: 'c10',
    name: 'SpaceX Technologies',
    logo: 'https://ui-avatars.com/api/?name=ST&background=1e40af&color=fff',
    description: 'Pioneering aerospace technology and space exploration.',
    website: 'https://spacextech.com',
    location: 'Hawthorne, CA',
    size: '5000+',
    industry: 'Aerospace'
  },
  {
    id: 'c11',
    name: 'Microsoft',
    logo: 'https://ui-avatars.com/api/?name=MS&background=0078d4&color=fff',
    description: 'Global technology leader empowering every person and organization on the planet.',
    website: 'https://microsoft.com',
    location: 'Redmond, WA',
    size: '10000+',
    industry: 'Technology'
  },
  {
    id: 'c12',
    name: 'Netflix',
    logo: 'https://ui-avatars.com/api/?name=NF&background=e50914&color=fff',
    description: 'World\'s leading streaming entertainment service with millions of subscribers.',
    website: 'https://netflix.com',
    location: 'Los Gatos, CA',
    size: '5000+',
    industry: 'Entertainment'
  },
  {
    id: 'c13',
    name: 'Stripe',
    logo: 'https://ui-avatars.com/api/?name=ST&background=635bff&color=fff',
    description: 'Financial infrastructure platform for the internet economy.',
    website: 'https://stripe.com',
    location: 'San Francisco, CA',
    size: '5000+',
    industry: 'FinTech'
  },
  {
    id: 'c14',
    name: 'Shopify',
    logo: 'https://ui-avatars.com/api/?name=SH&background=96bf48&color=fff',
    description: 'Commerce platform making it easy for anyone to start and grow a business.',
    website: 'https://shopify.com',
    location: 'Ottawa, Canada',
    size: '5000+',
    industry: 'E-commerce'
  },
  {
    id: 'c15',
    name: 'Slack',
    logo: 'https://ui-avatars.com/api/?name=SL&background=4a154b&color=fff',
    description: 'Business communication platform that brings teams together.',
    website: 'https://slack.com',
    location: 'San Francisco, CA',
    size: '1000-5000',
    industry: 'Technology'
  }
];

export const jobs: Job[] = [
  {
    id: 'j1',
    title: 'Senior React Developer',
    company: companies[0],
    description: 'We are looking for an experienced React developer to join our frontend team. You will be working on cutting-edge AI-powered applications that serve millions of users worldwide. The ideal candidate has strong experience with React, TypeScript, and modern frontend tooling.',
    requirements: [
      '5+ years of experience with React.js',
      'Strong TypeScript skills',
      'Experience with state management (Redux, Zustand)',
      'Familiarity with testing frameworks',
      'Excellent communication skills'
    ],
    skills: ['React', 'TypeScript', 'Redux', 'GraphQL', 'Jest'],
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 150000, max: 200000, currency: 'USD' },
    experience: '5+ years',
    postedAt: '2024-01-15',
    deadline: '2024-03-15',
    status: 'active',
    views: 1250,
    applications: 45,
    employerId: 'e1'
  },
  {
    id: 'j2',
    title: 'DevOps Engineer',
    company: companies[1],
    description: 'Join our DevOps team to build and maintain our cloud infrastructure. You will work with Kubernetes, Docker, and various CI/CD tools to ensure our systems are reliable and scalable.',
    requirements: [
      '3+ years of DevOps experience',
      'Strong knowledge of AWS or GCP',
      'Experience with Kubernetes and Docker',
      'Scripting skills (Python, Bash)',
      'Understanding of networking concepts'
    ],
    skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'Python'],
    location: 'Seattle, WA',
    type: 'full-time',
    salary: { min: 130000, max: 170000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-18',
    status: 'active',
    views: 890,
    applications: 32,
    employerId: 'e2'
  },
  {
    id: 'j3',
    title: 'Product Manager',
    company: companies[2],
    description: 'Lead product development for our digital payments platform. Work with engineering, design, and business teams to deliver innovative financial products.',
    requirements: [
      '4+ years of product management experience',
      'Experience in FinTech or payments',
      'Strong analytical skills',
      'Excellent stakeholder management',
      'MBA preferred'
    ],
    skills: ['Product Strategy', 'Agile', 'Data Analysis', 'User Research', 'Roadmapping'],
    location: 'New York, NY',
    type: 'full-time',
    salary: { min: 140000, max: 180000, currency: 'USD' },
    experience: '4+ years',
    postedAt: '2024-01-20',
    status: 'active',
    views: 2100,
    applications: 78,
    employerId: 'e3'
  },
  {
    id: 'j4',
    title: 'Full Stack Developer',
    company: companies[3],
    description: 'Build healthcare applications that make a difference. Work on both frontend and backend systems using modern technologies.',
    requirements: [
      '3+ years of full-stack development',
      'Experience with React and Node.js',
      'Database design skills',
      'HIPAA compliance knowledge is a plus',
      'Healthcare industry experience preferred'
    ],
    skills: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'REST APIs'],
    location: 'Boston, MA',
    type: 'full-time',
    salary: { min: 120000, max: 160000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-22',
    status: 'active',
    views: 650,
    applications: 28,
    employerId: 'e4'
  },
  {
    id: 'j5',
    title: 'UX Designer',
    company: companies[4],
    description: 'Design beautiful and intuitive learning experiences for our online education platform. Collaborate with product and engineering teams.',
    requirements: [
      '3+ years of UX design experience',
      'Proficiency in Figma',
      'Experience with user research',
      'Strong portfolio required',
      'EdTech experience is a plus'
    ],
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Usability Testing'],
    location: 'Austin, TX',
    type: 'full-time',
    salary: { min: 100000, max: 140000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-25',
    status: 'active',
    views: 1450,
    applications: 62,
    employerId: 'e5'
  },
  {
    id: 'j6',
    title: 'Data Scientist',
    company: companies[0],
    description: 'Apply machine learning to solve complex business problems. Work with large datasets and build predictive models.',
    requirements: [
      'MS/PhD in Computer Science, Statistics, or related field',
      'Strong Python and SQL skills',
      'Experience with ML frameworks',
      'Published research is a plus',
      'Strong communication skills'
    ],
    skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Machine Learning'],
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 160000, max: 220000, currency: 'USD' },
    experience: '4+ years',
    postedAt: '2024-01-10',
    status: 'active',
    views: 3200,
    applications: 156,
    employerId: 'e1'
  },
  {
    id: 'j7',
    title: 'Frontend Developer Intern',
    company: companies[4],
    description: 'Learn and grow with our engineering team. Work on real projects and gain hands-on experience with modern web technologies.',
    requirements: [
      'Currently pursuing CS degree',
      'Basic knowledge of HTML, CSS, JavaScript',
      'Familiarity with React is a plus',
      'Strong learning attitude',
      'Available for 3-6 months'
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
    location: 'Austin, TX',
    type: 'internship',
    salary: { min: 30000, max: 50000, currency: 'USD' },
    experience: '0-1 years',
    postedAt: '2024-01-28',
    status: 'active',
    views: 890,
    applications: 45,
    employerId: 'e5'
  },
  {
    id: 'j8',
    title: 'Remote Backend Engineer',
    company: companies[1],
    description: 'Build scalable backend services for our cloud platform. Fully remote position with flexible hours.',
    requirements: [
      '4+ years of backend development',
      'Experience with Go or Rust',
      'Microservices architecture experience',
      'Strong system design skills',
      'Self-motivated and organized'
    ],
    skills: ['Go', 'Rust', 'Microservices', 'gRPC', 'Redis'],
    location: 'Remote',
    type: 'remote',
    salary: { min: 140000, max: 190000, currency: 'USD' },
    experience: '4+ years',
    postedAt: '2024-01-12',
    status: 'active',
    views: 4500,
    applications: 234,
    employerId: 'e2'
  },
  {
    id: 'j9',
    title: 'Mobile App Developer',
    company: companies[5],
    description: 'Create stunning mobile games for iOS and Android platforms. Work with Unity and cutting-edge graphics technologies to deliver immersive gaming experiences.',
    requirements: [
      '3+ years of mobile game development',
      'Proficiency in Unity or Unreal Engine',
      'Experience with C# or C++',
      'Understanding of mobile performance optimization',
      'Portfolio of published games'
    ],
    skills: ['Unity', 'C#', 'iOS', 'Android', 'Game Design'],
    location: 'Los Angeles, CA',
    type: 'full-time',
    salary: { min: 110000, max: 160000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-28',
    status: 'active',
    views: 1890,
    applications: 67,
    employerId: 'e6'
  },
  {
    id: 'j10',
    title: 'Sustainability Engineer',
    company: companies[6],
    description: 'Design and implement renewable energy solutions. Work on solar, wind, and battery storage projects that make a real environmental impact.',
    requirements: [
      'BS/MS in Environmental or Electrical Engineering',
      '5+ years in renewable energy sector',
      'Experience with energy modeling software',
      'Project management skills',
      'Knowledge of environmental regulations'
    ],
    skills: ['Solar PV', 'Wind Energy', 'AutoCAD', 'Project Management', 'MATLAB'],
    location: 'Denver, CO',
    type: 'full-time',
    salary: { min: 95000, max: 140000, currency: 'USD' },
    experience: '5+ years',
    postedAt: '2024-01-26',
    status: 'active',
    views: 720,
    applications: 34,
    employerId: 'e7'
  },
  {
    id: 'j11',
    title: 'Cybersecurity Analyst',
    company: companies[7],
    description: 'Protect enterprise systems from cyber threats. Monitor security infrastructure, respond to incidents, and implement security best practices.',
    requirements: [
      '3+ years in cybersecurity',
      'CISSP or CEH certification preferred',
      'Experience with SIEM tools',
      'Knowledge of threat intelligence',
      'Strong analytical skills'
    ],
    skills: ['SIEM', 'Threat Analysis', 'Penetration Testing', 'Firewall', 'Incident Response'],
    location: 'Washington, DC',
    type: 'full-time',
    salary: { min: 120000, max: 165000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-24',
    status: 'active',
    views: 1560,
    applications: 89,
    employerId: 'e8'
  },
  {
    id: 'j12',
    title: 'E-commerce Product Manager',
    company: companies[8],
    description: 'Lead product strategy for our e-commerce platform serving millions of customers. Drive growth through data-driven decisions and innovative features.',
    requirements: [
      '5+ years of product management',
      'E-commerce industry experience required',
      'Strong data analysis skills',
      'Experience with A/B testing',
      'MBA preferred'
    ],
    skills: ['Product Strategy', 'E-commerce', 'Analytics', 'A/B Testing', 'SQL'],
    location: 'Chicago, IL',
    type: 'full-time',
    salary: { min: 145000, max: 195000, currency: 'USD' },
    experience: '5+ years',
    postedAt: '2024-01-23',
    status: 'active',
    views: 2340,
    applications: 112,
    employerId: 'e9'
  },
  {
    id: 'j13',
    title: 'Aerospace Software Engineer',
    company: companies[9],
    description: 'Develop flight software and control systems for next-generation spacecraft. Work on mission-critical systems that push the boundaries of space exploration.',
    requirements: [
      'MS/PhD in Aerospace or Computer Science',
      '5+ years of embedded systems experience',
      'Experience with real-time operating systems',
      'C/C++ expertise required',
      'Security clearance may be required'
    ],
    skills: ['C++', 'Embedded Systems', 'RTOS', 'Control Systems', 'MATLAB'],
    location: 'Hawthorne, CA',
    type: 'full-time',
    salary: { min: 170000, max: 250000, currency: 'USD' },
    experience: '5+ years',
    postedAt: '2024-01-21',
    status: 'active',
    views: 5600,
    applications: 287,
    employerId: 'e10'
  },
  {
    id: 'j14',
    title: 'Marketing Manager',
    company: companies[8],
    description: 'Drive brand awareness and customer acquisition through innovative marketing campaigns. Lead a team of marketers and manage multi-million dollar budgets.',
    requirements: [
      '6+ years of marketing experience',
      'Experience in e-commerce or retail',
      'Strong leadership skills',
      'Data-driven mindset',
      'Experience with digital marketing tools'
    ],
    skills: ['Digital Marketing', 'SEO', 'Google Ads', 'Social Media', 'Team Leadership'],
    location: 'Chicago, IL',
    type: 'full-time',
    salary: { min: 115000, max: 155000, currency: 'USD' },
    experience: '6+ years',
    postedAt: '2024-01-19',
    status: 'active',
    views: 1870,
    applications: 95,
    employerId: 'e9'
  },
  {
    id: 'j15',
    title: 'Part-time Content Writer',
    company: companies[4],
    description: 'Create engaging educational content for our online learning platform. Write course materials, blog posts, and marketing copy that inspires learners.',
    requirements: [
      '2+ years of content writing experience',
      'Strong research skills',
      'Experience in education or EdTech',
      'Excellent grammar and style',
      'Ability to explain complex topics simply'
    ],
    skills: ['Content Writing', 'SEO Writing', 'Research', 'Editing', 'WordPress'],
    location: 'Remote',
    type: 'part-time',
    salary: { min: 40000, max: 60000, currency: 'USD' },
    experience: '2+ years',
    postedAt: '2024-01-27',
    status: 'active',
    views: 980,
    applications: 156,
    employerId: 'e5'
  },
  {
    id: 'j16',
    title: 'QA Automation Engineer',
    company: companies[0],
    description: 'Build and maintain automated testing frameworks for our AI products. Ensure quality through comprehensive test coverage and continuous integration.',
    requirements: [
      '4+ years of QA experience',
      'Strong programming skills in Python or JavaScript',
      'Experience with Selenium, Cypress, or similar',
      'Knowledge of CI/CD pipelines',
      'API testing experience'
    ],
    skills: ['Selenium', 'Cypress', 'Python', 'Jenkins', 'API Testing'],
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 125000, max: 165000, currency: 'USD' },
    experience: '4+ years',
    postedAt: '2024-01-17',
    status: 'active',
    views: 1120,
    applications: 54,
    employerId: 'e1'
  },
  {
    id: 'j17',
    title: 'Cloud Solutions Architect',
    company: companies[1],
    description: 'Design and implement enterprise cloud architectures for Fortune 500 clients. Lead technical discussions and create scalable, secure solutions.',
    requirements: [
      '7+ years of IT experience',
      'AWS or Azure Solutions Architect certification',
      'Experience with enterprise architecture',
      'Strong client-facing skills',
      'Security and compliance knowledge'
    ],
    skills: ['AWS', 'Azure', 'Architecture Design', 'Terraform', 'Security'],
    location: 'Seattle, WA',
    type: 'full-time',
    salary: { min: 180000, max: 240000, currency: 'USD' },
    experience: '7+ years',
    postedAt: '2024-01-16',
    status: 'active',
    views: 2890,
    applications: 78,
    employerId: 'e2'
  },
  {
    id: 'j18',
    title: 'Financial Analyst',
    company: companies[2],
    description: 'Analyze financial data and create reports to support strategic decision-making. Work with cross-functional teams to optimize financial performance.',
    requirements: [
      '3+ years of financial analysis experience',
      'Advanced Excel and SQL skills',
      'Experience with financial modeling',
      'CFA or MBA preferred',
      'Strong attention to detail'
    ],
    skills: ['Financial Modeling', 'Excel', 'SQL', 'Tableau', 'FP&A'],
    location: 'New York, NY',
    type: 'full-time',
    salary: { min: 95000, max: 130000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-29',
    status: 'active',
    views: 1650,
    applications: 88,
    employerId: 'e3'
  },
  {
    id: 'j19',
    title: 'Senior Software Developer',
    company: companies[10],
    description: 'Join Microsoft\'s Azure team to build next-generation cloud services. Work on distributed systems that scale to millions of users worldwide. Collaborate with world-class engineers on cutting-edge technology.',
    requirements: [
      '6+ years of software development experience',
      'Strong proficiency in C#, Java, or Go',
      'Experience with distributed systems',
      'Knowledge of cloud platforms (Azure/AWS/GCP)',
      'Excellent problem-solving skills'
    ],
    skills: ['C#', 'Azure', 'Distributed Systems', '.NET', 'Microservices'],
    location: 'Redmond, WA',
    type: 'full-time',
    salary: { min: 180000, max: 250000, currency: 'USD' },
    experience: '6+ years',
    postedAt: '2024-01-30',
    status: 'active',
    views: 4200,
    applications: 189,
    employerId: 'e11'
  },
  {
    id: 'j20',
    title: 'Software Developer - Streaming Platform',
    company: companies[11],
    description: 'Build the technology that powers entertainment for 200+ million subscribers. Work on video streaming, content delivery, and personalization algorithms. Help shape the future of entertainment.',
    requirements: [
      '4+ years of software development experience',
      'Strong Java or Python skills',
      'Experience with high-scale systems',
      'Knowledge of streaming technologies',
      'Passion for entertainment and innovation'
    ],
    skills: ['Java', 'Python', 'AWS', 'Kafka', 'Microservices'],
    location: 'Los Gatos, CA',
    type: 'full-time',
    salary: { min: 200000, max: 300000, currency: 'USD' },
    experience: '4+ years',
    postedAt: '2024-01-29',
    status: 'active',
    views: 5800,
    applications: 312,
    employerId: 'e12'
  },
  {
    id: 'j21',
    title: 'Software Developer - Payments',
    company: companies[12],
    description: 'Build the financial infrastructure that powers internet commerce. Work on payment processing systems handling billions of dollars in transactions. Join a team obsessed with reliability and developer experience.',
    requirements: [
      '3+ years of software development experience',
      'Proficiency in Ruby, Go, or Java',
      'Experience with payment systems or FinTech',
      'Strong API design skills',
      'Security-minded approach to development'
    ],
    skills: ['Ruby', 'Go', 'PostgreSQL', 'Redis', 'API Design'],
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 170000, max: 230000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-28',
    status: 'active',
    views: 3400,
    applications: 145,
    employerId: 'e13'
  },
  {
    id: 'j22',
    title: 'Remote Software Developer',
    company: companies[13],
    description: 'Help millions of entrepreneurs build their businesses online. Work on Shopify\'s core platform, checkout systems, or merchant tools. Fully remote position with flexible hours and great work-life balance.',
    requirements: [
      '3+ years of web development experience',
      'Strong Ruby on Rails or Node.js skills',
      'Experience with React or Vue.js',
      'E-commerce experience is a plus',
      'Self-motivated and excellent communicator'
    ],
    skills: ['Ruby on Rails', 'React', 'GraphQL', 'MySQL', 'TypeScript'],
    location: 'Remote',
    type: 'remote',
    salary: { min: 140000, max: 200000, currency: 'USD' },
    experience: '3+ years',
    postedAt: '2024-01-27',
    status: 'active',
    views: 6200,
    applications: 423,
    employerId: 'e14'
  },
  {
    id: 'j23',
    title: 'Junior Software Developer',
    company: companies[14],
    description: 'Start your career at Slack and learn from experienced engineers. Work on real features used by millions of teams worldwide. Great mentorship program and opportunities for growth.',
    requirements: [
      '0-2 years of professional experience',
      'CS degree or equivalent experience',
      'Knowledge of JavaScript or Python',
      'Understanding of web fundamentals',
      'Eager to learn and grow'
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git'],
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 100000, max: 140000, currency: 'USD' },
    experience: '0-2 years',
    postedAt: '2024-01-30',
    status: 'active',
    views: 2900,
    applications: 267,
    employerId: 'e15'
  }
];

export const mockUsers: User[] = [
  {
    id: 'u1',
    email: 'john@example.com',
    name: 'John Smith',
    role: 'candidate',
    avatar: 'https://ui-avatars.com/api/?name=JS&background=14b8a6&color=fff',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate software developer with 5 years of experience in web technologies.',
    skills: ['React', 'TypeScript', 'Node.js', 'Python'],
    experience: '5 years',
    createdAt: '2024-01-01'
  },
  {
    id: 'e1',
    email: 'sarah@techvision.com',
    name: 'Sarah Johnson',
    role: 'employer',
    avatar: 'https://ui-avatars.com/api/?name=SJ&background=10b981&color=fff',
    company: companies[0],
    createdAt: '2023-06-15'
  },
  {
    id: 'r1',
    email: 'mike@recruiters.com',
    name: 'Mike Williams',
    role: 'recruiter',
    avatar: 'https://ui-avatars.com/api/?name=MW&background=f59e0b&color=fff',
    createdAt: '2023-08-20'
  },
  {
    id: 'a1',
    email: 'admin@workzen.com',
    name: 'Admin User',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=AU&background=ef4444&color=fff',
    createdAt: '2023-01-01'
  }
];

export const mockApplications: Application[] = [
  {
    id: 'app1',
    jobId: 'j1',
    job: jobs[0],
    candidateId: 'u1',
    candidate: mockUsers[0],
    resume: 'john_smith_resume.pdf',
    coverLetter: 'I am excited to apply for this position...',
    status: 'reviewing',
    appliedAt: '2024-01-20',
    updatedAt: '2024-01-22'
  },
  {
    id: 'app2',
    jobId: 'j4',
    job: jobs[3],
    candidateId: 'u1',
    candidate: mockUsers[0],
    resume: 'john_smith_resume.pdf',
    status: 'applied',
    appliedAt: '2024-01-25',
    updatedAt: '2024-01-25'
  },
  {
    id: 'app3',
    jobId: 'j6',
    job: jobs[5],
    candidateId: 'u1',
    candidate: mockUsers[0],
    resume: 'john_smith_resume.pdf',
    coverLetter: 'With my background in data science...',
    status: 'shortlisted',
    appliedAt: '2024-01-15',
    updatedAt: '2024-01-28'
  }
];
