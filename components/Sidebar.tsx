
import React from 'react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const menuItems = [
    { id: 'profile', icon: 'person', label: '个人资料' },
    { id: 'library', icon: 'history', label: '生成历史' },
    { id: 'settings', icon: 'settings', label: '系统设置' },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-border-dark bg-background-dark hidden md:flex flex-col justify-between p-4">
      <div className="flex flex-col gap-8">
        <div className="flex gap-3 items-center px-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-white">content_cut</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-white text-lg font-bold leading-none">AI Hairstyle</h1>
            <p className="text-gray-400 text-xs mt-1">智能发型设计</p>
          </div>
        </div>
        
        <nav className="flex flex-col gap-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as ViewState)}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                currentView === item.id 
                  ? 'bg-primary shadow-lg shadow-primary/20 text-white' 
                  : 'hover:bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <p className="text-sm font-medium">{item.label}</p>
            </button>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-2">
        <button className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors group">
          <span className="material-symbols-outlined">logout</span>
          <p className="text-sm font-medium">退出登录</p>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
