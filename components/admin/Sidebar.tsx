
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ICONS } from '../../constants';

interface SidebarProps {
  isMobileOpen: boolean;
  setMobileOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, setMobileOpen }) => {
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(true);

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: ICONS.dashboard },
    { name: 'Students', path: '/admin/students', icon: ICONS.students },
  ];
  
  const activeLinkClass = 'bg-primary/20 text-primary border-r-4 border-primary';
  const inactiveLinkClass = 'hover:bg-gray-200 dark:hover:bg-gray-700';

  const isTextVisible = isDesktopExpanded || isMobileOpen;

  return (
    <>
      {/* Overlay for mobile view */}
      <div 
        className={`fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity ${isMobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen(false)}
      ></div>
      
      <aside className={`
        flex flex-col
        bg-white dark:bg-dark-card 
        shadow-lg
        h-screen
        fixed md:relative 
        inset-y-0 left-0 
        z-50 md:z-auto
        transition-all duration-300
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
        ${isDesktopExpanded ? 'w-64' : 'md:w-20'}
      `}>
        <div className="flex items-center justify-between p-4 h-16 border-b dark:border-gray-700 shrink-0">
          <h1 className={`font-bold text-2xl font-heading text-primary transition-opacity duration-200 ${isTextVisible ? 'opacity-100' : 'opacity-0'}`}>Admin</h1>
          
          <button onClick={() => setIsDesktopExpanded(!isDesktopExpanded)} className="hidden md:block p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isDesktopExpanded ? '' : 'rotate-180'}`}><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          
          <button onClick={() => setMobileOpen(false)} className="md:hidden p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            {ICONS.close}
          </button>
        </div>
        <nav className="flex-1 pt-4 overflow-y-auto">
          <ul>
            {navItems.map(item => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={() => isMobileOpen && setMobileOpen(false)}
                  className={({ isActive }) => `
                    flex items-center
                    py-3 px-6 
                    text-gray-600 dark:text-gray-300
                    transition-colors duration-200
                    overflow-hidden
                    ${isActive ? activeLinkClass : inactiveLinkClass}
                  `}
                >
                  <span className="text-xl shrink-0">{item.icon}</span>
                  <span className={`ml-4 font-semibold whitespace-nowrap transition-opacity duration-200 ${isTextVisible ? 'opacity-100' : 'opacity-0'}`}>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
