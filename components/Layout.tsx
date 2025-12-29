import React from 'react';
import { Sparkles, Music, Menu, Github } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-purple-500 to-pink-500 p-2 rounded-lg">
                <Music className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">MoodSync<span className="text-purple-400">AI</span></span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-white hover:text-purple-400 transition-colors">Dashboard</a>
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-white transition-colors">History</a>
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-white transition-colors">Settings</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
               <a href="https://github.com/google-gemini/cookbook" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white">
                  <Github className="w-5 h-5" />
               </a>
               <div className="md:hidden">
                 <button className="text-zinc-400 hover:text-white">
                   <Menu className="w-6 h-6" />
                 </button>
               </div>
               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold border border-zinc-700">
                 US
               </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 mt-12 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 text-center text-zinc-500 text-sm">
          <div className="flex items-center justify-center gap-2 mb-4">
             <Sparkles className="w-4 h-4 text-yellow-500" />
             <span>Powered by Google Gemini 2.5 Flash</span>
          </div>
          <p>&copy; {new Date().getFullYear()} MoodSync AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
