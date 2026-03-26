export enum UserRole {
  GUEST = 'GUEST',
  APPLICANT = 'APPLICANT',
  CADET = 'CADET',
  STAFF = 'STAFF',
  ADMIN = 'ADMIN',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  nin?: string;
  cadetId?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface Faculty {
  id: string;
  name: string;
  description: string;
  departments: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  image?: string;
  category: string;
}

export interface CadetResult {
  semester: string;
  department: string;
  courses: {
    code: string;
    title: string;
    units: number;
    grade: string;
    score: number;
  }[];
  gpa: number;
  type: 'ACADEMIC' | 'POLICE';
}
