import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { ICONS } from '../../constants';
import Button from '../ui/Button';

interface NavbarProps {
    onMenuButtonClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuButtonClick }) => {
  const { theme, toggleTheme, user, logout } = useAppContext();

  return (
    <header className="sticky top-0 z-30 w-full bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-lg border-b border-gray-200/80 dark:border-gray-700/80 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:p-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 md:space-x-4">
            {user?.role === 'admin' && onMenuButtonClick && (
              <button
                onClick={onMenuButtonClick}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors md:hidden"
                aria-label="Open sidebar"
              >
                {ICONS.menu}
              </button>
            )}
            <h1 className="text-xl font-bold font-heading text-primary">FundManager</h1>
            <span className="hidden sm:inline text-sm font-semibold text-gray-500 dark:text-gray-400 capitalize">{user?.role} Panel</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? ICONS.moon : ICONS.sun}
            </button>
            <div className="flex items-center space-x-2">
              <img src={user?.avatarUrl} alt={user?.name} className="w-8 h-8 rounded-full" />
              <span className="hidden sm:inline text-sm font-semibold text-gray-800 dark:text-gray-200">{user?.name}</span>
            </div>
            <Button variant="danger" onClick={logout} className="px-3 py-1.5 text-sm !transform-none">
              <span className="hidden sm:inline">Logout</span>
              <span className="sm:hidden">{ICONS.logout}</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;