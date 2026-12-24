import { Course } from "../models/course";

export const courses: Course[] = [
  {
    id: 1,
    title: 'Introduction to Web Development' ,
    description: 'Learn the fundamentals of HTML, CSS, JavaScript, and Web Development.',
    trainingCenterId: 1,
    trainerId: 1,
    trainingHours: 40,
    startDate: '10-01-2026',
    endDate:'10-02-2026'
  },
  {
  id: 2,
    title: 'Graphic Design Fundamentals',
    description: 'Learn graphic design principles, color, typography, and visual communication.',
    trainingCenterId: 2,
    trainerId: 2,
    trainingHours: 30,
    startDate: '01-02-2026',
    endDate: '25-02-2026'
  },
  {
  id: 3,
    title: 'English Language Skills',
    description: 'Improve English speaking, writing, listening, and communication skills.',
    trainingCenterId: 5,
    trainerId: 3,
    trainingHours: 35,
    startDate: '01-03-2026',
    endDate: '28-02-2026'
  },
  {
  id: 4,
    title: 'Business Management Basics',
    description: 'Understand business planning, leadership, and management fundamentals.',
    trainingCenterId: 3,
    trainerId: 4,
    trainingHours: 45,
    startDate: '05-04-2026',
    endDate: '05-05-2026'
  },
  {
  id: 5,
    title: 'Digital Marketing Strategies',
    description: 'Explore digital marketing, social media, and online marketing strategies.',
    trainingCenterId: 6,
    trainerId: 5,
    trainingHours: 25,
    startDate: '10-05-2026',
    endDate: '30-05-2026'
  },
  {
  id: 6,
    title: 'Cybersecurity Essentials',
    description: 'Learn basic cybersecurity concepts, online safrty, and threat prevention.',
    trainingCenterId: 4,
    trainerId: 6,
    trainingHours: 40,
    startDate: '01-06-2026',
    endDate: '01-07-2026'
  }
];
