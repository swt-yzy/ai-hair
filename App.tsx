
import React, { useState, useEffect } from 'react';
import { ViewState, HairstyleResult, UserProfile } from './types';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HomeView from './views/HomeView';
import MatchView from './views/MatchView';
import CustomView from './views/CustomView';
import LibraryView from './views/LibraryView';
import ProfileView from './views/ProfileView';

const MOCK_RESULTS: HairstyleResult[] = [
  {
    id: '1',
    name: '法式浪漫卷',
    description: '温柔修饰脸型，适合圆脸，带来慵懒的高级感。',
    style: '日系',
    matchScore: 98,
    imageUrl: 'https://picsum.photos/seed/hair1/600/800',
    date: '2023-12-01',
    isFavorite: true,
    length: 'long'
  },
  {
    id: '2',
    name: '干练一刀切',
    description: '时尚前卫，突出五官立体感，职场精英首选。',
    style: '欧美',
    matchScore: 92,
    imageUrl: 'https://picsum.photos/seed/hair2/600/800',
    date: '2023-11-28',
    isFavorite: false,
    length: 'medium'
  }
];

const MOCK_USER: UserProfile = {
  name: '张伟',
  id: '8839201',
  vip: true,
  points: 108,
  generations: 128,
  avatar: 'https://picsum.photos/seed/user/200/200',
  preferences: {
    gender: 'female',
    faceTags: ['鹅蛋脸', '暖色调皮肤']
  }
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [history, setHistory] = useState<HairstyleResult[]>(MOCK_RESULTS);
  const [user, setUser] = useState<UserProfile>(MOCK_USER);

  const navigate = (view: ViewState) => setCurrentView(view);

  const addResult = (result: HairstyleResult) => {
    setHistory(prev => [result, ...prev]);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView onStartMatch={() => navigate('match')} onBrowseLibrary={() => navigate('library')} />;
      case 'match': return <MatchView onSaveResult={addResult} />;
      case 'custom': return <CustomView onSaveResult={addResult} />;
      case 'library': return <LibraryView results={history} />;
      case 'profile': return <ProfileView user={user} onUpdateUser={setUser} />;
      default: return <HomeView onStartMatch={() => navigate('match')} onBrowseLibrary={() => navigate('library')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-dark text-white flex flex-col font-body">
      {currentView !== 'home' && currentView !== 'profile' && (
        <Navbar currentView={currentView} onNavigate={navigate} userAvatar={user.avatar} />
      )}
      
      <div className="flex flex-1 overflow-hidden relative">
        {currentView === 'profile' && (
          <Sidebar currentView={currentView} onNavigate={navigate} />
        )}
        
        <main className={`flex-1 overflow-y-auto ${currentView === 'home' ? '' : 'pt-4 md:pt-0'}`}>
          {renderView()}
        </main>
      </div>

      {currentView === 'home' && (
        <footer className="w-full border-t border-border-dark bg-[#141118] px-4 md:px-10 lg:px-40 py-12">
          <div className="max-w-[1200px] w-full mx-auto flex flex-col md:flex-row justify-between gap-12">
            <div>
              <div className="flex items-center gap-2 text-white">
                <div className="flex items-center justify-center size-6 rounded bg-primary text-white">
                  <span className="material-symbols-outlined text-[14px]">content_cut</span>
                </div>
                <h2 className="text-lg font-bold">AI 发型师</h2>
              </div>
              <p className="text-text-secondary text-sm mt-4 max-w-[240px]">
                利用人工智能技术，为您提供专业的发型设计与建议。
              </p>
            </div>
            <div className="flex gap-16 flex-wrap">
              <div className="flex flex-col gap-4">
                <h3 className="text-white font-bold text-sm">产品</h3>
                <div className="flex flex-col gap-2 text-sm text-text-secondary">
                  <a className="hover:text-primary" href="#">功能介绍</a>
                  <a className="hover:text-primary" href="#">价格方案</a>
                  <a className="hover:text-primary" href="#">API 接口</a>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-white font-bold text-sm">资源</h3>
                <div className="flex flex-col gap-2 text-sm text-text-secondary">
                  <a className="hover:text-primary" href="#">帮助中心</a>
                  <a className="hover:text-primary" href="#">发型百科</a>
                  <a className="hover:text-primary" href="#">社区论坛</a>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-[1200px] w-full mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-secondary">
            <p>© 2024 AI Hairstyle Stylist. All rights reserved.</p>
            <div className="flex gap-4">
              <a className="hover:text-white" href="#">Privacy Policy</a>
              <a className="hover:text-white" href="#">Terms of Service</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
