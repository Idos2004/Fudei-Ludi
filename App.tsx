import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Arena from './components/Arena';
import Practice from './components/Practice';
import Community from './components/Community';
import Profile from './components/Profile';
import { User, UserRank, Tab } from './types';

// Mock User
const MOCK_USER: User = {
  id: 'u1',
  name: 'Théo',
  rank: UserRank.DISCIPLE,
  xp: 8500,
  manna: 450,
  streak: 12,
  avatar: 'https://picsum.photos/200'
};

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>('dashboard');

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard user={MOCK_USER} onNavigate={setCurrentTab} />;
      case 'arena':
        return <Arena />;
      case 'practice':
        return <Practice />;
      case 'community':
        return <Community />;
      case 'profile':
        return <Profile user={MOCK_USER} />;
      default:
        return <Dashboard user={MOCK_USER} onNavigate={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans mx-auto max-w-md shadow-2xl overflow-hidden relative">
      <main className="h-screen overflow-y-auto">
        {renderContent()}
      </main>
      <Navigation currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
};

export default App;