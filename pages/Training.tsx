import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Play, RotateCw, Terminal, TrendingUp, Zap } from 'lucide-react';
import { TrainingMetric, TrainingEvent, TrainingResult } from '../types';
import { mockTrainingResult } from '../lib/mockData';

const Training: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dspy' | 'grpo'>('dspy');
  const [isTraining, setIsTraining] = useState(false);
  const [progress, setProgress] = useState(0);
  const [metrics, setMetrics] = useState<TrainingMetric[]>([]);
  const [events, setEvents] = useState<TrainingEvent[]>([]);
  const [result, setResult] = useState<TrainingResult | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const startTraining = () => {
    setIsTraining(true);
    setProgress(0);
    setMetrics([]);
    setEvents([{ time: new Date().toLocaleTimeString(), message: 'Training initialized...', type: 'info' }]);
    setResult(null);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [events]);

  useEffect(() => {
    if (!isTraining) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsTraining(false);
          setEvents(prevEvents => [...prevEvents, {
            time: new Date().toLocaleTimeString(),
            message: 'Training completed successfully!',
            type: 'success'
          }]);
          setResult(mockTrainingResult);
          return 100;
        }
        return prev + 1;
      });

      // Add dummy metrics
      setMetrics(prev => {
        const step = prev.length + 1;
        const reward = Math.min(0.85, 0.4 + (step / 100) * 0.4 + Math.random() * 0.05);
        const loss = Math.max(0.2, 2.0 - (step / 100) * 1.5 + Math.random() * 0.1);
        
        // Add events randomly
        if (step % 10 === 0) {
           setEvents(prevEvents => [...prevEvents, {
              time: new Date().toLocaleTimeString(),
              message: `Step ${step}: reward=${reward.toFixed(3)} loss=${loss.toFixed(3)}`,
              type: 'progress'
           }]);
        }
        
        return [...prev, { step, reward, loss }];
      });

    }, 100);

    return () => clearInterval(interval);
  }, [isTraining]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-bold text-white mb-1">Training Dashboard</h1>
           <p className="text-slate-400">Optimize prompts with DSPy or fine-tune models using GRPO.</p>
        </div>
        {isTraining && (
          <div className="flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
             <div className="flex items-center gap-2">
               <RotateCw className="w-4 h-4 text-primary-500 animate-spin" />
               <span className="text-sm font-medium text-slate-200">Training in progress...</span>
             </div>
             <div className="h-4 w-px bg-slate-700 mx-2" />
             <span className="text-sm font-mono text-primary-400">{progress}%</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800">
        <button 
          className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'dspy' ? 'border-primary-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
          onClick={() => setActiveTab('dspy')}
        >
          Prompt Optimization (DSPy)
        </button>
        <button 
          className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'grpo' ? 'border-primary-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
          onClick={() => setActiveTab('grpo')}
        >
          Model Fine-tuning (GRPO)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Config Panel */}
        <div className="space-y-6">
           <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                 <Zap className="w-4 h-4 text-yellow-400" />
                 Configuration
              </h3>
              
              <div className="space-y-4">
                 <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Environment</label>
                    <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-primary-500">
                       <option>restaurant-booking-v1</option>
                       <option>customer-support-retail</option>
                    </select>
                 </div>

                 {activeTab === 'dspy' ? (
                   <>
                     <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Optimizer Strategy</label>
                        <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-primary-500">
                           <option>MIPRO (Multi-Prompt)</option>
                           <option>BootstrapFewShot</option>
                           <option>COPRO</option>
                        </select>
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Metric Judge</label>
                        <div className="text-sm text-slate-300 bg-slate-950 px-3 py-2 rounded border border-slate-800">
                           Gemini 3.0 Pro (RewardFunction)
                        </div>
                     </div>
                   </>
                 ) : (
                   <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Base Model</label>
                        <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-primary-500">
                           <option>gemma-2-2b-it</option>
                           <option>gemma-2-9b-it</option>
                        </select>
                     </div>
                     <div className="flex items-center justify-between">
                        <label className="text-sm text-slate-300">Use LoRA</label>
                        <div className="w-8 h-4 bg-primary-600 rounded-full relative">
                           <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                        </div>
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Max Steps</label>
                        <input type="number" defaultValue={500} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-primary-500" />
                     </div>
                   </>
                 )}

                 <button 
                    onClick={startTraining}
                    disabled={isTraining}
                    className={`w-full py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 mt-4 transition-all ${
                       isTraining 
                       ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                       : 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-900/20'
                    }`}
                 >
                    {isTraining ? 'Training...' : <><Play className="w-4 h-4" /> Start Training</>}
                 </button>
              </div>
           </div>

           {/* Results Summary (if done) */}
           {result && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 animate-fade-in">
                 <h3 className="font-semibold text-white mb-4">Results</h3>
                 <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                       <div className="text-xs text-slate-500">Base Score</div>
                       <div className="text-xl font-bold text-slate-300">{result.baseScore}</div>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-lg border border-emerald-500/30">
                       <div className="text-xs text-slate-500">Trained Score</div>
                       <div className="text-xl font-bold text-emerald-400">{result.trainedScore}</div>
                    </div>
                 </div>
                 <div className="text-sm text-slate-400">
                    Improvement: <span className="text-emerald-400 font-bold">+{result.improvementPct}%</span>
                 </div>
              </div>
           )}
        </div>

        {/* Charts & Logs Area */}
        <div className="lg:col-span-2 space-y-6">
           {/* Chart */}
           <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 min-h-[300px]">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="font-semibold text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-400" />
                    Live Metrics
                 </h3>
                 <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                       <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Reward
                    </div>
                    {activeTab === 'grpo' && (
                       <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-500"></span> Loss
                       </div>
                    )}
                 </div>
              </div>

              <div className="h-[250px] w-full">
                 {metrics.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                       <LineChart data={metrics}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="step" stroke="#475569" tick={{fontSize: 12}} />
                          <YAxis stroke="#475569" tick={{fontSize: 12}} />
                          <Tooltip 
                             contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }} 
                             itemStyle={{ color: '#f8fafc' }}
                          />
                          <Line type="monotone" dataKey="reward" stroke="#10b981" strokeWidth={2} dot={false} />
                          {activeTab === 'grpo' && (
                             <Line type="monotone" dataKey="loss" stroke="#f43f5e" strokeWidth={2} dot={false} />
                          )}
                       </LineChart>
                    </ResponsiveContainer>
                 ) : (
                    <div className="h-full flex items-center justify-center text-slate-600">
                       <div className="text-center">
                          <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p>Waiting for training to start...</p>
                       </div>
                    </div>
                 )}
              </div>
           </div>

           {/* Console Log */}
           <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-sm h-[250px] flex flex-col">
              <div className="flex items-center gap-2 text-slate-400 mb-2 border-b border-slate-900 pb-2">
                 <Terminal className="w-4 h-4" />
                 <span>Training Log</span>
              </div>
              <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
                 {events.length === 0 && <span className="text-slate-600 italic">No events yet...</span>}
                 {events.map((event, i) => (
                    <div key={i} className="flex gap-2 text-xs">
                       <span className="text-slate-500 shrink-0">[{event.time}]</span>
                       <span className={`${
                          event.type === 'error' ? 'text-red-400' :
                          event.type === 'success' ? 'text-emerald-400' :
                          event.type === 'progress' ? 'text-blue-400' : 'text-slate-300'
                       }`}>
                          {event.message}
                       </span>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Training;