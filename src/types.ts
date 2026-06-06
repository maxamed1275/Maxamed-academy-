export interface CourseResource {
  name: string;
  type: 'pdf' | 'docx' | 'zip' | 'link';
  url: string;
  size?: string;
}

export interface Course {
  id: string;
  title: string;
  level: 'Bilowga' | 'Dhexdhexaad' | 'Horumarsan' | 'Dhammaan Heerarka' | 'Form 1' | 'Form 2' | 'Form 3' | 'Form 4';
  description: string;
  duration: string;
  students: number;
  rating: number;
  icon: string;
  modulesCount?: number;
  lessonsCount?: number;
  progressPercent?: number;
  videoUrl?: string;
  pdfUrl?: string;
  pdfName?: string;
  assignmentText?: string;
  status?: string;
  resources?: CourseResource[];
  syllabus?: string[];
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarSymbol: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  course: string;
  avatarSymbol: string;
  rating: number;
}

export interface Step {
  id: string;
  num: string;
  title: string;
  description: string;
}

export interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  course: string;
  date: string;
}

export interface AssignmentSubmission {
  id: string;
  studentName: string;
  studentPhone: string;
  courseTitle: string;
  assignmentText: string;
  responseBody: string;
  date: string;
}
