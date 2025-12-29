import React, { useState } from 'react';
import Layout from './components/Layout';
import FileUpload from './components/FileUpload';
import MusicCard from './components/MusicCard';
import AnalysisView from './components/AnalysisView';
import { AnalysisResult, FileUploadState, MusicTrack, UploadStatus } from './types';
import { analyzeVisualContent } from './services/geminiService';
import { recommendMusic } from './services/recommender';
import { Loader2, Music, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [uploadState, setUploadState] = useState<FileUploadState>({ file: null, previewUrl: null, type: null });
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [recommendations, setRecommendations] = useState<MusicTrack[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileSelect = (state: FileUploadState) => {
    setUploadState(state);
    setStatus('idle');
    setAnalysisResult(null);
    setRecommendations([]);
    setErrorMsg(null);
  };

  const startAnalysis = async () => {
    if (!uploadState.file) return;

    setStatus('analyzing');
    setErrorMsg(null);

    try {
      // 1. Analyze with Gemini
      const result = await analyzeVisualContent(uploadState.file);
      setAnalysisResult(result);

      // 2. Recommend Music
      const tracks = recommendMusic(result);
      setRecommendations(tracks);

      setStatus('complete');
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to analyze content. Please try again.");
      setStatus('error');
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-zinc-400 mb-4">
            Find the perfect sound for your story.
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Upload your video or photo. Our AI analyzes the mood, motion, and scene to recommend the best royalty-free background music.
          </p>
        </div>

        {/* Upload Section */}
        <div className="mb-12">
           <FileUpload onFileSelect={handleFileSelect} disabled={status === 'analyzing'} />
           
           {uploadState.file && status === 'idle' && (
             <div className="mt-6 flex justify-center">
               <button 
                 onClick={startAnalysis}
                 className="bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-purple-900/20 flex items-center gap-2"
               >
                 <Music className="w-5 h-5" />
                 Find Music Matches
               </button>
             </div>
           )}

           {status === 'analyzing' && (
             <div className="mt-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center p-4 bg-zinc-900 rounded-full border border-zinc-800">
                  <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-lg">Analyzing visual content...</h3>
                  <p className="text-zinc-500 text-sm">Detecting mood, motion, and scene context.</p>
                </div>
             </div>
           )}

            {status === 'error' && (
             <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-center gap-2 text-red-400">
                <AlertCircle className="w-5 h-5" />
                <span>{errorMsg}</span>
             </div>
           )}
        </div>

        {/* Results Section */}
        {status === 'complete' && analysisResult && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex items-center justify-between mb-6">
               <h2 className="text-2xl font-bold text-white">Recommendations</h2>
               <span className="text-sm text-zinc-500">Based on your upload</span>
            </div>

            <AnalysisView result={analysisResult} />

            <div className="grid gap-4">
              {recommendations.map(track => (
                <MusicCard key={track.id} track={track} />
              ))}
            </div>

            {recommendations.length === 0 && (
              <p className="text-center text-zinc-500 mt-8">No specific matches found. Try a different file.</p>
            )}
            
            <div className="mt-12 text-center">
              <button 
                onClick={() => handleFileSelect({ file: null, previewUrl: null, type: null })}
                className="text-zinc-400 hover:text-white underline text-sm"
              >
                Start Over
              </button>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
};

export default App;
