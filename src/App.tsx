import { useState } from 'react';
import styles from './CoverLetterApp.module.css'; 
import api from './api/axios';

const App = () => {
  const [step, setStep] = useState(1);
  const [resume, setResume] = useState('');
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStep(2);
    console.log(resume, jd)
    const {data} = await api.post('/ai/generate', { resume, jd })
    // Logic for your side project - later replace with real API call
    if(!data) throw new Error('Failed to generate cover letter');
    setResult(data);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.backgroundGlow} />

      <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <header className="text-center mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-100">
            AI Powered Career Suite
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Tailor<span className="text-indigo-600">Pro</span>
          </h1>
          <p className="mt-4 text-slate-500 text-lg">Generate hyper-personalized cover letters in seconds.</p>
        </header>

        {/* Stepper UI */}
        <div className="flex items-center justify-center mb-10 space-x-4">
          <div className={`h-2 transition-all duration-500 rounded-full ${step === 1 ? 'bg-indigo-600 w-24' : 'bg-slate-200 w-16'}`} />
          <div className={`h-2 transition-all duration-500 rounded-full ${step === 2 ? 'bg-indigo-600 w-24' : 'bg-slate-200 w-16'}`} />
        </div>

        <main>
          {step === 1 ? (
            <section className={`${styles.card} ${styles.animateFadeIn}`}>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">Professional Context (Resume)</label>
                  <textarea
                    required
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                    className="w-full min-h-[180px] p-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-50/50 outline-none transition-all resize-none text-slate-700 leading-relaxed"
                    placeholder="Paste resume highlights..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">The Opportunity (Job Description)</label>
                  <textarea
                    required
                    value={jd}
                    onChange={(e) => setJd(e.target.value)}
                    className="w-full min-h-[180px] p-5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-50/50 outline-none transition-all resize-none text-slate-700 leading-relaxed"
                    placeholder="Paste job description..."
                  />
                </div>
                <button type="submit" className="w-full py-5 rounded-2xl bg-slate-900 hover:bg-indigo-600 text-white font-bold text-lg transition-all shadow-xl hover:shadow-indigo-200 active:scale-[0.98]">
                  Generate My Letter
                </button>
              </form>
            </section>
          ) : (
            <section className={styles.animateFadeIn}>
              <div className={styles.card}>
                {loading ? (
                  <div className="py-20 text-center">
                    <div className="inline-block w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin mb-6" />
                    <h3 className={`text-xl font-bold text-slate-800 ${styles.animatePulse}`}>Architecting your letter...</h3>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-black text-slate-900">Your Tailored Letter</h2>
                      <button onClick={() => setStep(1)} className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">← Start Over</button>
                    </div>
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-slate-700 leading-loose whitespace-pre-wrap font-medium">
                      {result}
                    </div>
                    <button
                      onClick={copyToClipboard}
                      className={`w-full mt-10 py-5 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${copied ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100'}`}
                    >
                      {copied ? "Copied to Clipboard" : "Copy Result"}
                    </button>
                  </>
                )}
              </div>
            </section>
          )}
        </main>

        <footer className="mt-12 text-center text-slate-400 text-sm font-medium">
          Dockerized Node-Vite Architecture
        </footer>
      </div>
    </div>
  );
};

export default App;