import React from 'react';
import { Home, Swords, BookOpen, Users, User } from 'lucide-react';
import { Tab } from '../types';

interface NavigationProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentTab, onTabChange }) => {
  const navItems: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Accueil', icon: Home },
    { id: 'arena', label: 'Arène', icon: Swords },
    { id: 'practice', label: 'Pratique', icon: BookOpen },
    { id: 'community', label: 'Tribu', icon: Users },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-0 safe-area-pb pointer-events-none">
      <nav className="glass-dark max-w-md mx-auto rounded-2xl shadow-2xl pointer-events-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className="relative flex flex-col items-center justify-center w-full h-full group"
              >
                {isActive && (
                  <div className="absolute top-0 w-8 h-1 bg-yellow-400 rounded-b-full shadow-[0_0_10px_rgba(250,204,21,0.6)] transition-all duration-300" />
                )}
                
                <div className={`transition-all duration-300 ${isActive ? 'transform -translate-y-1' : 'group-active:scale-95'}`}>
                  <item.icon 
                    size={24} 
                    className={`transition-colors duration-300 ${isActive ? 'text-yellow-400' : 'text-slate-400'}`} 
                    strokeWidth={isActive ? 2.5 : 2}
                    fill={isActive ? "currentColor" : "none"}
                    fillOpacity={isActive ? 0.2 : 0}
                  />
                </div>
                
                <span className={`text-[10px] font-medium mt-1 transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-slate-500'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Navigation;