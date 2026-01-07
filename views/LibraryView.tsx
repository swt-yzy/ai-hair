
import React, { useState } from 'react';
import { HairstyleResult } from '../types';

interface LibraryViewProps {
  results: HairstyleResult[];
}

const LibraryView: React.FC<LibraryViewProps> = ({ results }) => {
  const [filter, setFilter] = useState('全部');

  const filteredResults = filter === '全部' 
    ? results 
    : results.filter(r => r.style === filter || r.length === filter);

  return (
    <main className="flex-1 flex flex-col items-center py-8 px-4 md:px-10">
      <div className="w-full max-w-[1200px] flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-border-dark">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">我的设计库</h1>
            <p className="text-text-secondary text-base">回顾和管理您的所有发型生成记录</p>
          </div>
          <div className="text-right hidden md:block text-sm font-medium text-text-secondary">
            共 <span className="text-primary font-bold">{results.length}</span> 个设计
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-background-dark py-2 sticky top-0 z-10">
          <div className="w-full md:w-auto overflow-x-auto whitespace-nowrap scrollbar-hide">
            <div className="flex gap-2">
              {['全部', '日系', '欧美', '短发', '长发', '中发'].map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`h-9 shrink-0 px-5 rounded-full text-sm font-medium transition-all ${filter === f ? 'bg-primary text-white shadow-md shadow-primary/20' : 'bg-surface-dark border border-border-dark text-text-secondary hover:border-primary hover:text-white'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <select className="bg-surface-dark border border-border-dark text-white text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 cursor-pointer">
            <option>最新创建</option>
            <option>最早创建</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-12">
          {filteredResults.map(res => (
            <div key={res.id} className="group relative flex flex-col gap-3 rounded-xl p-2 bg-surface-dark hover:bg-[#2a2435] transition-colors border border-transparent hover:border-primary/20">
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-lg">
                <img src={res.imageUrl} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" alt={res.name} />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
                  <button className="flex items-center gap-2 bg-white text-slate-900 px-4 py-2 rounded-full text-sm font-bold hover:bg-primary hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[20px]">download</span>
                    下载
                  </button>
                  <button className="size-10 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-red-500 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
                {res.isFavorite && (
                  <div className="absolute top-2 right-2">
                    <div className="size-8 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-red-500">
                      <span className="material-symbols-outlined text-[18px] fill">favorite</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="px-1">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white text-base font-bold mb-1">{res.name}</p>
                    <p className="text-text-secondary text-xs flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>
                      {res.date}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/20 text-purple-300 uppercase">
                    {res.style}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {filteredResults.length === 0 && (
            <div className="col-span-full py-20 text-center text-text-secondary">
              <p>暂无符合条件的设计</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default LibraryView;
