import React from 'react';
import { LogOut } from 'lucide-react';
import {Link} from 'react-router';
import { useAuthStore } from '../../Stores/useAuthStore.js';

const Header = ({ activeTab, onTabChange }) => {
  const navItems = ['Home', 'Donation', 'Requests', 'Settings'];
  const {logout} = useAuthStore();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <h1 className="text-2xl font-bold text-gray-800">Food Donation</h1>
          <nav className="flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => onTabChange(item)}
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeTab === item
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Link to={item === 'Home' ? '/donor' : `/donor/${item.toLowerCase()}`}>{item}</Link>
              </button>
            ))}
          </nav>
        </div>
        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
        onClick={logout}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;