import React from 'react';
import { LogOut } from 'lucide-react';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b border-gray-700">
          <div className="flex items-center">
            <div className="flex items-center justify-center h-9 w-9 bg-gray-700 rounded-lg shadow-inner">
                <span className="text-lg font-bold text-cyan-400 tracking-tighter">OFI</span>
            </div>
            <h1 className="text-2xl font-bold ml-3 text-white">OFI INVENTORY OPTIMIZATION</h1>
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-400 mr-4 hidden sm:block">Admin </span>
            <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mr-4">
              <img src="https://i.pravatar.cc/40?u=admin" alt="Admin" className="rounded-full" />
            </div>
            <button
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-gray-700 text-gray-300 rounded-lg hover:bg-red-800/50 hover:text-red-400 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                aria-label="Logout"
                title="Logout"
            >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;