
import React, { useState, useEffect, useRef } from 'react';
import { Layout } from './components/Layout';
import { AppState, WeatherData } from './types';
import { analyzeCrop, generateSpeech } from './services/geminiService';
import { VoiceIndicator } from './components/VoiceIndicator';
import { ResultCard } from './components/ResultCard';
import { LanguageCode, translations } from './translations';

const App: React.FC = () => {
  const [uiLang, setUiLang] = useState<LanguageCode>('en');
  const [state, setState] = useState<AppState>({
    image: null,
    analysis: null,
    isAnalyzing: false,
    weather: null,
    error: null,
  });

  const [isListening, setIsListening] = useState(false);
  const [transcription, setTranscription] = useState('');
  
  const recognitionRef = useRef<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showCamera, setShowCamera] = useState(false);

  const t = translations[uiLang];

  useEffect(() => {
    // Attempt auto-detect language based on browser
    const browserLang = navigator.language.split('-')[0];
    if (Object.keys(translations).includes(browserLang)) {
      setUiLang(browserLang as LanguageCode);
    }

    // Get Weather on Load
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        setState(prev => ({
          ...prev,
          weather: {
            temp: 28,
            humidity: 65,
            condition: uiLang === 'ta' ? 'ஈரப்பதமான வானிலை' : 'Humid & Sunny',
            location: 'Nearby Fields'
          }
        }));
      }, (err) => {
        console.warn("Location permission denied. Proceeding without specific weather data.");
      });
    }

    // Init Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      
      recognitionRef.current.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscription(text);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, [uiLang]);

  const handleStartCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setShowCamera(true);
      }
    } catch (err) {
      setState(prev => ({ ...prev, error: 'Could not access camera.' }));
    }
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setState(prev => ({ ...prev, image: dataUrl }));
        
        // Stop stream
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        setShowCamera(false);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setState(prev => ({ ...prev, image: event.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscription('');
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleAnalysis = async () => {
    if (!state.image) {
      setState(prev => ({ ...prev, error: 'Please take a photo or upload an image first.' }));
      return;
    }

    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));
    
    try {
      const weatherString = state.weather 
        ? `${state.weather.temp}°C, ${state.weather.humidity}% humidity, ${state.weather.condition}`
        : "Unknown (Assume local humid conditions)";

      const result = await analyzeCrop(state.image, transcription, weatherString);
      setState(prev => ({ ...prev, analysis: result, isAnalyzing: false }));

      // Handle Voice Output
      if (result.voice_response && result.spoken_summary) {
        const synth = window.speechSynthesis;
        const utterance = new SpeechSynthesisUtterance(result.spoken_summary);
        // Map detected language to browser voice code if possible
        utterance.rate = 0.9; // Farmer friendly slow speed
        synth.speak(utterance);
      }
    } catch (err: any) {
      setState(prev => ({ ...prev, error: err.message || 'Analysis failed.', isAnalyzing: false }));
    }
  };

  return (
    <Layout currentLang={uiLang} onLangChange={setUiLang}>
      {state.error && (
        <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-3xl border border-red-200 flex justify-between items-center shadow-sm animate-in fade-in zoom-in duration-300">
          <div className="flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <span className="font-bold">{state.error}</span>
          </div>
          <button onClick={() => setState(prev => ({ ...prev, error: null }))} className="p-2 hover:bg-red-200 rounded-full">✕</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Input */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-emerald-50">
            <h2 className="text-xl font-black text-emerald-950 mb-6 flex items-center gap-3">
              <span className="bg-emerald-600 p-2.5 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
              </span>
              {t.step1}
            </h2>

            {showCamera ? (
              <div className="relative rounded-[2rem] overflow-hidden bg-black aspect-video shadow-2xl">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                <button 
                  onClick={takePhoto}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-emerald-700 p-5 rounded-full shadow-2xl active:scale-90 transition-transform"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {state.image ? (
                  <div className="relative rounded-[2rem] overflow-hidden border-[6px] border-emerald-50 aspect-video shadow-lg group">
                    <img src={state.image} className="w-full h-full object-cover" alt="Crop preview" />
                    <button 
                      onClick={() => setState(prev => ({ ...prev, image: null }))}
                      className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white p-3 rounded-full hover:bg-black transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={handleStartCamera}
                      className="group flex flex-col items-center justify-center p-10 bg-emerald-50/50 border-3 border-dashed border-emerald-200 rounded-[2rem] hover:bg-emerald-50 hover:border-emerald-400 transition-all active:scale-95"
                    >
                      <div className="bg-emerald-600 p-4 rounded-2xl text-white mb-4 group-hover:scale-110 transition-transform">
                         <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                      </div>
                      <span className="text-emerald-900 font-black text-lg">{t.openCamera}</span>
                    </button>
                    <label className="group flex flex-col items-center justify-center p-10 bg-blue-50/50 border-3 border-dashed border-blue-200 rounded-[2rem] hover:bg-blue-50 hover:border-blue-400 transition-all cursor-pointer active:scale-95">
                      <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                      <div className="bg-blue-600 p-4 rounded-2xl text-white mb-4 group-hover:scale-110 transition-transform">
                         <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                      </div>
                      <span className="text-blue-900 font-black text-lg">{t.uploadPhoto}</span>
                    </label>
                  </div>
                )}
              </div>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </section>

          <section className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-emerald-50">
            <h2 className="text-xl font-black text-emerald-950 mb-6 flex items-center gap-3">
              <span className="bg-emerald-600 p-2.5 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
              </span>
              {t.step2}
            </h2>
            
            <div className="flex flex-col md:flex-row items-center gap-6">
              <button 
                onClick={toggleListening}
                className={`w-24 h-24 rounded-[2rem] flex-shrink-0 transition-all flex items-center justify-center shadow-xl ${isListening ? 'bg-red-500 scale-105 animate-pulse shadow-red-500/30' : 'bg-emerald-600 shadow-emerald-600/30 hover:bg-emerald-700 active:scale-90'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  {isListening ? <rect x="6" y="6" width="12" height="12" rx="2"/> : <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>}
                </svg>
              </button>
              <div className="flex-1 bg-slate-50 border border-slate-200 p-6 rounded-[2rem] min-h-[100px] w-full flex items-center justify-center">
                {isListening ? (
                  <div className="flex flex-col items-center gap-2">
                    <VoiceIndicator isListening={true} />
                    <span className="text-emerald-700 font-black text-lg">{t.listening}</span>
                  </div>
                ) : (
                  <p className="text-slate-500 text-lg text-center font-medium leading-relaxed">
                    {transcription || t.voiceHint}
                  </p>
                )}
              </div>
            </div>
          </section>

          <button 
            disabled={!state.image || state.isAnalyzing}
            onClick={handleAnalysis}
            className={`w-full py-6 rounded-[2rem] font-black text-2xl shadow-2xl transition-all flex items-center justify-center gap-4 active:scale-95 ${(!state.image || state.isAnalyzing) ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-emerald-700 text-white hover:bg-emerald-800 shadow-emerald-900/30'}`}
          >
            {state.isAnalyzing ? (
              <>
                <div className="w-8 h-8 border-[4px] border-white/30 border-t-white rounded-full animate-spin" />
                {t.analyzing}
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                {t.getPlan}
              </>
            )}
          </button>
        </div>

        {/* Right Column: Status/Weather */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-emerald-800 to-teal-950 p-8 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-1/4 -translate-y-1/4">
               <svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            </div>
            
            <h3 className="text-xl font-black mb-6 flex items-center gap-3 relative z-10">
              <span className="text-2xl">📍</span> {t.weatherTitle}
            </h3>
            {state.weather ? (
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="bg-white/10 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 transition-transform hover:scale-105">
                  <p className="text-[10px] opacity-70 uppercase font-black tracking-widest mb-1">{t.temp}</p>
                  <p className="text-3xl font-black">{state.weather.temp}°C</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 transition-transform hover:scale-105">
                  <p className="text-[10px] opacity-70 uppercase font-black tracking-widest mb-1">{t.humidity}</p>
                  <p className="text-3xl font-black">{state.weather.humidity}%</p>
                </div>
                <div className="col-span-2 bg-white/10 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 flex items-center justify-between transition-transform hover:scale-[1.02]">
                  <div>
                    <p className="text-[10px] opacity-70 uppercase font-black tracking-widest mb-1">{t.conditions}</p>
                    <p className="text-xl font-black">{state.weather.condition}</p>
                  </div>
                  <span className="text-5xl animate-bounce">⛅</span>
                </div>
              </div>
            ) : (
              <div className="py-8 flex flex-col items-center gap-4 opacity-50">
                 <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                 <p className="text-sm font-bold animate-pulse">Detecting Environment...</p>
              </div>
            )}
          </div>

          <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-200 shadow-xl shadow-amber-900/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 transform group-hover:scale-110 transition-transform">
               <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M2 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="M12 20v2"/><path d="m17.66 17.66 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            </div>
            <h3 className="text-amber-950 font-black text-xl mb-3 flex items-center gap-3 relative z-10">
              <span className="bg-amber-500 p-2 rounded-xl text-white shadow-lg shadow-amber-500/30">💡</span> 
              {t.proTipTitle}
            </h3>
            <p className="text-amber-900 text-lg leading-relaxed font-semibold relative z-10">
              {t.proTipText}
            </p>
          </div>
        </div>
      </div>

      {state.analysis && <ResultCard result={state.analysis} currentLang={uiLang} />}
    </Layout>
  );
};

export default App;
