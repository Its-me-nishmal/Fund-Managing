
export enum Role {
  ADMIN = 'admin',
  STUDENT = 'student'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

export enum TransactionStatus {
  COMPLETED = 'Completed',
  PENDING = 'Pending',
  CANCELLED = 'Cancelled'
}

export interface Transaction {
  id: string;
  studentName: string;
  studentId: string;
  date: string;
  amount: number;
  type: 'Incoming' | 'Outgoing';
  status: TransactionStatus;
  purpose: string;
}

export enum RequestStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  DENIED = 'Denied'
}

export interface MoneyRequest {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  reason: string;
  date: string;
  status: RequestStatus;
}

export interface Student {
  id: string;
  name: string;
  class: 'Class A' | 'Class B' | 'Class C';
  totalFunds: number;
  recentActivity: string;
  avatarUrl: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}
