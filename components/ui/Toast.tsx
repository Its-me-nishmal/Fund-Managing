
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { ToastMessage } from '../../types';

const Toast: React.FC<ToastMessage & { onClose: () => void }> = ({ message, type, onClose }) => {
  const typeClasses = {
    success: 'bg-green-100 border-green-500 text-green-700 dark:bg-green-900/90 dark:border-green-700 dark:text-green-200',
    error: 'bg-red-100 border-red-500 text-red-700 dark:bg-red-900/90 dark:border-red-700 dark:text-red-200',
    info: 'bg-blue-100 border-blue-500 text-blue-700 dark:bg-blue-900/90 dark:border-blue-700 dark:text-blue-200',
  };

  const icon = {
    success: '✅',
    error: '❌',
    info: 'ℹ️'
  }

  return (
    <div className={`flex items-center p-4 mb-4 text-sm rounded-lg border animate-slideIn shadow-lg backdrop-blur-sm ${typeClasses[type]}`} role="alert">
      <span className="mr-3">{icon[type]}</span>
      <span className="font-medium">{message}</span>
      <button type="button" className="ml-auto -mx-1.5 -my-1.5 p-1.5 rounded-lg focus:ring-2 hover:bg-black/10 dark:hover:bg-white/10 inline-flex h-8 w-8" onClick={onClose} aria-label="Close">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
      </button>
    </div>
  );
};


const ToastContainer = () => {
    const { toasts, removeToast } = useAppContext();

    const handleClose = (id: number) => {
        removeToast(id);
    };

    return (
        <div className="fixed top-5 right-5 z-50 w-full max-w-xs">
            {toasts.map(toast => (
                <Toast key={toast.id} {...toast} onClose={() => handleClose(toast.id)} />
            ))}
        </div>
    );
};


export default ToastContainer;
