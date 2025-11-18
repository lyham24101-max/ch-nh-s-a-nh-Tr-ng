
import React from 'react';
import { AppTab } from '../types';

interface TabButtonProps {
  tab: AppTab;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  children: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({ tab, activeTab, setActiveTab, children }) => {
  const isActive = tab === activeTab;
  return (
    <button
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 ${
        isActive
          ? 'bg-indigo-600 text-white'
          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
      }`}
    >
      {children}
    </button>
  );
};

export default TabButton;
