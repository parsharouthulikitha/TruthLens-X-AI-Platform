import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import { MOCK_ARTICLES } from './data/mockData';
import { analyzerService } from './services/analyzerService';

// Code-split non-initial pages & heavy WebGL component for fast initial paint
const WorkbenchPage = lazy(() => import('./pages/WorkbenchPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const SourcesPage = lazy(() => import('./pages/SourcesPage'));
const Plasma = lazy(() => import('./components/Plasma'));

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [darkMode, setDarkMode] = useState(true);
  const [currentArticle, setCurrentArticle] = useState(MOCK_ARTICLES[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadBg, setLoadBg] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Delay Plasma WebGL initialization until after initial LCP, FCP, and main thread paint
    const timer = setTimeout(() => setLoadBg(true), 1200);
    return () => clearTimeout(timer);
  }, [darkMode]);

  const handleAnalyze = async (input) => {
    setIsLoading(true);
    setActiveTab('workbench');
    try {
      const result = await analyzerService.analyzeContent(input);
      setCurrentArticle(result);
    } catch (err) {
      console.error('Analysis error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (presetArticle) => {
    setCurrentArticle(presetArticle);
    setActiveTab('workbench');
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white overflow-x-hidden">
      
      {/* Background Plasma Effect Container */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        {loadBg && (
          <Suspense fallback={null}>
            <Plasma
              color="#486581"
              speed={0.3}
              direction="forward"
              scale={1.2}
              opacity={0.6}
              mouseInteractive={true}
              renderScale={0.3}
              iterations={30}
              targetFps={30}
            />
          </Suspense>
        )}
      </div>

      {/* Main UI Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          {activeTab === 'landing' && (
            <LandingPage
              onStartAnalysis={handleAnalyze}
              onSelectPreset={handleSelectPreset}
            />
          )}

          <Suspense fallback={
            <div className="flex items-center justify-center p-12 text-slate-400 text-sm font-medium">
              Loading module...
            </div>
          }>
            {activeTab === 'workbench' && (
              <WorkbenchPage
                currentArticle={currentArticle}
                isLoading={isLoading}
                onAnalyze={handleAnalyze}
                onSelectPreset={handleSelectPreset}
              />
            )}

            {activeTab === 'dashboard' && (
              <DashboardPage
                onSelectArticle={handleSelectPreset}
              />
            )}

            {activeTab === 'sources' && (
              <SourcesPage />
            )}
          </Suspense>
        </main>

        <footer className="border-t border-slate-900/80 bg-slate-950/80 backdrop-blur-md py-8 text-center text-xs text-slate-500 space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <span className="font-semibold text-slate-400">TruthLens X Platform</span>
            <span>•</span>
            <span>AI News Intelligence & Media Literacy Engine</span>
          </div>
          <p>© 2026 TruthLens Inc. Designed for objective, transparent news evaluation.</p>
        </footer>
      </div>

    </div>
  );
}
