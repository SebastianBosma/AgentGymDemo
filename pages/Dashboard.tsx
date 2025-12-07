import React from 'react';
import { dashboardData } from '../lib/mockData';
import { ActivityItem } from '../types';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Database, 
  Bot, 
  TrendingUp, 
  Clock, 
  PlayCircle,
  Plus,
  ArrowRight
} from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, colorClass }: any) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10`}>
        <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
      </div>
      {subtext && <span className="text-xs text-slate-500 font-medium">{subtext}</span>}
    </div>
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    <div className="text-sm text-slate-400">{title}</div>
  </div>
);

const ActivityRow: React.FC<{ item: ActivityItem }> = ({ item }) => (
  <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-900/50 transition-colors border-b border-slate-900 last:border-0">
    <div className={`mt-1 w-2 h-2 rounded-full ${
      item.status === 'success' ? 'bg-emerald-500' : 
      item.status === 'active' ? 'bg-blue-500' : 'bg-amber-500'
    }`} />
    <div className="flex-1">
      <p className="text-sm font-medium text-slate-200">{item.action}</p>
      <p className="text-xs text-slate-400 mt-0.5">{item.name}</p>
    </div>
    <span className="text-xs text-slate-500 whitespace-nowrap">{item.time}</span>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Welcome back, Engineer</h2>
          <p className="text-slate-400 mt-1">Here's what's happening with your RL environments today.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/environment/create" className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-primary-900/20">
            <Plus className="w-4 h-4" />
            New Environment
          </Link>
          <Link to="/playground" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-medium transition-colors border border-slate-700">
            <PlayCircle className="w-4 h-4" />
            Open Playground
          </Link>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Active Environments" 
          value={dashboardData.environments} 
          icon={Database} 
          colorClass="bg-blue-500 text-blue-500"
          subtext="+1 this week"
        />
        <StatCard 
          title="Training Runs" 
          value={dashboardData.trainingRuns} 
          icon={BarChart3} 
          colorClass="bg-amber-500 text-amber-500"
          subtext="2 currently running"
        />
        <StatCard 
          title="Deployed Models" 
          value={dashboardData.deployedModels} 
          icon={Bot} 
          colorClass="bg-purple-500 text-purple-500"
          subtext="99.9% uptime"
        />
      </div>

      {/* Secondary Stats & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Stats */}
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-500" />
            Performance Overview
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
               <div className="text-slate-400 text-sm mb-1">Total User Goals</div>
               <div className="text-2xl font-bold text-white">{dashboardData.stats.userGoals.toLocaleString()}</div>
               <div className="text-xs text-emerald-500 mt-2 flex items-center">
                 <ArrowRight className="w-3 h-3 mr-1 rotate-[-45deg]" /> 12% increase
               </div>
             </div>
             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
               <div className="text-slate-400 text-sm mb-1">Tool Methods</div>
               <div className="text-2xl font-bold text-white">{dashboardData.stats.toolMethods}</div>
               <div className="text-xs text-slate-500 mt-2">Across 4 APIs</div>
             </div>
             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
               <div className="text-slate-400 text-sm mb-1">Avg Reward Score</div>
               <div className="text-2xl font-bold text-emerald-400">{dashboardData.stats.avgRewardScore}</div>
               <div className="text-xs text-slate-500 mt-2">Target: 0.85</div>
             </div>
          </div>

          <div className="mt-8">
             <h4 className="text-sm font-medium text-slate-300 mb-4">System Health</h4>
             <div className="space-y-4">
                <div>
                   <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">GPU Utilization</span>
                      <span className="text-slate-200">78%</span>
                   </div>
                   <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">API Latency</span>
                      <span className="text-slate-200">124ms</span>
                   </div>
                   <div className="w-full bg-slate-800 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-800 bg-slate-900/80">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-slate-400" />
              Recent Activity
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[400px]">
            {dashboardData.recentActivity.map((item, idx) => (
              <ActivityRow key={idx} item={item} />
            ))}
            <div className="p-4 text-center">
              <button className="text-xs text-primary-400 hover:text-primary-300 font-medium transition-colors">
                View all activity
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;