
import React, { useState, useRef } from 'react';
import { analyzeFaceAndRecommend } from '../services/geminiService';
import { HairstyleResult } from '../types';

interface MatchViewProps {
  onSaveResult: (result: HairstyleResult) => void;
}

const MatchView: React.FC<MatchViewProps> = ({ onSaveResult }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<HairstyleResult[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          // Compress image to a reasonable size to avoid RPC errors
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const maxDim = 1024;
          if (width > height) {
            if (width > maxDim) {
              height *= maxDim / width;
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width *= maxDim / height;
              height = maxDim;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          setImage(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setResults([]);
    try {
      // Split header from base64
      const base64Data = image.split(',')[1];
      const data = await analyzeFaceAndRecommend(base64Data);
      
      const newResults: HairstyleResult[] = data.recommendations.map((rec: any, i: number) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: rec.name,
        description: rec.reason,
        style: rec.style,
        matchScore: rec.matchScore,
        imageUrl: `https://picsum.photos/seed/${encodeURIComponent(rec.name + i)}/600/800`,
        date: new Date().toISOString().split('T')[0],
        isFavorite: false,
        length: 'medium'
      }));
      
      setResults(newResults);
    } catch (error: any) {
      console.error("Analysis failed:", error);
      alert(error.message || "分析失败，请检查网络或稍后重试。");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto p-4 lg:p-8 flex flex-col gap-8">
      <div className="flex flex-col gap-2 px-2">
        <h1 className="text-3xl lg:text-4xl font-black tracking-tight">AI 智能发型匹配</h1>
        <p className="text-text-secondary text-base">上传照片，AI 智能分析脸型，一键生成最适合您的发型。</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-[400px] flex-shrink-0 flex flex-col gap-6">
          <div className="bg-surface-dark rounded-2xl p-6 border border-border-dark shadow-xl">
            <h3 className="text-lg font-bold mb-4 text-white">上传照片</h3>
            <div className="flex flex-col gap-4">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="group relative flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-border-dark hover:border-primary/50 bg-[#1e1625] transition-all cursor-pointer py-10 px-4"
              >
                <input 
                  type="file" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  accept="image/*"
                />
                {image ? (
                  <img src={image} alt="Upload" className="w-full max-h-48 object-contain rounded-lg" />
                ) : (
                  <>
                    <div className="size-12 rounded-full bg-border-dark flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-2xl">cloud_upload</span>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold">点击上传 或 拖拽照片</p>
                      <p className="text-xs text-text-secondary mt-1">支持 JPG, PNG (最大 5MB)</p>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2">
              <span className="material-symbols-outlined text-gray-500 text-xs mt-0.5">lock</span>
              <p className="text-xs text-gray-500 leading-relaxed">您的照片仅用于发型匹配，处理完成后将立即从服务器删除，确您的隐私安全。</p>
            </div>
          </div>

          <div className="bg-surface-dark rounded-2xl p-6 border border-border-dark shadow-xl flex flex-col gap-6">
            <div>
              <h3 className="text-sm font-bold text-white mb-3">发型风格</h3>
              <div className="flex flex-wrap gap-2">
                {['全部', '日韩风', '欧美风', '商务'].map((s, idx) => (
                  <button 
                    key={s}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${idx === 0 ? 'bg-primary text-white' : 'bg-border-dark text-text-secondary hover:text-white'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <button 
                onClick={runAnalysis}
                disabled={!image || isAnalyzing}
                className={`w-full rounded-xl h-12 text-white font-bold text-base shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${!image || isAnalyzing ? 'bg-gray-600 cursor-not-allowed' : 'bg-primary hover:bg-primary-hover shadow-primary/25'}`}
              >
                {isAnalyzing ? (
                  <span className="animate-spin material-symbols-outlined">autorenew</span>
                ) : (
                  <span className="material-symbols-outlined">auto_awesome</span>
                )}
                <span>{isAnalyzing ? '分析中...' : '开始智能匹配'}</span>
              </button>
            </div>
          </div>
        </aside>

        <section className="flex-1 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">推荐发型</h3>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <span>排序:</span>
              <select className="bg-transparent border-none py-0 pl-2 pr-8 text-sm font-medium focus:ring-0 cursor-pointer">
                <option>匹配度最高</option>
                <option>最新</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {results.length > 0 ? (
              results.map(res => (
                <div key={res.id} className="group relative flex flex-col bg-surface-dark rounded-2xl overflow-hidden border border-border-dark shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                  <div className="relative aspect-[3/4] overflow-hidden bg-slate-800">
                    <div className="absolute top-3 right-3 z-10 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm text-green-400">check_circle</span>
                      {res.matchScore}% 匹配
                    </div>
                    <img src={res.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={res.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-base font-bold text-white">{res.name}</h4>
                      <span className="text-xs bg-white/10 px-2 py-1 rounded text-slate-300">{res.style}</span>
                    </div>
                    <p className="text-sm text-text-secondary line-clamp-3">{res.description}</p>
                    <button 
                      onClick={() => onSaveResult(res)}
                      className="mt-4 w-full py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold transition-colors"
                    >
                      保存此推荐
                    </button>
                  </div>
                </div>
              ))
            ) : isAnalyzing ? (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-primary">
                <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="animate-pulse">正在利用 AI 深度分析您的脸型特征...</p>
              </div>
            ) : (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-text-secondary">
                <span className="material-symbols-outlined text-6xl mb-4">image_search</span>
                <p>上传照片后点击“开始智能匹配”查看推荐</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MatchView;
