
import React, { useState, useMemo } from 'react';
import { STUDENTS, MONEY_REQUESTS as initialRequests } from '../../data/mockData';
import { Student, MoneyRequest, RequestStatus } from '../../types';
import Table, { TableColumn } from '../../components/ui/Table';
import Tabs from '../../components/ui/Tabs';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAppContext } from '../../context/AppContext';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import CreateStudentModal from '../../components/admin/CreateStudentModal';

const ManageStudents = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [requests, setRequests] = useState<MoneyRequest[]>(initialRequests);
    const { addToast } = useAppContext();
    const [students, setStudents] = useState<Student[]>(STUDENTS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [expenseDetails, setExpenseDetails] = useState({ studentId: '', amount: '', purpose: ''});
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const handleRequest = (requestId: string, newStatus: RequestStatus) => {
        setRequests(prev => prev.map(req => req.id === requestId ? { ...req, status: newStatus } : req));
        addToast(`Request has been ${newStatus.toLowerCase()}`, newStatus === RequestStatus.APPROVED ? 'success' : 'info');
    };
    
    const openExpenseModal = (studentId: string) => {
        setExpenseDetails({ studentId, amount: '', purpose: ''});
        setIsModalOpen(true);
    };
    
    const handleAddExpense = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would update student funds and create a transaction
        addToast(`Expense of $${expenseDetails.amount} for ${expenseDetails.purpose} added.`, 'success');
        setIsModalOpen(false);
    }

    const handleCreateStudent = (newStudentData: Omit<Student, 'id' | 'avatarUrl' | 'recentActivity'>) => {
        const newStudent: Student = {
            ...newStudentData,
            id: `student${students.length + 1}`,
            avatarUrl: `https://picsum.photos/seed/student${students.length + 1}/100/100`,
            recentActivity: 'Account Created',
        };
        setStudents(prev => [...prev, newStudent]);
        addToast(`Student ${newStudent.name} created successfully!`, 'success');
        setIsCreateModalOpen(false);
    };

    const filteredStudents = useMemo(() => {
        if (activeTab === 'All') return students;
        return students.filter(student => student.class === activeTab);
    }, [activeTab, students]);

    const studentColumns: TableColumn<Student>[] = [
        { header: 'Name', accessor: 'name', sortable: true, render: (s: Student) => (
            <div className="flex items-center space-x-3">
                <img src={s.avatarUrl} alt={s.name} className="w-8 h-8 rounded-full" />
                <span className="font-semibold">{s.name}</span>
            </div>
        )},
        { header: 'Class', accessor: 'class', sortable: true },
        { header: 'Total Funds', accessor: 'totalFunds', sortable: true, render: (s: Student) => <span className="font-mono">${s.totalFunds.toFixed(2)}</span> },
        { header: 'Actions', accessor: 'id', render: (s: Student) => (
            <div className="space-x-2">
                <Button variant="secondary" className="px-2 py-1 text-xs" onClick={() => openExpenseModal(s.id)}>Add Expense</Button>
            </div>
        )}
    ];

    const requestColumns: TableColumn<MoneyRequest>[] = [
        { header: 'Student', accessor: 'studentName', sortable: true },
        { header: 'Amount', accessor: 'amount', sortable: true, render: (r: MoneyRequest) => <span className="font-mono">${r.amount.toFixed(2)}</span> },
        { header: 'Reason', accessor: 'reason' },
        { header: 'Date', accessor: 'date', sortable: true },
        { header: 'Status', accessor: 'status', sortable: true, render: (r: MoneyRequest) => {
            const statusColor = {
                [RequestStatus.APPROVED]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
                [RequestStatus.PENDING]: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
                [RequestStatus.DENIED]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
            };
            return <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor[r.status]}`}>{r.status}</span>
        }},
        { header: 'Actions', accessor: 'id', render: (r: MoneyRequest) => (
            r.status === RequestStatus.PENDING ? (
                <div className="space-x-2">
                    <Button onClick={() => handleRequest(r.id, RequestStatus.APPROVED)} className="bg-success px-2 py-1 text-xs">Approve</Button>
                    <Button onClick={() => handleRequest(r.id, RequestStatus.DENIED)} variant="danger" className="px-2 py-1 text-xs">Deny</Button>
                </div>
            ) : null
        )}
    ];
    
    const pendingRequests = useMemo(() => requests.filter(r => r.status === RequestStatus.PENDING), [requests]);

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold font-heading">Manage Students & Requests</h2>
            
            {pendingRequests.length > 0 && (
                 <div className="animate-fadeIn">
                    <h3 className="text-xl font-bold font-heading mb-4">Pending Money Requests</h3>
                    <Card><Table columns={requestColumns} data={pendingRequests} /></Card>
                </div>
            )}

            <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold font-heading">All Students</h3>
                    <Button onClick={() => setIsCreateModalOpen(true)}>Create Student</Button>
                </div>
                <Card>
                    <Tabs tabs={['All', 'Class A', 'Class B', 'Class C']} activeTab={activeTab} onTabClick={setActiveTab} />
                    <Table columns={studentColumns} data={filteredStudents} />
                </Card>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Expense">
                <form onSubmit={handleAddExpense} className="space-y-4">
                    <Input label="Amount" type="number" step="0.01" value={expenseDetails.amount} onChange={e => setExpenseDetails({...expenseDetails, amount: e.target.value})} placeholder="0.00" required />
                    <Input label="Purpose" type="text" value={expenseDetails.purpose} onChange={e => setExpenseDetails({...expenseDetails, purpose: e.target.value})} placeholder="e.g. Lab Supplies" required />
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Add Expense</Button>
                    </div>
                </form>
            </Modal>

            <CreateStudentModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateStudent}
            />
        </div>
    );
};

export default ManageStudents;
