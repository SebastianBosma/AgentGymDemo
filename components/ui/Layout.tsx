import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, BrainCircuit, MessageSquareText, Settings, User } from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
          isActive
            ? 'bg-primary-600/10 text-primary-500 font-medium'
            : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
        }`
      }
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </NavLink>
  );
};

const Layout: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-900 bg-slate-950 flex flex-col">
        <div className="p-6 border-b border-slate-900">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-white">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-cyan-500 flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            Agent Gym
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-2 mt-4">Platform</div>
          <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem to="/environment/create" icon={PlusCircle} label="Create Environment" />
          <SidebarItem to="/training" icon={BrainCircuit} label="Training" />
          <SidebarItem to="/playground" icon={MessageSquareText} label="Playground" />

          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-2 mt-8">Settings</div>
          <SidebarItem to="/settings" icon={Settings} label="Configuration" />
          <SidebarItem to="/profile" icon={User} label="Profile" />
        </nav>

        <div className="p-4 border-t border-slate-900">
          <div className="bg-slate-900/50 rounded-lg p-3">
            <div className="text-xs text-slate-400">Current Project</div>
            <div className="text-sm font-medium truncate">Customer Service V2</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 border-b border-slate-900 flex items-center justify-between px-8 bg-slate-950/80 backdrop-blur-sm z-10">
          <h1 className="text-lg font-semibold capitalize text-slate-200">
             {location.pathname === '/' ? 'Dashboard' : location.pathname.split('/')[1].replace('-', ' ')}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              System Operational
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
