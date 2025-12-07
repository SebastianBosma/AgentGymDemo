import React, { useState, useEffect, useRef } from 'react';
import { availableModels, mockToolMethods } from '../lib/mockData';
import { ConversationTurn } from '../types';
import { Send, Bot, User, Wrench, RefreshCw, Zap, Settings, Play } from 'lucide-react';

const Playground: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState(availableModels[0].id);
  const [messages, setMessages] = useState<ConversationTurn[]>([
    { role: 'assistant', content: "Hello! I'm your trained assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [simulateUser, setSimulateUser] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInputValue('');
    setIsTyping(true);

    // Mock response delay
    setTimeout(() => {
      // Mock random tool call sometimes
      const shouldCallTool = Math.random() > 0.6;
      
      if (shouldCallTool) {
        const toolName = mockToolMethods[Math.floor(Math.random() * 4)]; // Pick first few
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `I'll check ${toolName} for you...`,
          toolCall: { name: toolName, args: { param: "mock_value" } }
        }]);
        
        setTimeout(() => {
           setMessages(prev => [...prev, {
             role: 'tool',
             name: toolName,
             result: { status: 'success', data: 'Mock data result from tool' }
           }]);
           
           setTimeout(() => {
             setMessages(prev => [...prev, {
               role: 'assistant',
               content: `Here is the information from ${toolName}. Can I help with anything else?`
             }]);
             setIsTyping(false);
           }, 800);
        }, 1000);
      } else {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: "I understand. That's a great choice! Is there anything specific you'd like to know about that?"
        }]);
        setIsTyping(false);
      }
    }, 1200);
  };

  // Simulated User Logic
  useEffect(() => {
    if (!simulateUser || isTyping || messages[messages.length - 1].role === 'user') return;

    const timeout = setTimeout(() => {
       const mockUserQueries = [
         "Show me Italian restaurants in downtown.",
         "I want to book a flight to London.",
         "What's the weather like in Tokyo?",
         "Book a table for 2 at 7 PM.",
         "Actually, make it for 4 people."
       ];
       const randomQuery = mockUserQueries[Math.floor(Math.random() * mockUserQueries.length)];
       handleSendMessage(randomQuery);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [simulateUser, messages, isTyping]);

  const resetChat = () => {
    setMessages([{ role: 'assistant', content: "Hello! I'm your trained assistant. How can I help you today?" }]);
    setSimulateUser(false);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Left Sidebar: Controls */}
      <div className="w-72 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-6 h-full overflow-y-auto">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Model</label>
          <div className="relative">
             <select 
               className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-3 pr-8 py-2.5 text-sm text-white appearance-none outline-none focus:border-primary-500"
               value={selectedModel}
               onChange={(e) => setSelectedModel(e.target.value)}
             >
               {availableModels.map(m => (
                 <option key={m.id} value={m.id}>{m.name} ({m.score})</option>
               ))}
             </select>
             <Settings className="absolute right-3 top-3 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>
          <div className="mt-2 text-xs text-slate-500 px-1">
             Environment: <span className="text-slate-300">{availableModels.find(m => m.id === selectedModel)?.environment || 'N/A'}</span>
          </div>
        </div>

        <div>
           <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Simulation</label>
           <div 
             className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${simulateUser ? 'bg-primary-500/10 border-primary-500' : 'bg-slate-950 border-slate-800'}`}
             onClick={() => setSimulateUser(!simulateUser)}
           >
              <div className="flex items-center gap-2">
                 <Zap className={`w-4 h-4 ${simulateUser ? 'text-primary-500' : 'text-slate-500'}`} />
                 <span className="text-sm text-slate-200">Auto-Simulate User</span>
              </div>
              <div className={`w-2 h-2 rounded-full ${simulateUser ? 'bg-primary-500 animate-pulse' : 'bg-slate-700'}`} />
           </div>
           <p className="text-xs text-slate-500 mt-2 px-1">
              {simulateUser ? 'Agent is autonomously conversing with the model.' : 'Manually chat with the model.'}
           </p>
        </div>

        <div className="mt-auto">
           <button 
             onClick={resetChat}
             className="w-full py-2 flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
           >
              <RefreshCw className="w-4 h-4" /> Reset Conversation
           </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col relative">
         {/* Chat Messages */}
         <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                 {msg.role !== 'user' && (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'tool' ? 'bg-purple-900/50 text-purple-400' : 'bg-primary-900/50 text-primary-400'}`}>
                       {msg.role === 'tool' ? <Wrench className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                    </div>
                 )}
                 
                 <div className={`max-w-[70%] space-y-2`}>
                    <div className={`p-4 rounded-2xl ${
                       msg.role === 'user' 
                       ? 'bg-blue-600 text-white rounded-br-none' 
                       : msg.role === 'tool'
                       ? 'bg-slate-950 border border-purple-500/30 text-slate-300 font-mono text-sm'
                       : 'bg-slate-800 text-slate-100 rounded-bl-none'
                    }`}>
                       {msg.toolCall && (
                          <div className="mb-2 text-xs font-mono bg-black/20 p-2 rounded text-primary-300 border border-primary-500/20 flex items-center gap-2">
                             <Wrench className="w-3 h-3" />
                             Calling: {msg.toolCall.name}({JSON.stringify(msg.toolCall.args)})
                          </div>
                       )}
                       {msg.role === 'tool' ? (
                          <div className="space-y-1">
                             <div className="text-xs text-purple-400 font-bold mb-1">Tool Output ({msg.name})</div>
                             <pre className="whitespace-pre-wrap">{JSON.stringify(msg.result, null, 2)}</pre>
                          </div>
                       ) : (
                          msg.content
                       )}
                    </div>
                    {/* Metrics for assistant turns */}
                    {msg.role === 'assistant' && !msg.toolCall && (
                       <div className="flex gap-2 text-xs text-slate-500 pl-1">
                          <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Reward: 0.85</span>
                          <span>•</span>
                          <span>Latency: 240ms</span>
                       </div>
                    )}
                 </div>

                 {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                       <User className="w-5 h-5 text-slate-300" />
                    </div>
                 )}
              </div>
            ))}
            
            {isTyping && (
               <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-900/50 text-primary-400 flex items-center justify-center shrink-0">
                     <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none flex items-center gap-1.5">
                     <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                     <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                     <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                  </div>
               </div>
            )}
            <div ref={messagesEndRef} />
         </div>

         {/* Input Area */}
         <div className="p-4 bg-slate-900 border-t border-slate-800">
            <div className="relative flex items-center">
               <input
                  type="text"
                  placeholder={simulateUser ? "Simulating conversation..." : "Type your message..."}
                  disabled={simulateUser || isTyping}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-4 pr-12 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
               />
               <button 
                  disabled={!inputValue.trim() || simulateUser || isTyping}
                  onClick={() => handleSendMessage(inputValue)}
                  className="absolute right-2 p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 disabled:bg-slate-800 disabled:text-slate-600 transition-colors"
               >
                  <Send className="w-4 h-4" />
               </button>
            </div>
            <div className="text-center mt-2">
               <span className="text-xs text-slate-600">
                  AI may produce inaccurate information about people, places, or facts.
               </span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Playground;
