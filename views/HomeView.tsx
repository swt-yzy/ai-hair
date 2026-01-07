
import React from 'react';

interface HomeViewProps {
  onStartMatch: () => void;
  onBrowseLibrary: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onStartMatch, onBrowseLibrary }) => {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="w-full px-4 md:px-10 lg:px-40 py-12 md:py-20 max-w-[1440px] mx-auto">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex flex-col gap-6 flex-1 items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
              <span>AI 智能驱动 V2.0</span>
            </div>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">AI 驱动的</span><br/>
              <span className="text-primary">发型设计专家</span>
            </h1>
            <h2 className="text-text-secondary text-base md:text-lg font-normal leading-relaxed max-w-[540px]">
              一键上传照片，预见更完美的自己。利用最先进的智能匹配与个性化定制技术，无需剪发即可探索无限造型可能。
            </h2>
            <div className="flex flex-wrap gap-4 mt-2">
              <button 
                onClick={onStartMatch}
                className="flex min-w-[140px] items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-primary-hover text-white text-base font-bold shadow-[0_4px_20px_rgba(140,43,238,0.4)] transition-all transform hover:-translate-y-0.5"
              >
                <span className="mr-2">立即试用</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
              <button 
                onClick={onBrowseLibrary}
                className="flex min-w-[140px] items-center justify-center rounded-lg h-12 px-6 bg-[#302839] hover:bg-[#3e3252] text-white text-base font-bold border border-[#4a3e56] transition-all"
              >
                <span className="mr-2">浏览图库</span>
                <span className="material-symbols-outlined text-[20px]">photo_library</span>
              </button>
            </div>
            <div className="flex items-center gap-4 text-xs text-text-secondary mt-2">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
                <span>照片隐私保护</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
                <span>免费试用</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full relative group">
            <div className="absolute -inset-4 bg-primary/30 rounded-full blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
            <div className="relative w-full aspect-square max-h-[500px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://picsum.photos/seed/hero-hair/1000/1000" 
                alt="AI Hair" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-surface-dark/70 backdrop-blur-md p-4 rounded-xl flex items-center justify-between border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white">face</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">智能匹配完成</p>
                    <p className="text-xs text-text-secondary">波浪长卷发 - 匹配度 98%</p>
                  </div>
                </div>
                <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-sm">check</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full px-4 md:px-10 lg:px-40 py-20 bg-gradient-to-b from-transparent to-[#140c1c]">
        <div className="max-w-[1200px] w-full mx-auto">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
              <div className="flex flex-col gap-3 max-w-[600px]">
                <h2 className="text-white text-3xl font-bold">两大核心功能</h2>
                <p className="text-text-secondary text-base">探索我们的前沿技术，为你打造专属造型，无论是快速匹配还是创意生成。</p>
              </div>
              <button className="text-primary hover:text-white font-medium text-sm flex items-center gap-1 transition-colors">
                查看所有功能
                <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group relative overflow-hidden rounded-2xl bg-surface-dark border border-white/5 hover:border-primary/50 transition-all duration-300 p-8 flex flex-col">
                <div className="size-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[32px]">face_3</span>
                </div>
                <h3 className="text-white text-xl font-bold mb-3">智能发型匹配</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">上传您的正面照片，AI 将基于您的脸型、肤色和五官特征，瞬间为您推荐最适合的发型。</p>
                <div className="w-full h-48 rounded-lg overflow-hidden">
                  <img src="https://picsum.photos/seed/f1/600/400" className="w-full h-full object-cover" alt="Feature 1" />
                </div>
              </div>
              
              <div className="group relative overflow-hidden rounded-2xl bg-surface-dark border border-white/5 hover:border-primary/50 transition-all duration-300 p-8 flex flex-col">
                <div className="size-14 rounded-xl bg-white/10 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[32px]">auto_awesome</span>
                </div>
                <h3 className="text-white text-xl font-bold mb-3">AI 创意生成</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">不仅仅是匹配，更是创造。通过文字描述（如“粉色挑染波波头”）或参数调整，让 AI 为您生成独一无二的创意发型图。</p>
                <div className="w-full h-48 rounded-lg overflow-hidden">
                  <img src="https://picsum.photos/seed/f2/600/400" className="w-full h-full object-cover" alt="Feature 2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Gallery Mini */}
      <section className="w-full px-4 md:px-10 lg:px-40 py-16">
        <div className="max-w-[1200px] w-full mx-auto flex flex-col gap-8">
          <div className="flex flex-col items-center text-center gap-3">
            <span className="text-primary text-sm font-bold tracking-widest uppercase">Community</span>
            <h2 className="text-white text-3xl md:text-4xl font-bold">灵感图库</h2>
            <p className="text-text-secondary max-w-[600px]">来自我们用户的真实生成案例，发现流行的发型趋势。</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="aspect-[3/4] rounded-xl overflow-hidden group cursor-pointer relative">
                <img src={`https://picsum.photos/seed/gallery${i}/300/400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Gallery" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="material-symbols-outlined text-white">visibility</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <button onClick={onBrowseLibrary} className="px-8 py-3 rounded-full border border-border-dark text-white hover:bg-surface-dark transition-colors text-sm font-bold">
              加载更多
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
