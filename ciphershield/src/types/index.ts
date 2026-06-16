export type UserRole = "guest" | "client" | "admin";

export type EnrollmentStatus =
  | "submitted"
  | "in_review"
  | "testing_started"
  | "report_preparation"
  | "completed"
  | "cancelled";

export type ContactType = "contact" | "quote" | "audit";
export type ContactStatus = "new" | "in_progress" | "resolved";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string;
  isVerified: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DashboardStats {
  activeServices: number;
  completedServices: number;
  pendingRequests: number;
  unreadNotifications: number;
  unreadMessages: number;
}

export interface AdminStats {
  totalUsers: number;
  totalEnrollments: number;
  activeProjects: number;
  revenue: number;
  recentActivities: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: string;
  description: string;
  createdAt: string;
  user?: string;
}

export interface ServiceData {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  duration: string;
  icon: string;
  overview: string;
  methodology: string[];
  scope: string[];
  deliverables: string[];
  standards: string[];
  sampleFindings: string[];
  faqs: { question: string; answer: string }[];
  isPublished: boolean;
  image?: string;
  pdfUrl?: string;
}

export interface MessageAttachment {
  filename: string;
  url: string;
  size: number;
  mimeType: string;
}
