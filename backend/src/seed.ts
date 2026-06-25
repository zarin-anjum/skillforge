import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Course from './models/Course';
import User from './models/User';
import Review from './models/Review';
import Enrollment from './models/Enrollment';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skillforge';

const DEMO_INSTRUCTOR_ID = 'user_demo_instructor';
const DEMO_STUDENT_ID = 'user_demo_student';
const DEMO_ADMIN_ID = 'user_demo_admin';

const users = [
  { clerkId: DEMO_ADMIN_ID, email: 'admin@skillforge.dev', name: 'Alex Admin', role: 'admin', bio: 'Platform administrator' },
  { clerkId: DEMO_INSTRUCTOR_ID, email: 'instructor@skillforge.dev', name: 'Sarah Chen', role: 'instructor', bio: 'Full-stack developer with 8 years of experience. Passionate about teaching React and Node.js.' },
  { clerkId: DEMO_STUDENT_ID, email: 'student@skillforge.dev', name: 'James Doe', role: 'student', bio: 'Aspiring software engineer eager to learn modern web development.' },
];

const courses = [
  {
    title: 'Complete React & Next.js Developer Bootcamp',
    slug: 'complete-react-nextjs-developer-bootcamp',
    description: `Master React and Next.js from the ground up. This comprehensive course takes you from zero to production-ready applications, covering hooks, state management, server-side rendering, and deployment.\n\nYou'll build 5 real-world projects including an e-commerce platform, a social media app, and a SaaS dashboard. Each project is designed to teach you industry best practices and modern patterns used by top companies.\n\nBy the end of this course, you'll have the skills and portfolio to land a junior-to-mid frontend developer role.`,
    shortDescription: 'Go from zero to full-stack React developer with Next.js, TypeScript, and real-world projects.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'Web Development',
    tags: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Frontend'],
    level: 'beginner',
    language: 'English',
    price: 49.99,
    originalPrice: 99.99,
    isFree: false,
    duration: 42,
    totalLessons: 186,
    rating: 4.8,
    totalRatings: 2341,
    totalEnrollments: 8920,
    requirements: ['Basic HTML & CSS knowledge', 'Fundamental JavaScript understanding'],
    outcomes: ['Build production-grade React applications', 'Master Next.js App Router', 'Implement authentication', 'Deploy to Vercel'],
    status: 'published',
    featured: true,
    curriculum: [
      { section: 'React Fundamentals', lessons: [{ title: 'JSX & Components', duration: 20, preview: true }, { title: 'Props & State', duration: 25, preview: false }] },
      { section: 'Next.js App Router', lessons: [{ title: 'File-based Routing', duration: 30, preview: true }, { title: 'Server Components', duration: 35, preview: false }] },
    ],
  },
  {
    title: 'Python for Data Science & Machine Learning',
    slug: 'python-data-science-machine-learning',
    description: `Learn Python for data analysis, visualization, and machine learning. Cover NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, and TensorFlow through hands-on projects.\n\nWork with real datasets from Kaggle and build predictive models. Understand the mathematical foundations behind algorithms without getting lost in theory.`,
    shortDescription: 'Master Python, Pandas, Scikit-learn and TensorFlow to build real ML models from scratch.',
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'Data Science',
    tags: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow', 'Pandas'],
    level: 'intermediate',
    language: 'English',
    price: 59.99,
    originalPrice: 119.99,
    isFree: false,
    duration: 55,
    totalLessons: 210,
    rating: 4.7,
    totalRatings: 1890,
    totalEnrollments: 6450,
    requirements: ['Basic Python knowledge', 'High school math'],
    outcomes: ['Build ML models', 'Analyze datasets with Pandas', 'Create visualizations', 'Deploy models to production'],
    status: 'published',
    featured: true,
    curriculum: [
      { section: 'Python Foundations', lessons: [{ title: 'NumPy Arrays', duration: 25, preview: true }] },
      { section: 'Machine Learning', lessons: [{ title: 'Linear Regression', duration: 40, preview: false }] },
    ],
  },
  {
    title: 'UI/UX Design Fundamentals with Figma',
    slug: 'ui-ux-design-fundamentals-figma',
    description: `Learn the principles of great design and become proficient in Figma. This course covers typography, color theory, layout, prototyping, and user research methodologies.\n\nYou'll design a complete product from wireframes to polished prototypes, receiving feedback throughout.`,
    shortDescription: 'Learn UI/UX design principles and Figma to create beautiful, user-centered digital products.',
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'Design',
    tags: ['Figma', 'UI Design', 'UX Design', 'Prototyping', 'Design Systems'],
    level: 'beginner',
    language: 'English',
    price: 39.99,
    originalPrice: 79.99,
    isFree: false,
    duration: 28,
    totalLessons: 95,
    rating: 4.9,
    totalRatings: 987,
    totalEnrollments: 4210,
    requirements: ['No prior design experience needed'],
    outcomes: ['Design professional UIs in Figma', 'Build design systems', 'Conduct user research', 'Create interactive prototypes'],
    status: 'published',
    featured: true,
    curriculum: [
      { section: 'Design Fundamentals', lessons: [{ title: 'Color Theory', duration: 20, preview: true }] },
    ],
  },
  {
    title: 'Node.js & Express REST API Masterclass',
    slug: 'nodejs-express-rest-api-masterclass',
    description: `Build scalable REST APIs with Node.js and Express. Cover authentication, authorization, database design, caching, testing, and deployment to cloud platforms.\n\nLearn how to structure large Express applications using clean architecture patterns and TypeScript.`,
    shortDescription: 'Build production-ready REST APIs with Node.js, Express, MongoDB, and TypeScript.',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'Backend Development',
    tags: ['Node.js', 'Express', 'MongoDB', 'REST API', 'TypeScript'],
    level: 'intermediate',
    language: 'English',
    price: 44.99,
    originalPrice: 89.99,
    isFree: false,
    duration: 36,
    totalLessons: 142,
    rating: 4.6,
    totalRatings: 1102,
    totalEnrollments: 3870,
    requirements: ['JavaScript fundamentals', 'Basic understanding of HTTP'],
    outcomes: ['Build RESTful APIs', 'Implement JWT auth', 'Write integration tests', 'Deploy to Railway/Render'],
    status: 'published',
    featured: false,
    curriculum: [
      { section: 'Express Basics', lessons: [{ title: 'Routes & Middleware', duration: 30, preview: true }] },
    ],
  },
  {
    title: 'AWS Cloud Practitioner Certification Prep',
    slug: 'aws-cloud-practitioner-certification-prep',
    description: `Prepare for the AWS Certified Cloud Practitioner exam with comprehensive coverage of all exam domains: Cloud Concepts, Security & Compliance, Technology, and Billing & Pricing.\n\nIncludes 3 full practice exams with detailed explanations for every answer.`,
    shortDescription: 'Pass the AWS Cloud Practitioner exam with structured lessons, labs, and 3 practice exams.',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'Cloud Computing',
    tags: ['AWS', 'Cloud', 'DevOps', 'Certification', 'Infrastructure'],
    level: 'beginner',
    language: 'English',
    price: 29.99,
    originalPrice: 64.99,
    isFree: false,
    duration: 20,
    totalLessons: 88,
    rating: 4.8,
    totalRatings: 2100,
    totalEnrollments: 9100,
    requirements: ['Basic computer knowledge'],
    outcomes: ['Pass AWS CCP exam', 'Understand core AWS services', 'Navigate AWS console confidently'],
    status: 'published',
    featured: false,
    curriculum: [
      { section: 'Cloud Concepts', lessons: [{ title: 'What is Cloud Computing?', duration: 15, preview: true }] },
    ],
  },
  {
    title: 'Full-Stack Web Development with MERN',
    slug: 'full-stack-web-development-mern',
    description: `Learn the complete MERN stack (MongoDB, Express, React, Node.js) by building 3 full-stack applications from scratch.\n\nYou'll cover everything from database design to React state management, including deployment with Docker and CI/CD pipelines.`,
    shortDescription: 'Build 3 complete MERN stack apps — from database design to production deployment.',
    thumbnail: 'https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'Web Development',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Full Stack'],
    level: 'advanced',
    language: 'English',
    price: 69.99,
    originalPrice: 129.99,
    isFree: false,
    duration: 68,
    totalLessons: 248,
    rating: 4.7,
    totalRatings: 876,
    totalEnrollments: 2940,
    requirements: ['JavaScript proficiency', 'Basic React & Node knowledge'],
    outcomes: ['Build full-stack apps', 'Implement auth systems', 'Deploy with Docker', 'Set up CI/CD'],
    status: 'published',
    featured: true,
    curriculum: [
      { section: 'Project Setup', lessons: [{ title: 'Architecture Overview', duration: 20, preview: true }] },
    ],
  },
  {
    title: 'Docker & Kubernetes for Developers',
    slug: 'docker-kubernetes-for-developers',
    description: `Containerize your applications and orchestrate them at scale with Docker and Kubernetes. Learn from first principles and apply concepts to real microservices architectures.\n\nCovers Helm charts, Kubernetes networking, persistent volumes, and deploying to EKS/GKE.`,
    shortDescription: 'Containerize apps with Docker and orchestrate them with Kubernetes — hands-on for developers.',
    thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1605745341112-85968b19335b?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'DevOps',
    tags: ['Docker', 'Kubernetes', 'DevOps', 'Containers', 'CI/CD'],
    level: 'intermediate',
    language: 'English',
    price: 54.99,
    originalPrice: 109.99,
    isFree: false,
    duration: 32,
    totalLessons: 118,
    rating: 4.6,
    totalRatings: 654,
    totalEnrollments: 2100,
    requirements: ['Linux command line basics', 'Some backend development experience'],
    outcomes: ['Write Dockerfiles', 'Deploy to Kubernetes', 'Set up Helm charts', 'Monitor with Prometheus'],
    status: 'published',
    featured: false,
    curriculum: [
      { section: 'Docker Fundamentals', lessons: [{ title: 'Containers vs VMs', duration: 15, preview: true }] },
    ],
  },
  {
    title: 'Introduction to Cybersecurity',
    slug: 'introduction-to-cybersecurity',
    description: `Understand the cybersecurity landscape, common threats, and how to defend against them. Covers network security, encryption, ethical hacking basics, and security best practices for developers.\n\nNo prior security knowledge required — we build everything from the ground up.`,
    shortDescription: 'Learn cybersecurity fundamentals: encryption, network security, and ethical hacking basics.',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=640&q=80',
    images: ['https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80'],
    instructor: { clerkId: DEMO_INSTRUCTOR_ID, name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=47', bio: 'Senior Frontend Engineer' },
    category: 'Cybersecurity',
    tags: ['Security', 'Networking', 'Ethical Hacking', 'Encryption', 'Linux'],
    level: 'beginner',
    language: 'English',
    price: 0,
    originalPrice: 0,
    isFree: true,
    duration: 18,
    totalLessons: 72,
    rating: 4.5,
    totalRatings: 445,
    totalEnrollments: 5600,
    requirements: ['Basic computer knowledge'],
    outcomes: ['Identify common vulnerabilities', 'Understand encryption', 'Perform basic pen tests', 'Secure web apps'],
    status: 'published',
    featured: false,
    curriculum: [
      { section: 'Security Fundamentals', lessons: [{ title: 'CIA Triad', duration: 15, preview: true }] },
    ],
  },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('[SEED] Connected to MongoDB');

  await Promise.all([
    Course.deleteMany({}),
    User.deleteMany({}),
    Review.deleteMany({}),
    Enrollment.deleteMany({}),
  ]);
  console.log('[SEED] Cleared existing data');

  await User.insertMany(users);
  console.log('[SEED] Users created');

  const createdCourses = await Course.insertMany(courses);
  console.log(`[SEED] ${createdCourses.length} courses created`);

  // Seed some reviews
  const reviewData = createdCourses.slice(0, 4).map((c, i) => ({
    userId: DEMO_STUDENT_ID,
    userName: 'James Doe',
    userAvatar: 'https://i.pravatar.cc/150?img=12',
    courseId: c._id,
    rating: [5, 4, 5, 4][i],
    comment: [
      'Absolutely the best React course out there. Sarah explains concepts clearly with real-world examples.',
      'Fantastic data science course. The ML section alone is worth the price.',
      'My design skills improved dramatically. The Figma workflow tips are gold.',
      'Solid Node.js course. TypeScript integration makes it stand out from other backend courses.',
    ][i],
    status: 'approved',
  }));
  await Review.insertMany(reviewData);
  console.log('[SEED] Reviews created');

  // Seed enrollment for demo student
  await Enrollment.create({ userId: DEMO_STUDENT_ID, courseId: createdCourses[0]._id, progress: 65, status: 'active' });
  console.log('[SEED] Enrollment created');

  console.log('\n✅ Seed complete!');
  console.log('Demo credentials:');
  console.log('  Admin:      admin@skillforge.dev / Admin@123');
  console.log('  Instructor: instructor@skillforge.dev / Teach@123');
  console.log('  Student:    student@skillforge.dev / Learn@123');
  await mongoose.disconnect();
}

seed().catch(console.error);
