
import { Student, Transaction, MoneyRequest, User, Role, TransactionStatus, RequestStatus } from '../types';

export const MOCK_ADMIN: User = {
    id: 'admin01',
    name: 'Dr. Evelyn Reed',
    email: 'admin@college.edu',
    role: Role.ADMIN,
    avatarUrl: 'https://picsum.photos/seed/admin/100/100'
};

export const MOCK_STUDENT: User = {
    id: 'student01',
    name: 'Alex Johnson',
    email: 'alex.j@college.edu',
    role: Role.STUDENT,
    avatarUrl: 'https://picsum.photos/seed/student01/100/100'
};

export const STUDENTS: Student[] = [
    { id: 'student01', name: 'Alex Johnson', class: 'Class A', totalFunds: 1250.75, recentActivity: 'Request Pending', avatarUrl: 'https://picsum.photos/seed/student01/100/100' },
    { id: 'student02', name: 'Maria Garcia', class: 'Class B', totalFunds: 850.00, recentActivity: 'Expense Added', avatarUrl: 'https://picsum.photos/seed/student02/100/100' },
    { id: 'student03', name: 'Chen Wei', class: 'Class A', totalFunds: 2300.50, recentActivity: 'Funds Added', avatarUrl: 'https://picsum.photos/seed/student03/100/100' },
    { id: 'student04', name: 'Fatima Al-Sayed', class: 'Class C', totalFunds: 500.25, recentActivity: 'Request Approved', avatarUrl: 'https://picsum.photos/seed/student04/100/100' },
    { id: 'student05', name: 'David Smith', class: 'Class B', totalFunds: 1780.00, recentActivity: 'No new activity', avatarUrl: 'https://picsum.photos/seed/student05/100/100' },
    { id: 'student06', name: 'Yuki Tanaka', class: 'Class C', totalFunds: 990.80, recentActivity: 'Request Denied', avatarUrl: 'https://picsum.photos/seed/student06/100/100' },
];

export const TRANSACTIONS: Transaction[] = [
    { id: 'txn001', studentName: 'Alex Johnson', studentId: 'student01', date: '2023-10-26', amount: 50.00, type: 'Outgoing', status: TransactionStatus.COMPLETED, purpose: 'Textbooks' },
    { id: 'txn002', studentName: 'Maria Garcia', studentId: 'student02', date: '2023-10-25', amount: 200.00, type: 'Incoming', status: TransactionStatus.COMPLETED, purpose: 'Scholarship' },
    { id: 'txn003', studentName: 'Chen Wei', studentId: 'student03', date: '2023-10-25', amount: 75.50, type: 'Outgoing', status: TransactionStatus.PENDING, purpose: 'Lab Fees' },
    { id: 'txn004', studentName: 'Fatima Al-Sayed', studentId: 'student04', date: '2023-10-24', amount: 120.00, type: 'Outgoing', status: TransactionStatus.COMPLETED, purpose: 'Art Supplies' },
    { id: 'txn005', studentName: 'Alex Johnson', studentId: 'student01', date: '2023-10-23', amount: 300.00, type: 'Incoming', status: TransactionStatus.COMPLETED, purpose: 'Part-time Job' },
    { id: 'txn006', studentName: 'David Smith', studentId: 'student05', date: '2023-10-22', amount: 25.00, type: 'Outgoing', status: TransactionStatus.CANCELLED, purpose: 'Coffee Shop' },
];

export const MONEY_REQUESTS: MoneyRequest[] = [
    { id: 'req001', studentName: 'Alex Johnson', studentId: 'student01', amount: 150.00, reason: 'Field Trip Fee', date: '2023-10-27', status: RequestStatus.PENDING },
    { id: 'req002', studentName: 'Yuki Tanaka', studentId: 'student06', amount: 80.00, reason: 'Conference Registration', date: '2023-10-26', status: RequestStatus.DENIED },
    { id: 'req003', studentName: 'Fatima Al-Sayed', studentId: 'student04', amount: 200.00, reason: 'New Laptop Charger', date: '2023-10-24', status: RequestStatus.APPROVED },
];
