// Mock User Data
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  jobTitle?: string;
  company?: string;
  streak: number;
  totalHours: number;
  skillsCompleted: number;
  level: string;
  joinedDate: string;
}

export const mockUser: User = {
  id: "1",
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  bio: "Passionate learner focused on full-stack development and AI/ML",
  jobTitle: "Software Developer",
  company: "TechCorp Inc.",
  streak: 15,
  totalHours: 127,
  skillsCompleted: 24,
  level: "Intermediate",
  joinedDate: "2024-06-15",
};

// Mock Courses Data
export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  progress?: number;
  enrolled?: boolean;
  rating: number;
  students: number;
}

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Complete React Developer Course",
    description: "Master React from basics to advanced concepts including hooks, context, and Redux",
    instructor: "Sarah Wilson",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    duration: "24 hours",
    difficulty: "Intermediate",
    category: "Web Dev",
    progress: 65,
    enrolled: true,
    rating: 4.8,
    students: 15420,
  },
  {
    id: "2",
    title: "Python for Data Science",
    description: "Learn Python programming with focus on data analysis, pandas, and visualization",
    instructor: "Dr. Michael Chen",
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400",
    duration: "32 hours",
    difficulty: "Beginner",
    category: "Data Science",
    progress: 30,
    enrolled: true,
    rating: 4.9,
    students: 28750,
  },
  {
    id: "3",
    title: "Machine Learning Fundamentals",
    description: "Introduction to ML algorithms, neural networks, and deep learning basics",
    instructor: "Prof. Emily Zhang",
    thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400",
    duration: "40 hours",
    difficulty: "Advanced",
    category: "AI/ML",
    rating: 4.7,
    students: 12300,
  },
  {
    id: "4",
    title: "Docker & Kubernetes Masterclass",
    description: "Container orchestration, deployment strategies, and cloud-native development",
    instructor: "James Rodriguez",
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400",
    duration: "28 hours",
    difficulty: "Intermediate",
    category: "DevOps",
    rating: 4.6,
    students: 8920,
  },
  {
    id: "5",
    title: "React Native Mobile Development",
    description: "Build cross-platform mobile apps with React Native and Expo",
    instructor: "Lisa Park",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
    duration: "36 hours",
    difficulty: "Intermediate",
    category: "Mobile",
    rating: 4.8,
    students: 11200,
  },
  {
    id: "6",
    title: "UI/UX Design Principles",
    description: "Master design thinking, wireframing, prototyping, and user research",
    instructor: "Amanda Foster",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    duration: "20 hours",
    difficulty: "Beginner",
    category: "Design",
    rating: 4.9,
    students: 19500,
  },
  {
    id: "7",
    title: "Node.js Backend Development",
    description: "Build scalable backend services with Node.js, Express, and MongoDB",
    instructor: "David Kim",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400",
    duration: "30 hours",
    difficulty: "Intermediate",
    category: "Web Dev",
    rating: 4.7,
    students: 14800,
  },
  {
    id: "8",
    title: "AWS Cloud Practitioner",
    description: "Cloud computing fundamentals and AWS services overview",
    instructor: "Robert Taylor",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400",
    duration: "18 hours",
    difficulty: "Beginner",
    category: "DevOps",
    rating: 4.5,
    students: 22100,
  },
  {
    id: "9",
    title: "TypeScript Advanced Patterns",
    description: "Deep dive into TypeScript generics, decorators, and advanced type systems",
    instructor: "Chris Anderson",
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400",
    duration: "16 hours",
    difficulty: "Advanced",
    category: "Web Dev",
    rating: 4.8,
    students: 7650,
  },
];

// Mock Roadmaps Data
export interface Roadmap {
  id: string;
  title: string;
  description: string;
  duration: string;
  skillCount: number;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  progress?: number;
  milestones: string[];
}

export const mockRoadmaps: Roadmap[] = [
  {
    id: "1",
    title: "Frontend Developer",
    description: "Master HTML, CSS, JavaScript, and modern frameworks to become a professional frontend developer",
    duration: "6 months",
    skillCount: 15,
    category: "Web Development",
    difficulty: "Beginner",
    progress: 45,
    milestones: ["HTML/CSS Basics", "JavaScript Fundamentals", "React Framework", "State Management", "Testing"],
  },
  {
    id: "2",
    title: "Backend Developer",
    description: "Learn server-side programming, databases, APIs, and system design",
    duration: "8 months",
    skillCount: 18,
    category: "Web Development",
    difficulty: "Intermediate",
    progress: 20,
    milestones: ["Node.js Basics", "Database Design", "REST APIs", "Authentication", "Deployment"],
  },
  {
    id: "3",
    title: "Data Scientist",
    description: "Master statistics, machine learning, and data visualization for data-driven insights",
    duration: "12 months",
    skillCount: 22,
    category: "Data Science",
    difficulty: "Advanced",
    milestones: ["Python & Statistics", "Data Wrangling", "Machine Learning", "Deep Learning", "MLOps"],
  },
  {
    id: "4",
    title: "DevOps Engineer",
    description: "Learn CI/CD, containerization, cloud platforms, and infrastructure as code",
    duration: "9 months",
    skillCount: 16,
    category: "DevOps",
    difficulty: "Intermediate",
    milestones: ["Linux & Networking", "Docker & Kubernetes", "CI/CD Pipelines", "Cloud Platforms", "Monitoring"],
  },
  {
    id: "5",
    title: "Mobile App Developer",
    description: "Build native and cross-platform mobile applications for iOS and Android",
    duration: "7 months",
    skillCount: 14,
    category: "Mobile",
    difficulty: "Intermediate",
    milestones: ["Mobile UI/UX", "React Native", "Native APIs", "App Store Deployment", "Performance"],
  },
  {
    id: "6",
    title: "AI/ML Engineer",
    description: "Deep dive into artificial intelligence, neural networks, and production ML systems",
    duration: "14 months",
    skillCount: 25,
    category: "AI/ML",
    difficulty: "Advanced",
    milestones: ["Math Foundations", "Classical ML", "Deep Learning", "NLP/Computer Vision", "ML Systems"],
  },
  {
    id: "7",
    title: "Full Stack Developer",
    description: "Comprehensive path covering both frontend and backend development",
    duration: "10 months",
    skillCount: 20,
    category: "Web Development",
    difficulty: "Intermediate",
    milestones: ["Frontend Basics", "Backend Basics", "Databases", "APIs", "Deployment"],
  },
  {
    id: "8",
    title: "Cybersecurity Specialist",
    description: "Learn ethical hacking, security protocols, and vulnerability assessment",
    duration: "11 months",
    skillCount: 19,
    category: "Security",
    difficulty: "Advanced",
    milestones: ["Network Security", "Ethical Hacking", "Cryptography", "Incident Response", "Compliance"],
  },
];

// Mock Weekly Progress Data
export interface WeeklyProgress {
  day: string;
  hours: number;
  [key: string]: string | number;
}

export const mockWeeklyProgress: WeeklyProgress[] = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 3.0 },
  { day: "Wed", hours: 1.5 },
  { day: "Thu", hours: 4.0 },
  { day: "Fri", hours: 2.0 },
  { day: "Sat", hours: 5.5 },
  { day: "Sun", hours: 3.5 },
];

// Mock Monthly Progress Data
export const mockMonthlyProgress = [
  { month: "Jan", hours: 45 },
  { month: "Feb", hours: 52 },
  { month: "Mar", hours: 38 },
  { month: "Apr", hours: 65 },
  { month: "May", hours: 58 },
  { month: "Jun", hours: 72 },
];

// Generate Activity Heatmap Data (last 12 months)
export interface ActivityDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  hours: number;
}

export const generateHeatmapData = (): ActivityDay[] => {
  const data: ActivityDay[] = [];
  const today = new Date();
  
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const randomLevel = Math.floor(Math.random() * 5) as 0 | 1 | 2 | 3 | 4;
    const hours = randomLevel === 0 ? 0 : randomLevel * 0.5 + Math.random() * 2;
    
    data.push({
      date: date.toISOString().split("T")[0],
      level: randomLevel,
      hours: Math.round(hours * 10) / 10,
    });
  }
  
  return data;
};

// Mock Interview Questions
export interface InterviewQuestion {
  id: string;
  question: string;
  category: "Behavioral" | "Technical" | "System Design";
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedTime: string;
  sampleAnswer?: string;
}

export const mockInterviewQuestions: InterviewQuestion[] = [
  {
    id: "1",
    question: "Tell me about yourself and your background in software development.",
    category: "Behavioral",
    difficulty: "Easy",
    estimatedTime: "3-5 min",
  },
  {
    id: "2",
    question: "Describe a challenging project you worked on and how you overcame obstacles.",
    category: "Behavioral",
    difficulty: "Medium",
    estimatedTime: "5-7 min",
  },
  {
    id: "3",
    question: "Explain the difference between REST and GraphQL APIs.",
    category: "Technical",
    difficulty: "Medium",
    estimatedTime: "5-7 min",
  },
  {
    id: "4",
    question: "What is the virtual DOM in React and why is it important?",
    category: "Technical",
    difficulty: "Easy",
    estimatedTime: "3-5 min",
  },
  {
    id: "5",
    question: "Design a URL shortening service like bit.ly.",
    category: "System Design",
    difficulty: "Hard",
    estimatedTime: "30-45 min",
  },
  {
    id: "6",
    question: "How would you design a real-time chat application?",
    category: "System Design",
    difficulty: "Hard",
    estimatedTime: "30-45 min",
  },
  {
    id: "7",
    question: "Explain closures in JavaScript with examples.",
    category: "Technical",
    difficulty: "Medium",
    estimatedTime: "5-7 min",
  },
  {
    id: "8",
    question: "How do you handle conflicts with team members?",
    category: "Behavioral",
    difficulty: "Medium",
    estimatedTime: "5-7 min",
  },
  {
    id: "9",
    question: "What is the time complexity of common sorting algorithms?",
    category: "Technical",
    difficulty: "Medium",
    estimatedTime: "5-7 min",
  },
  {
    id: "10",
    question: "Design a distributed cache system.",
    category: "System Design",
    difficulty: "Hard",
    estimatedTime: "30-45 min",
  },
  {
    id: "11",
    question: "Tell me about a time you failed and what you learned from it.",
    category: "Behavioral",
    difficulty: "Medium",
    estimatedTime: "5-7 min",
  },
  {
    id: "12",
    question: "Explain database indexing and when to use it.",
    category: "Technical",
    difficulty: "Medium",
    estimatedTime: "5-7 min",
  },
];

// Mock Community Posts
export interface CommunityPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    level: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  tags: string[];
}

export const mockCommunityPosts: CommunityPost[] = [
  {
    id: "1",
    author: {
      name: "Sarah Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      level: "Advanced",
    },
    content: "Just completed the Machine Learning Fundamentals course! The neural networks section was particularly enlightening. Highly recommend it to anyone looking to break into AI/ML. 🚀",
    timestamp: "2 hours ago",
    likes: 42,
    comments: 8,
    tags: ["AI/ML", "Course Review"],
  },
  {
    id: "2",
    author: {
      name: "Mike Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
      level: "Intermediate",
    },
    content: "Day 30 of my coding streak! 🔥 Consistency is key. What keeps everyone else motivated to learn every day?",
    timestamp: "5 hours ago",
    likes: 128,
    comments: 24,
    tags: ["Motivation", "Streak"],
  },
  {
    id: "3",
    author: {
      name: "Emily Rodriguez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      level: "Beginner",
    },
    content: "Can anyone recommend good resources for learning TypeScript? I'm coming from a JavaScript background and want to make the transition smoothly.",
    timestamp: "8 hours ago",
    likes: 35,
    comments: 15,
    tags: ["TypeScript", "Help"],
  },
  {
    id: "4",
    author: {
      name: "David Kim",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      level: "Advanced",
    },
    content: "Pro tip: When learning system design, start by understanding the basic components (load balancers, caches, databases) before diving into complex architectures. It makes everything click! 💡",
    timestamp: "1 day ago",
    likes: 256,
    comments: 31,
    tags: ["System Design", "Tips"],
  },
  {
    id: "5",
    author: {
      name: "Lisa Wang",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
      level: "Intermediate",
    },
    content: "Just landed my first developer job! Thank you to this amazing community for all the support and resources. The interview practice feature was a game-changer! 🎉",
    timestamp: "2 days ago",
    likes: 412,
    comments: 67,
    tags: ["Success Story", "Career"],
  },
];

// Mock Resources
export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "Article" | "Video" | "Tool" | "Book";
  url: string;
  thumbnail: string;
  topic: string;
  bookmarked?: boolean;
}

export const mockResources: Resource[] = [
  {
    id: "1",
    title: "The Complete Guide to React Hooks",
    description: "Deep dive into useState, useEffect, useContext, and custom hooks",
    type: "Article",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300",
    topic: "React",
    bookmarked: true,
  },
  {
    id: "2",
    title: "System Design Interview Crash Course",
    description: "45-minute video covering essential system design concepts",
    type: "Video",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300",
    topic: "System Design",
  },
  {
    id: "3",
    title: "Clean Code by Robert C. Martin",
    description: "A handbook of agile software craftsmanship",
    type: "Book",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300",
    topic: "Best Practices",
    bookmarked: true,
  },
  {
    id: "4",
    title: "VS Code Productivity Tips",
    description: "Master keyboard shortcuts and extensions for faster coding",
    type: "Article",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300",
    topic: "Tools",
  },
  {
    id: "5",
    title: "Figma for Developers",
    description: "Design tool essentials for frontend developers",
    type: "Tool",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=300",
    topic: "Design",
  },
  {
    id: "6",
    title: "Docker Fundamentals",
    description: "Container basics, Dockerfile creation, and Docker Compose",
    type: "Video",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=300",
    topic: "DevOps",
  },
  {
    id: "7",
    title: "JavaScript: The Good Parts",
    description: "Classic book on JavaScript best practices",
    type: "Book",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=300",
    topic: "JavaScript",
  },
  {
    id: "8",
    title: "GitHub Copilot Guide",
    description: "How to effectively use AI-powered code completion",
    type: "Tool",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=300",
    topic: "Tools",
  },
  {
    id: "9",
    title: "CSS Grid Complete Guide",
    description: "Master CSS Grid layout with practical examples",
    type: "Article",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=300",
    topic: "CSS",
  },
  {
    id: "10",
    title: "Introduction to GraphQL",
    description: "Learn GraphQL basics and integrate with React",
    type: "Video",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300",
    topic: "APIs",
  },
  {
    id: "11",
    title: "The Pragmatic Programmer",
    description: "Timeless advice for becoming a better developer",
    type: "Book",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300",
    topic: "Best Practices",
  },
  {
    id: "12",
    title: "Postman API Testing",
    description: "Comprehensive guide to API testing with Postman",
    type: "Tool",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300",
    topic: "APIs",
  },
];

// Mock Daily Tasks
export interface DailyTask {
  id: string;
  title: string;
  description: string;
  estimatedTime: string;
  completed: boolean;
  type: "course" | "practice" | "quiz";
}

export const mockDailyTasks: DailyTask[] = [
  {
    id: "1",
    title: "Complete React Hooks Module",
    description: "Finish the useState and useEffect sections",
    estimatedTime: "45 min",
    completed: false,
    type: "course",
  },
  {
    id: "2",
    title: "Practice Array Methods",
    description: "Solve 3 coding challenges using map, filter, reduce",
    estimatedTime: "30 min",
    completed: false,
    type: "practice",
  },
  {
    id: "3",
    title: "JavaScript Fundamentals Quiz",
    description: "Test your knowledge on closures and scope",
    estimatedTime: "15 min",
    completed: true,
    type: "quiz",
  },
  {
    id: "4",
    title: "Watch TypeScript Generics Video",
    description: "Advanced TypeScript patterns lesson",
    estimatedTime: "25 min",
    completed: false,
    type: "course",
  },
];

// Mock Skills for Skill Gap Analysis
export interface Skill {
  name: string;
  currentLevel: number;
  requiredLevel: number;
  category: string;
}

export const mockSkillsGap: Skill[] = [
  { name: "JavaScript", currentLevel: 80, requiredLevel: 90, category: "Languages" },
  { name: "TypeScript", currentLevel: 60, requiredLevel: 85, category: "Languages" },
  { name: "React", currentLevel: 75, requiredLevel: 90, category: "Frameworks" },
  { name: "Node.js", currentLevel: 50, requiredLevel: 80, category: "Backend" },
  { name: "SQL", currentLevel: 40, requiredLevel: 70, category: "Databases" },
  { name: "Git", currentLevel: 85, requiredLevel: 85, category: "Tools" },
  { name: "Docker", currentLevel: 30, requiredLevel: 60, category: "DevOps" },
  { name: "Testing", currentLevel: 45, requiredLevel: 75, category: "Quality" },
];

// Mock Testimonials
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

export const mockTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Jennifer Martinez",
    role: "Senior Software Engineer",
    company: "Google",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer",
    quote: "AI-Skill-Path-Generator transformed my career. The personalized roadmap helped me land my dream job in just 6 months!",
  },
  {
    id: "2",
    name: "Michael Thompson",
    role: "Full Stack Developer",
    company: "Stripe",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    quote: "The skill gap analysis feature is incredibly accurate. It identified exactly what I needed to learn and provided the perfect resources.",
  },
  {
    id: "3",
    name: "Sarah Lee",
    role: "Data Scientist",
    company: "Netflix",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SarahLee",
    quote: "The interview practice module gave me the confidence I needed. The AI feedback was spot-on and helped me prepare effectively.",
  },
];

// Mock Leaderboard
export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  points: number;
  streak: number;
}

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Alex Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AlexC", points: 2850, streak: 45 },
  { rank: 2, name: "Maria Garcia", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria", points: 2720, streak: 38 },
  { rank: 3, name: "James Wilson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James", points: 2650, streak: 42 },
  { rank: 4, name: "Priya Sharma", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya", points: 2480, streak: 31 },
  { rank: 5, name: "Tom Anderson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tom", points: 2350, streak: 28 },
];

// Mock Achievements
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export const mockAchievements: Achievement[] = [
  { id: "1", title: "First Steps", description: "Complete your first lesson", icon: "🎯", earned: true, earnedDate: "2024-06-20" },
  { id: "2", title: "Week Warrior", description: "Maintain a 7-day streak", icon: "🔥", earned: true, earnedDate: "2024-07-01" },
  { id: "3", title: "Knowledge Seeker", description: "Complete 10 courses", icon: "📚", earned: true, earnedDate: "2024-08-15" },
  { id: "4", title: "Code Master", description: "Solve 50 coding challenges", icon: "💻", earned: false },
  { id: "5", title: "Community Star", description: "Get 100 likes on posts", icon: "⭐", earned: false },
  { id: "6", title: "Interview Pro", description: "Complete 20 mock interviews", icon: "🎤", earned: true, earnedDate: "2024-09-10" },
];
