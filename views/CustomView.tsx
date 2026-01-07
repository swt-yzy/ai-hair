
import React, { useState, useRef } from 'react';
import { generateHairstyle } from '../services/geminiService';
import { HairstyleResult } from '../types';

interface CustomViewProps {
  onSaveResult: (result: HairstyleResult) => void;
}

const CustomView: React.FC<CustomViewProps> = ({ onSaveResult }) => {
  const [baseImage, setBaseImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [length, setLength] = useState('50');
  const [color, setColor] = useState('#8c2bee');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getLengthLabel = (val: string) => {
    const v = parseInt(val);
    if (v < 33) return '短发';
    if (v < 66) return '中长发';
    return '长发';
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setGeneratedImage(null);
    try {
      const base64Input = baseImage ? baseImage.split(',')[1] : null;
      const imageUrl = await generateHairstyle(base64Input, prompt, {
        length: getLengthLabel(length),
        color: color
      });
      setGeneratedImage(imageUrl);
    } catch (error) {
      console.error(error);
      alert("生成失败，请重试");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 gap-6 lg:gap-8 flex flex-col lg:flex-row">
      <aside className="w-full lg:w-[400px] flex flex-col gap-6 shrink-0">
        <div className="bg-surface-dark rounded-xl p-5 shadow-sm border border-border-dark">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">上传基底照片</h3>
            <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded">可选</span>
          </div>
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="relative group cursor-pointer flex flex-col items-center justify-center w-full h-48 rounded-xl border-2 border-dashed border-border-dark hover:border-primary bg-[#1e1926] transition-all overflow-hidden"
          >
            {baseImage ? (
              <img src={baseImage} className="w-full h-full object-contain" alt="Base" />
            ) : (
              <div className="flex flex-col items-center">
                <span className="material-symbols-outlined text-4xl text-gray-400 group-hover:text-primary mb-2">add_a_photo</span>
                <p className="text-sm text-text-secondary">点击上传面部照片</p>
              </div>
            )}
            <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => setBaseImage(reader.result as string);
                reader.readAsDataURL(file);
              }
            }} />
          </div>
        </div>

        <div className="bg-surface-dark rounded-xl p-5 shadow-sm border border-border-dark">
          <h3 className="font-bold text-lg mb-4">定制参数</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">发型描述</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-[#1e1926] border border-border-dark rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none h-24 placeholder-gray-600"
                placeholder="例如：波浪卷长发，亚麻色，适合圆脸，韩式风格..."
              />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-300">头发长度</label>
                <span className="text-xs text-primary font-bold">{getLengthLabel(length)}</span>
              </div>
              <input 
                type="range" 
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full h-2 bg-border-dark rounded-lg appearance-none cursor-pointer accent-primary" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300">发色偏好</label>
              <div className="flex flex-wrap gap-3">
                {['#1a1a1a', '#5D4037', '#D7CCC8', '#B71C1C', '#8c2bee'].map(c => (
                  <button 
                    key={c}
                    onClick={() => setColor(c)}
                    className={`size-8 rounded-full border-2 transition-transform hover:scale-110 ${color === c ? 'border-white scale-110' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 pt-4 border-t border-border-dark">
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
              className={`w-full py-3.5 rounded-xl font-bold shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${isGenerating || !prompt ? 'bg-gray-600' : 'bg-primary hover:bg-primary-hover shadow-primary/25'}`}
            >
              {isGenerating ? (
                <span className="material-symbols-outlined animate-spin">autorenew</span>
              ) : (
                <span className="material-symbols-outlined">auto_awesome</span>
              )}
              {isGenerating ? '正在设计中...' : '立即生成'}
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-h-[600px]">
        <div className="hidden lg:flex flex-col mb-6">
          <h1 className="text-3xl font-bold mb-2">生成结果</h1>
          <p className="text-text-secondary">AI 已为您设计出专属造型</p>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="relative w-full h-[500px] md:h-auto rounded-2xl overflow-hidden shadow-xl border border-border-dark bg-[#1a1520] flex items-center justify-center">
            {isGenerating ? (
              <div className="flex flex-col items-center gap-4">
                <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-primary font-bold animate-pulse">AI 正在根据您的要求构思...</p>
              </div>
            ) : generatedImage ? (
              <>
                <img src={generatedImage} className="w-full h-full object-cover" alt="Generated" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <div className="flex justify-between items-center">
                    <div className="text-white">
                      <p className="font-bold text-lg">AI 设计结果</p>
                      <p className="text-xs text-gray-300">刚刚生成</p>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => onSaveResult({
                          id: Date.now().toString(),
                          name: '自定义发型',
                          description: prompt,
                          style: '自定义',
                          imageUrl: generatedImage,
                          date: new Date().toISOString(),
                          isFavorite: false,
                          length: getLengthLabel(length) as any
                        })}
                        className="size-10 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 transition-all"
                      >
                        <span className="material-symbols-outlined">bookmark</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center text-text-secondary opacity-50">
                <span className="material-symbols-outlined text-6xl">brush</span>
                <p className="mt-4">在左侧输入需求并点击生成</p>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4 h-full content-start">
            {[1,2,3].map(i => (
              <div key={i} className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border-dark bg-surface-dark opacity-30">
                <div className="w-full h-full flex items-center justify-center">
                   <span className="material-symbols-outlined text-gray-500">lock</span>
                </div>
              </div>
            ))}
            <div className="relative aspect-[3/4] rounded-xl border-2 border-dashed border-border-dark flex flex-col items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-3xl mb-1">add</span>
              <span className="text-xs font-medium">生成更多</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomView;
