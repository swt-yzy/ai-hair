
import React from 'react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateUser }) => {
  return (
    <div className="max-w-[1000px] mx-auto px-4 md:px-8 py-8 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h2 className="text-3xl font-black leading-tight tracking-tight text-white">个人设置</h2>
        <p className="text-gray-400 text-base">管理您的账户信息和 AI 生成偏好</p>
      </header>

      <section className="rounded-2xl bg-surface-dark border border-border-dark p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between shadow-xl">
        <div className="flex flex-row gap-6 items-center">
          <div className="relative group cursor-pointer">
            <div className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-surface-dark shadow-xl overflow-hidden">
               <img src={user.avatar} className="w-full h-full object-cover" alt="Avatar" />
            </div>
            <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-white">edit</span>
            </div>
            {user.vip && (
              <div className="absolute bottom-0 right-0 bg-yellow-500 border-2 border-surface-dark rounded-full p-1 w-7 h-7 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[14px] font-bold">star</span>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-bold text-white">{user.name}</h3>
              {user.vip && (
                <span className="bg-yellow-500/20 text-yellow-500 border border-yellow-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">VIP</span>
              )}
            </div>
            <p className="text-gray-400 text-sm">ID: {user.id}</p>
            <p className="text-gray-500 text-xs mt-1">注册于 2023年10月</p>
          </div>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex flex-1 md:flex-initial flex-col gap-1 bg-background-dark/50 border border-border-dark p-4 rounded-xl min-w-[120px]">
            <p className="text-2xl font-bold text-white">{user.points}</p>
            <div className="flex items-center gap-1 text-gray-400">
              <span className="material-symbols-outlined text-[16px]">token</span>
              <span className="text-xs font-medium">剩余点数</span>
            </div>
          </div>
          <div className="flex flex-1 md:flex-initial flex-col gap-1 bg-background-dark/50 border border-border-dark p-4 rounded-xl min-w-[120px]">
            <p className="text-2xl font-bold text-white">{user.generations}</p>
            <div className="flex items-center gap-1 text-gray-400">
              <span className="material-symbols-outlined text-[16px]">history</span>
              <span className="text-xs font-medium">历史生成</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <section className="rounded-2xl bg-surface-dark border border-border-dark p-6 md:p-8">
            <h3 className="text-xl font-bold text-white mb-6">基本信息</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">昵称</label>
                <input className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" type="text" defaultValue={user.name}/>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">电子邮箱</label>
                <input className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" type="email" defaultValue="zhangwei@example.com"/>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400">手机号码</label>
                <input className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" type="tel" defaultValue="138 **** 9999"/>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-surface-dark border border-border-dark p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">AI 生成偏好</h3>
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <label className="text-sm font-medium text-gray-400 mb-3 block">默认模特性别</label>
                <div className="flex gap-4">
                  {['男性', '女性', '通用'].map(g => (
                    <button 
                      key={g}
                      className={`flex-1 p-3 rounded-lg border transition-all flex items-center justify-center gap-2 ${g === '女性' ? 'border-primary bg-primary/10 text-white' : 'border-border-dark bg-background-dark text-gray-400'}`}
                    >
                      <span className="material-symbols-outlined text-sm">{g === '男性' ? 'male' : g === '女性' ? 'female' : 'wc'}</span>
                      <span className="text-sm font-medium">{g}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-400 mb-3 block">脸型标签</label>
                <div className="flex flex-wrap gap-2">
                  {user.preferences.faceTags.map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-full border border-primary bg-primary/20 text-white text-sm">
                      {tag}
                    </span>
                  ))}
                  <button className="px-4 py-2 rounded-full border border-dashed border-gray-600 text-gray-500 text-sm hover:border-gray-400 transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">add</span>
                    添加标签
                  </button>
                </div>
              </div>
            </div>
          </section>
          
          <div className="flex gap-4">
            <button className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-95">
              保存修改
            </button>
            <button className="bg-transparent border border-border-dark text-gray-400 hover:text-white font-medium py-3 px-8 rounded-xl transition-all">
              取消
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <section className="rounded-2xl bg-surface-dark border border-border-dark p-6">
            <h3 className="text-lg font-bold text-white mb-4">通知设置</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">生成完成通知</span>
                  <span className="text-xs text-gray-500">当发型设计完成时通知我</span>
                </div>
                <div className="w-10 h-5 bg-primary rounded-full relative">
                  <div className="absolute right-1 top-1 size-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between opacity-50">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">营销邮件</span>
                  <span className="text-xs text-gray-500">接收新功能和优惠信息</span>
                </div>
                <div className="w-10 h-5 bg-gray-600 rounded-full relative">
                  <div className="absolute left-1 top-1 size-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
