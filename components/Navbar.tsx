
import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  userAvatar: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, userAvatar }) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-dark bg-background-dark/80 backdrop-blur-md px-6 py-4">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
        <div className="size-8 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-3xl">content_cut</span>
        </div>
        <h2 className="text-lg lg:text-xl font-bold leading-tight hidden sm:block">AI 发型师</h2>
      </div>

      <div className="flex flex-1 justify-end gap-4 lg:gap-8 items-center">
        <nav className="hidden md:flex items-center gap-6 lg:gap-9">
          <button 
            onClick={() => onNavigate('home')} 
            className={`text-sm font-medium transition-colors ${currentView === 'home' ? 'text-primary' : 'hover:text-primary text-text-secondary'}`}
          >首页</button>
          <button 
            onClick={() => onNavigate('library')} 
            className={`text-sm font-medium transition-colors ${currentView === 'library' ? 'text-primary' : 'hover:text-primary text-text-secondary'}`}
          >历史记录</button>
          <button 
            onClick={() => onNavigate('custom')} 
            className={`text-sm font-medium transition-colors ${currentView === 'custom' ? 'text-primary' : 'hover:text-primary text-text-secondary'}`}
          >定制设计</button>
        </nav>
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex h-9 items-center justify-center rounded-lg px-4 bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-all shadow-[0_0_15px_rgba(140,43,238,0.3)]">
            升级会员
          </button>
          <div 
            onClick={() => onNavigate('profile')}
            className="rounded-full size-9 border-2 border-border-dark cursor-pointer overflow-hidden hover:ring-2 hover:ring-primary transition-all"
          >
            <img src={userAvatar} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
