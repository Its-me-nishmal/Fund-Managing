import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { Student } from '../../types';

interface CreateStudentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newStudent: Omit<Student, 'id' | 'avatarUrl' | 'recentActivity'>) => void;
}

const CreateStudentModal: React.FC<CreateStudentModalProps> = ({ isOpen, onClose, onCreate }) => {
    const [name, setName] = useState('');
    const [studentClass, setStudentClass] = useState<'Class A' | 'Class B' | 'Class C'>('Class A');
    const [totalFunds, setTotalFunds] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCreate({ name, class: studentClass, totalFunds });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Student">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Class</label>
                    <select
                        value={studentClass}
                        onChange={(e) => setStudentClass(e.target.value as 'Class A' | 'Class B' | 'Class C')}
                        className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="Class A">Class A</option>
                        <option value="Class B">Class B</option>
                        <option value="Class C">Class C</option>
                    </select>
                </div>
                <Input
                    label="Initial Funds"
                    type="number"
                    value={totalFunds}
                    onChange={(e) => setTotalFunds(Number(e.target.value))}
                    required
                />
                <div className="flex justify-end space-x-2 pt-4">
                    <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Create Student</Button>
                </div>
            </form>
        </Modal>
    );
};

export default CreateStudentModal;