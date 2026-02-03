import React, { useState } from 'react';
import UploadForm from './components/UploadForm';
import McqDisplay from './components/McqDisplay';

function App() {
  const [mcqs, setMcqs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Eastudy</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">Beta</span>
          </div>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">GitHub</a>
        </div>
      </nav>
    
      {/* Hero Section */}
      <header className="bg-white border-b border-slate-100 py-12 sm:py-20 text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Master Your Study Material
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Upload any PDF and instantly generate tailored multiple-choice questions using advanced AI.
          Optimized for students, powered by Gemini.
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white shadow-xl shadow-slate-200/60 rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-100 transition-all hover:shadow-2xl hover:shadow-slate-200/80">
            <UploadForm setMcqs={setMcqs} setLoading={setLoading} setError={setError} />
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center mt-12 space-y-4 animate-fade-in-up">
              <div className="relative w-16 h-16">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-100 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-slate-600 font-medium">Analyzing PDF & Generating Questions...</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-8 animate-fade-in-up">
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 16" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 font-medium">
                      {error}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {!loading && mcqs.length > 0 && (
            <div className="mt-12 animate-fade-in-up">
              <McqDisplay mcqs={mcqs} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Eastudy. AI-Powered Learning Assessment.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
