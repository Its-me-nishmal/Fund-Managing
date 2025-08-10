
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../shared/Navbar';

const StudentLayout = () => {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-gray-800 dark:text-gray-200">
      <Navbar />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default StudentLayout;
