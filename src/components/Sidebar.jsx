import React from 'react';
import { Map, FileText, Building2, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen, activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'map', label: 'मुख्य मानचित्र', icon: Map, labelEn: 'Main Map' },
    { id: 'issues', label: 'शिकायतें', icon: FileText, labelEn: 'Issues' },
    { id: 'departments', label: 'विभाग', icon: Building2, labelEn: 'Departments' }
  ];

  return (
    <div className={`${isOpen ? 'w-64' : 'w-16'} bg-white shadow-lg border-r border-gray-200 transition-all duration-300 flex flex-col`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {isOpen && (
            <div>
              <h2 className="font-bold text-gray-800 text-lg">इंदौर नगर निगम</h2>
              <p className="text-xs text-gray-600">Indore Municipal Corp.</p>
            </div>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} className="flex-shrink-0" />
                {isOpen && (
                  <div className="ml-3 text-left">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs opacity-75">{item.labelEn}</div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="w-full flex items-center p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={20} className="flex-shrink-0" />
          {isOpen && (
            <div className="ml-3 text-left">
              <div className="font-medium">लॉग आउट</div>
              <div className="text-xs opacity-75">Logout</div>
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;