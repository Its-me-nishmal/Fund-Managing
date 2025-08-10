
import React, { useMemo } from 'react';
import StatCard from '../../components/shared/StatCard';
import ChartComponent from '../../components/shared/ChartComponent';
import Table, { TableColumn } from '../../components/ui/Table';
import { ICONS } from '../../constants';
import { TRANSACTIONS, MONEY_REQUESTS, STUDENTS } from '../../data/mockData';
import { Transaction, TransactionStatus } from '../../types';

const AdminDashboard = () => {
    const totalFunds = useMemo(() => STUDENTS.reduce((sum, s) => sum + s.totalFunds, 0), []);
    const totalIncoming = useMemo(() => TRANSACTIONS.filter(t => t.type === 'Incoming').reduce((sum, t) => sum + t.amount, 0), []);
    const totalOutgoing = useMemo(() => TRANSACTIONS.filter(t => t.type === 'Outgoing').reduce((sum, t) => sum + t.amount, 0), []);
    const pendingRequests = useMemo(() => MONEY_REQUESTS.filter(r => r.status === 'Pending').length, []);

    const chartDataBar = [
        { name: 'Class A', value: STUDENTS.filter(s=>s.class === 'Class A').reduce((acc, s) => acc + s.totalFunds, 0) },
        { name: 'Class B', value: STUDENTS.filter(s=>s.class === 'Class B').reduce((acc, s) => acc + s.totalFunds, 0) },
        { name: 'Class C', value: STUDENTS.filter(s=>s.class === 'Class C').reduce((acc, s) => acc + s.totalFunds, 0) },
    ];

    const chartDataPie = [
        { name: 'Completed', value: TRANSACTIONS.filter(t => t.status === 'Completed').length },
        { name: 'Pending', value: TRANSACTIONS.filter(t => t.status === 'Pending').length },
        { name: 'Cancelled', value: TRANSACTIONS.filter(t => t.status === 'Cancelled').length },
    ];

    const transactionColumns: TableColumn<Transaction>[] = [
        { header: 'Student', accessor: 'studentName', sortable: true },
        { header: 'Date', accessor: 'date', sortable: true },
        { header: 'Amount', accessor: 'amount', sortable: true, render: (item: Transaction) => <span className={`font-mono ${item.type === 'Incoming' ? 'text-success' : 'text-danger'}`}>{item.type === 'Incoming' ? '+' : '-'}${item.amount.toFixed(2)}</span> },
        { header: 'Status', accessor: 'status', sortable: true, render: (item: Transaction) => {
                const statusColor = {
                    [TransactionStatus.COMPLETED]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
                    [TransactionStatus.PENDING]: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
                    [TransactionStatus.CANCELLED]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                };
                return <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor[item.status]}`}>{item.status}</span>;
            }
        },
        { header: 'Purpose', accessor: 'purpose' }
    ];

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold font-heading">Admin Dashboard</h2>
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Funds" value={`$${totalFunds.toLocaleString()}`} icon={ICONS.funds} color="#6366F1" />
                <StatCard title="Total Incoming" value={`$${totalIncoming.toLocaleString()}`} icon={ICONS.incoming} color="#22C55E" />
                <StatCard title="Total Outgoing" value={`$${totalOutgoing.toLocaleString()}`} icon={ICONS.outgoing} color="#EF4444" />
                <StatCard title="Pending Requests" value={String(pendingRequests)} icon={ICONS.requests} color="#F59E0B" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <ChartComponent type="bar" data={chartDataBar} title="Funds by Class" />
                </div>
                <ChartComponent type="pie" data={chartDataPie} title="Transaction Status" />
            </div>

            {/* Recent Transactions Table */}
            <div>
                <h3 className="text-xl font-bold font-heading mb-4">Recent Transactions</h3>
                <Table columns={transactionColumns} data={TRANSACTIONS.slice(0, 5)} />
            </div>
        </div>
    );
};

export default AdminDashboard;
