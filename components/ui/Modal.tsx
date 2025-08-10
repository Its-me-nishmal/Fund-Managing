
import React from 'react';
import Card from './Card';
import { ICONS } from '../../constants';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn" onClick={onClose}>
      <div className="w-full max-w-md" onClick={e => e.stopPropagation()}>
        <Card className="relative">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold font-heading text-gray-800 dark:text-gray-100">{title}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
              {ICONS.close}
            </button>
          </div>
          {children}
        </Card>
      </div>
    </div>
  );
};

export default Modal;
