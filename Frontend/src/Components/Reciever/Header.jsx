import React from 'react';
import { LogOut } from 'lucide-react';
import { Link } from 'react-router';
import { useAuthStore } from '../../Stores/useAuthStore.js';

const Header = ({ activeTab, onTabChange }) => {
  const { logout } = useAuthStore();
  const navItems = [
    { label: 'Home', path: '/receiver' },
    { label: 'AvailableFoods', path: '/receiver/availablefoods' },
    { label: 'MyRequests', path: '/receiver/myrequests' },
    { label: 'Settings', path: '/receiver/settings' },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <h1 className="text-2xl font-bold text-gray-800">Food Connect</h1>
          <nav className="flex space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => onTabChange(item.label)}
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeTab === item.label
                    ? 'text-yellow-600 border-b-2 border-yellow-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <button className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
        onClick={logout}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;