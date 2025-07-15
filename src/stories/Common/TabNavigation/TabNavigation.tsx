// components/TabNavigation.tsx
import React from 'react';
import Button from '../Button';

export interface TabNavigationProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  containerClassName?: string;
  tabClassName?: string;
  activeClass?: string;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
  tabs,
  activeTab,
  onTabChange,
  containerClassName = '',
  tabClassName = '',
  activeClass,
}) => {
  return (
    <div
      className={`flex gap-2 mb-6 flex-col md:flex-row bg-white border border-gray-50 p-1 rounded-10px ${containerClassName}`}
    >
      {tabs.map((tab) => (
        <Button
          variant="none"
          title={tab}
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-4 py-2 rounded-10px text-sm transition-colors ${
            activeTab === tab
              ? `${!activeClass ? 'bg-primary  text-white font-semibold' : activeClass}`
              : 'text-gray-600 hover:bg-gray-200 font-medium'
          } ${tabClassName}`}
        />
      ))}
    </div>
  );
};

export default TabNavigation;
