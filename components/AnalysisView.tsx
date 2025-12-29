import React from 'react';
import { AnalysisResult } from '../types';
import { Sparkles, Zap, Aperture, Hash } from 'lucide-react';

interface AnalysisViewProps {
  result: AnalysisResult;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result }) => {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-8 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-purple-400" />
        <h2 className="text-lg font-semibold text-white">AI Analysis Result</h2>
      </div>
      
      <p className="text-zinc-400 mb-6 text-sm leading-relaxed border-l-2 border-zinc-700 pl-4">
        "{result.description}"
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
           <div className="flex items-center gap-2 text-zinc-500 mb-1 text-xs uppercase tracking-wider font-bold">
             <Aperture className="w-3 h-3" />
             Mood
           </div>
           <div className="text-xl font-medium text-white">{result.mood}</div>
        </div>
        
        <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
           <div className="flex items-center gap-2 text-zinc-500 mb-1 text-xs uppercase tracking-wider font-bold">
             <Zap className="w-3 h-3" />
             Energy Level
           </div>
           <div className={`text-xl font-medium ${
             result.energy === 'High' ? 'text-red-400' :
             result.energy === 'Medium' ? 'text-yellow-400' : 'text-blue-400'
           }`}>
             {result.energy}
           </div>
        </div>

        <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
           <div className="flex items-center gap-2 text-zinc-500 mb-1 text-xs uppercase tracking-wider font-bold">
             <Hash className="w-3 h-3" />
             Scene Context
           </div>
           <div className="text-xl font-medium text-white">{result.scene}</div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {result.keywords.map((keyword, idx) => (
          <span key={idx} className="bg-purple-500/10 text-purple-300 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-medium">
            #{keyword}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnalysisView;
