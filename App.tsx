
import React, { useState, useEffect } from 'react';
import Intro from './components/Intro';
import MemorialWall from './components/MemorialWall';
import Statistics from './components/Statistics';
import ContactUs from './components/ContactUs';
import SplashScreen from './components/SplashScreen';
import { AppPhase, Language, Victim } from './types';
import { BarChart2, Home, Volume2, VolumeX, Globe, Mail, Database } from 'lucide-react';
import { TRANSLATIONS, GOOGLE_SHEET_URL, parseCSV, MOCK_DATA } from './data';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(true);
  const [victims, setVictims] = useState<Victim[]>([]);
  const [phase, setPhase] = useState<AppPhase>(AppPhase.INTRO);
  const [muted, setMuted] = useState(true);
  const [lang, setLang] = useState<Language>('fa');
  const [isMockData, setIsMockData] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  // Load Data Effect
  useEffect(() => {
    const fetchData = async () => {
      if (GOOGLE_SHEET_URL) {
        try {
          const response = await fetch(GOOGLE_SHEET_URL);
          if (!response.ok) throw new Error("Network response was not ok");
          const text = await response.text();
          const parsed = parseCSV(text);
          if (parsed.length > 0) {
            setVictims(parsed);
            setIsMockData(false);
          } else {
            console.warn("Parsed CSV was empty, using mock data.");
            setVictims(MOCK_DATA);
            setIsMockData(true);
          }
        } catch (e) {
          console.error("Failed to load Google Sheet, falling back to mock data", e);
          setVictims(MOCK_DATA);
          setIsMockData(true);
        }
      } else {
        setVictims(MOCK_DATA);
        setIsMockData(true);
      }
      setDataLoading(false);
    };
    fetchData();
  }, []);

  const t = TRANSLATIONS[lang];

  const renderPhase = () => {
    switch (phase) {
      case AppPhase.INTRO:
        return <Intro onEnter={() => setPhase(AppPhase.MEMORIAL)} lang={lang} victims={victims} />;
      case AppPhase.MEMORIAL:
        return <MemorialWall lang={lang} victims={victims} />;
      case AppPhase.STATS:
        return <Statistics lang={lang} victims={victims} />;
      case AppPhase.CONTACT:
        return <ContactUs lang={lang} />;
      default:
        return <Intro onEnter={() => setPhase(AppPhase.MEMORIAL)} lang={lang} victims={victims} />;
    }
  };

  const toggleLang = () => {
    setLang(prev => prev === 'fa' ? 'en' : 'fa');
  };

  if (loading || dataLoading) {
    return <SplashScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className={`min-h-screen bg-black text-white relative font-sans ${lang === 'fa' ? 'font-sans' : 'font-sans'}`} dir={lang === 'fa' ? 'rtl' : 'ltr'}>
      
      {/* Language Switcher (Always Visible) */}
      <div className={`fixed top-4 ${lang === 'fa' ? 'left-4' : 'right-4'} z-[60] flex gap-2`}>
        {isMockData && (
            <div className="flex items-center gap-2 bg-yellow-900/50 backdrop-blur border border-yellow-700/50 rounded-full px-3 py-1.5 text-yellow-500 text-xs font-bold" title="Using Test Data - Connect Google Sheet to fix">
                <Database size={14} />
                <span className="hidden sm:inline">DEMO DATA</span>
            </div>
        )}
        <button 
          onClick={toggleLang}
          className="flex items-center gap-2 bg-stone-900/50 backdrop-blur border border-stone-800 rounded-full px-3 py-1.5 text-stone-400 hover:text-white transition-colors text-xs font-bold"
        >
          <Globe size={14} />
          {lang === 'fa' ? 'EN' : 'FA'}
        </button>
      </div>

      {/* Global Navigation (Hidden on Intro) */}
      {phase !== AppPhase.INTRO && (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/90 to-transparent pointer-events-none">
          {/* Logo - Pointer events auto to allow click */}
          <div 
            className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blood-500 to-blood-800 cursor-pointer pointer-events-auto"
            onClick={() => setPhase(AppPhase.INTRO)}
          >
            {t.title}
          </div>
          
          <div className="pointer-events-auto flex items-center gap-2 bg-stone-900/80 backdrop-blur-md rounded-full p-1 px-2 border border-stone-800">
            <button 
              onClick={() => setPhase(AppPhase.MEMORIAL)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm ${phase === AppPhase.MEMORIAL ? 'bg-stone-800 text-white' : 'text-stone-400 hover:text-white'}`}
            >
              <Home size={16} />
              <span className="hidden md:inline">{t.navMemorial}</span>
            </button>
            <button 
               onClick={() => setPhase(AppPhase.STATS)}
               className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm ${phase === AppPhase.STATS ? 'bg-stone-800 text-white' : 'text-stone-400 hover:text-white'}`}
            >
              <BarChart2 size={16} />
              <span className="hidden md:inline">{t.navStats}</span>
            </button>
            <button 
               onClick={() => setPhase(AppPhase.CONTACT)}
               className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm ${phase === AppPhase.CONTACT ? 'bg-stone-800 text-white' : 'text-stone-400 hover:text-white'}`}
            >
              <Mail size={16} />
              <span className="hidden md:inline">{t.navContact}</span>
            </button>
          </div>

          <div className="pointer-events-auto">
            <button onClick={() => setMuted(!muted)} className="text-stone-500 hover:text-blood-500 transition-colors">
                {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="w-full h-full animate-fade-in">
        {renderPhase()}
      </main>

      {/* Footer Signature */}
      {phase !== AppPhase.INTRO && (
        <footer className="py-8 text-center text-stone-800 text-sm">
          <p>{t.footer}</p>
          <div className="text-[10px] mt-2 opacity-50 font-mono">DIGITAL MEMORIAL 2024</div>
        </footer>
      )}
    </div>
  );
};

export default App;
