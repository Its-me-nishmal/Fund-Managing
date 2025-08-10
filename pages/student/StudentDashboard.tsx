
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { TRANSACTIONS, MONEY_REQUESTS as initialRequests } from '../../data/mockData';
import { Transaction, MoneyRequest, TransactionStatus, RequestStatus, Role } from '../../types';
import Card from '../../components/ui/Card';
import Table, { TableColumn } from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const StudentDashboard = () => {
    const { user, addToast } = useAppContext();
    const [requests, setRequests] = useState<MoneyRequest[]>(initialRequests);
    const [newRequest, setNewRequest] = useState({ amount: '', reason: '' });

    const studentTransactions = useMemo(() => 
        TRANSACTIONS.filter(t => t.studentId === user?.id),
        [user]
    );

    const studentRequests = useMemo(() =>
        requests.filter(r => r.studentId === user?.id),
        [requests, user]
    );
    
    const studentBalance = useMemo(() => {
        const income = studentTransactions.filter(t => t.type === 'Incoming' && t.status === TransactionStatus.COMPLETED).reduce((sum, t) => sum + t.amount, 0);
        const outcome = studentTransactions.filter(t => t.type === 'Outgoing' && t.status === TransactionStatus.COMPLETED).reduce((sum, t) => sum + t.amount, 0);
        return income - outcome;
    }, [studentTransactions]);

    const handleRequestSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        const newReq: MoneyRequest = {
            id: `req${Date.now()}`,
            studentId: user.id,
            studentName: user.name,
            amount: parseFloat(newRequest.amount),
            reason: newRequest.reason || 'N/A',
            date: new Date().toISOString().split('T')[0],
            status: RequestStatus.PENDING,
        };
        setRequests(prev => [newReq, ...prev]);
        setNewRequest({ amount: '', reason: '' });
        addToast('Your request has been submitted!', 'success');
    };

    const transactionColumns: TableColumn<Transaction>[] = [
        { header: 'Date', accessor: 'date', sortable: true },
        { header: 'Purpose', accessor: 'purpose' },
        { header: 'Amount', accessor: 'amount', sortable: true, render: (item: Transaction) => <span className={`font-mono ${item.type === 'Incoming' ? 'text-success' : 'text-danger'}`}>{item.type === 'Incoming' ? '+' : '-'}${item.amount.toFixed(2)}</span> },
        { header: 'Status', accessor: 'status', sortable: true, render: (item: Transaction) => {
            const statusColor = {
                [TransactionStatus.COMPLETED]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
                [TransactionStatus.PENDING]: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
                [TransactionStatus.CANCELLED]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
            };
            return <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor[item.status]}`}>{item.status}</span>;
        }}
    ];

    const requestColumns: TableColumn<MoneyRequest>[] = [
        { header: 'Date', accessor: 'date', sortable: true },
        { header: 'Amount', accessor: 'amount', sortable: true, render: (r: MoneyRequest) => <span className="font-mono">${r.amount.toFixed(2)}</span> },
        { header: 'Reason', accessor: 'reason' },
        { header: 'Status', accessor: 'status', sortable: true, render: (r: MoneyRequest) => {
             const statusColor = {
                [RequestStatus.APPROVED]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
                [RequestStatus.PENDING]: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
                [RequestStatus.DENIED]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
            };
            return <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor[r.status]}`}>{r.status}</span>;
        }},
    ];

    if (!user || user.role !== Role.STUDENT) return null;

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold font-heading">Welcome, {user.name}</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile and Request Form */}
                <div className="lg:col-span-1 space-y-8">
                    <Card className="animate-fadeIn">
                        <div className="flex flex-col items-center text-center">
                            <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full mb-4 border-4 border-primary shadow-lg" />
                            <h3 className="text-xl font-bold font-heading text-gray-800 dark:text-gray-100">{user.name}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                            <div className="mt-4">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Current Balance</p>
                                <p className="text-3xl font-bold font-mono text-primary">${studentBalance.toFixed(2)}</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="animate-fadeIn" style={{ animationDelay: '100ms' }}>
                        <h3 className="text-lg font-bold font-heading mb-4 text-gray-800 dark:text-gray-100">Submit a Request</h3>
                        <form onSubmit={handleRequestSubmit} className="space-y-4">
                            <Input label="Amount" type="number" step="0.01" placeholder="0.00" value={newRequest.amount} onChange={e => setNewRequest({...newRequest, amount: e.target.value})} required />
                            <Input label="Reason (Optional)" type="text" placeholder="e.g., For textbooks" value={newRequest.reason} onChange={e => setNewRequest({...newRequest, reason: e.target.value})} />
                            <Button type="submit" className="w-full">Submit Request</Button>
                        </form>
                    </Card>
                </div>

                {/* Right Column: Transactions and History */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
                        <h3 className="text-xl font-bold font-heading mb-4">Recent Transactions</h3>
                        <Card>
                            <Table columns={transactionColumns} data={studentTransactions} />
                        </Card>
                    </div>
                     <div className="animate-fadeIn" style={{ animationDelay: '300ms' }}>
                        <h3 className="text-xl font-bold font-heading mb-4">Request History</h3>
                        <Card>
                             <Table columns={requestColumns} data={studentRequests} />
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
