import React, { useState, useEffect } from 'react';
import { EnvironmentConfig, EnvironmentResult } from '../types';
import { mockEnvironmentResult, mockToolMethods } from '../lib/mockData';
import { ChevronRight, Check, Loader2, Database, User, Bot, Sparkles, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  { id: 1, title: 'Data Source', icon: Database },
  { id: 2, title: 'Simulated User', icon: User },
  { id: 3, title: 'Tool Mocker', icon: Bot },
  { id: 4, title: 'Review & Create', icon: Sparkles },
];

const EnvironmentCreate: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  const [creationProgress, setCreationProgress] = useState(0);
  const [result, setResult] = useState<EnvironmentResult | null>(null);

  const [config, setConfig] = useState<EnvironmentConfig>({
    dataset: 'SGD',
    numTrainDialogues: 100,
    numEvalDialogues: 20,
    strategy: 'bootstrap',
    maxFewShot: 4,
    optimizationModel: 'gemini-3-pro-preview',
    llmFallback: true,
  });

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(c => c + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  const handleCreate = () => {
    setIsCreating(true);
    // Simulate creation process
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setCreationProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsCreating(false);
        setResult(mockEnvironmentResult);
      }
    }, 150);
  };

  if (result) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-8 text-center">
          <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Environment Created Successfully!</h2>
          <p className="text-emerald-200">ID: <span className="font-mono bg-emerald-950 px-2 py-0.5 rounded text-emerald-400">{result.id}</span></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
            <div className="text-sm text-slate-400 mb-1">Baseline Score</div>
            <div className="text-2xl font-bold text-slate-200">{result.metrics.baselineScore}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
            <div className="text-sm text-slate-400 mb-1">Optimized Score</div>
            <div className="text-3xl font-bold text-emerald-400">{result.metrics.optimizedScore}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-center">
            <div className="text-sm text-slate-400 mb-1">Improvement</div>
            <div className="text-2xl font-bold text-primary-500">+{result.metrics.improvementPct}%</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 bg-slate-950/50">
            <h3 className="font-semibold text-white">Learned Few-Shot Demo</h3>
          </div>
          <div className="p-6 font-mono text-sm bg-slate-950 space-y-4">
            {result.fewShotDemos.map((demo, idx) => (
               <div key={idx} className="bg-slate-900/50 p-4 rounded border border-slate-800">
                  <div className="text-slate-500 mb-2"># Demo {idx + 1}</div>
                  <div className="space-y-2">
                    <div className="text-blue-400"><span className="text-slate-500">Goal:</span> {demo.userGoal}</div>
                    <div className="text-emerald-400"><span className="text-slate-500">Assistant:</span> {demo.assistantResponse}</div>
                    <div className="text-purple-400"><span className="text-slate-500">User:</span> {demo.userMessage}</div>
                  </div>
               </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-4">
           <Link to="/training" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Proceed to Training
           </Link>
        </div>
      </div>
    );
  }

  if (isCreating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <Loader2 className="w-16 h-16 text-primary-500 animate-spin" />
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Optimizing Simulated User...</h2>
          <p className="text-slate-400">Bootstrapping from {config.numTrainDialogues} {config.dataset} traces</p>
        </div>
        <div className="w-full max-w-md bg-slate-800 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-primary-500 h-full transition-all duration-300 ease-out"
            style={{ width: `${creationProgress}%` }}
          />
        </div>
        <div className="text-sm text-slate-500 font-mono">Step: Optimizing few-shot prompts ({Math.round(creationProgress)}%)</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Create Environment</h1>
        <p className="text-slate-400">Configure the data source and simulated user agents for RL training.</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -z-10 transform -translate-y-1/2" />
        {steps.map((step) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          return (
            <div key={step.id} className="flex flex-col items-center bg-slate-950 px-4">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isActive ? 'border-primary-500 bg-primary-500/20 text-primary-500' :
                  isCompleted ? 'border-primary-500 bg-primary-500 text-white' :
                  'border-slate-700 bg-slate-900 text-slate-500'
                }`}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
              </div>
              <span className={`mt-2 text-sm font-medium ${isActive || isCompleted ? 'text-white' : 'text-slate-500'}`}>
                {step.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Wizard Content */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 mb-8 min-h-[400px]">
        
        {/* Step 1: Data Source */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-primary-500" />
              Configure Data Source
            </h3>
            <div className="grid gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Dataset</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                  value={config.dataset}
                  onChange={e => setConfig({...config, dataset: e.target.value})}
                >
                  <option value="SGD">Schema Guided Dialogue (SGD)</option>
                  <option value="MultiWoz">MultiWOZ 2.2</option>
                  <option value="Custom">Custom Upload...</option>
                </select>
                <p className="text-xs text-slate-500 mt-2">Default dataset for customer service interactions.</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Training Dialogues: <span className="text-primary-400">{config.numTrainDialogues}</span>
                    </label>
                    <input 
                      type="range" min="50" max="500" step="10"
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                      value={config.numTrainDialogues}
                      onChange={e => setConfig({...config, numTrainDialogues: parseInt(e.target.value)})}
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Eval Dialogues: <span className="text-primary-400">{config.numEvalDialogues}</span>
                    </label>
                    <input 
                      type="range" min="10" max="100" step="5"
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                      value={config.numEvalDialogues}
                      onChange={e => setConfig({...config, numEvalDialogues: parseInt(e.target.value)})}
                    />
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Simulated User */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-primary-500" />
              Simulated User Configuration
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                className={`p-4 rounded-lg border cursor-pointer transition-all ${config.strategy === 'bootstrap' ? 'bg-primary-500/10 border-primary-500' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}
                onClick={() => setConfig({...config, strategy: 'bootstrap'})}
              >
                <div className="font-semibold text-white mb-1">BootstrapFewShot</div>
                <p className="text-sm text-slate-400">Fast optimization. Good for initial baselines.</p>
              </div>
              <div 
                className={`p-4 rounded-lg border cursor-pointer transition-all ${config.strategy === 'mipro' ? 'bg-primary-500/10 border-primary-500' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}
                onClick={() => setConfig({...config, strategy: 'mipro'})}
              >
                <div className="font-semibold text-white mb-1">MIPRO</div>
                <p className="text-sm text-slate-400">Multi-prompt optimization. Higher quality, takes longer.</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Optimization Model</label>
              <select 
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                value={config.optimizationModel}
                onChange={e => setConfig({...config, optimizationModel: e.target.value})}
              >
                <option value="gemini-3-pro-preview">gemini-3-pro-preview (Recommended)</option>
                <option value="gemini-2.5-flash">gemini-2.5-flash</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Max Few-Shot Demos: <span className="text-primary-400">{config.maxFewShot}</span>
              </label>
              <input 
                type="range" min="0" max="8" step="1"
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                value={config.maxFewShot}
                onChange={e => setConfig({...config, maxFewShot: parseInt(e.target.value)})}
              />
            </div>
          </div>
        )}

        {/* Step 3: Tool Mocker */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary-500" />
              Tool Mocker Configuration
            </h3>
            
            <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-lg">
              <div>
                <div className="font-medium text-white">LLM Fallback</div>
                <div className="text-sm text-slate-400">Use LLM to generate responses for unseen tool queries</div>
              </div>
              <button 
                className={`w-12 h-6 rounded-full p-1 transition-colors ${config.llmFallback ? 'bg-primary-500' : 'bg-slate-700'}`}
                onClick={() => setConfig({...config, llmFallback: !config.llmFallback})}
              >
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${config.llmFallback ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Available Tool Methods</label>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 max-h-48 overflow-y-auto grid grid-cols-2 gap-2">
                {mockToolMethods.map((method) => (
                  <div key={method} className="flex items-center gap-2 text-sm text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fade-in">
             <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-500" />
              Review Configuration
            </h3>
            
            <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
               <div className="p-4 grid grid-cols-2 gap-y-4 text-sm">
                  <div className="text-slate-400">Dataset</div>
                  <div className="text-white font-medium text-right">{config.dataset}</div>
                  
                  <div className="text-slate-400">Training Size</div>
                  <div className="text-white font-medium text-right">{config.numTrainDialogues} dialogues</div>

                  <div className="text-slate-400">Strategy</div>
                  <div className="text-white font-medium text-right uppercase">{config.strategy}</div>
                  
                  <div className="text-slate-400">Optimization Model</div>
                  <div className="text-white font-medium text-right">{config.optimizationModel}</div>

                  <div className="text-slate-400">LLM Tool Fallback</div>
                  <div className={`font-medium text-right ${config.llmFallback ? 'text-emerald-400' : 'text-red-400'}`}>
                    {config.llmFallback ? 'Enabled' : 'Disabled'}
                  </div>
               </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-amber-500/10 text-amber-200 text-sm rounded-lg border border-amber-500/20">
               <AlertCircle className="w-5 h-5 shrink-0" />
               <p>Creating this environment will consume approximately <strong>${(config.numTrainDialogues * 0.05).toFixed(2)}</strong> in LLM API credits based on the selected model and training size.</p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Actions */}
      <div className="flex justify-between">
        <button 
          onClick={handleBack}
          disabled={currentStep === 1}
          className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
            currentStep === 1 
              ? 'bg-slate-900 text-slate-600 cursor-not-allowed' 
              : 'bg-slate-800 text-white hover:bg-slate-700'
          }`}
        >
          Back
        </button>

        <button 
          onClick={currentStep === 4 ? handleCreate : handleNext}
          className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-8 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-primary-900/20"
        >
          {currentStep === 4 ? 'Create Environment' : 'Next Step'}
          {currentStep !== 4 && <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default EnvironmentCreate;