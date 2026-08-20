import React from 'react';
import Logo from '../Logo';
import { LogOut, User, Search, Bell, MessageCircle, Home, Briefcase, Layout, Zap, Users, Menu } from 'lucide-react';
// Firebase supprimé - authentification simulée

interface NavbarProps {
  userProfile: any;
  onOnboardingTrigger: () => void;
  onOpenChat: () => void;
  onOpenNotifications: () => void;
  onNavigate: (view: 'feed' | 'tools' | 'video' | 'marketplace' | 'profile', tab?: string) => void;
  onOpenSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ userProfile, onOnboardingTrigger, onOpenChat, onOpenNotifications, onNavigate, onOpenSidebar }) => (
  <div className="fixed top-0 left-0 w-full z-50">
    {/* Desktop Navbar - Scale.com Style */}
    <nav className="hidden md:block glass border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-12">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { onNavigate('feed', 'city'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <Logo size={36} className="rounded-lg" />
            <span className="text-xl font-bold tracking-tight text-white">WANZCORP</span>
          </div>
          
          <div className="flex items-center space-x-8">
            {['Platform', 'Solutions', 'Developers', 'Company'].map(item => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-6">
          {userProfile && (
            <div className="flex items-center space-x-4 pr-6 border-r border-white/10">
              <button 
                onClick={() => onNavigate('feed', 'city')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Home size={18} />
              </button>
              <button 
                onClick={() => onNavigate('tools')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Layout size={18} />
              </button>
            </div>
          )}

          {userProfile ? (
            <div className="flex items-center space-x-4">
              <button 
                onClick={onOpenChat}
                className="p-2 text-gray-400 hover:text-white transition-colors relative"
              >
                <MessageCircle size={18} />
              </button>
              
              <button 
                onClick={onOpenNotifications}
                className="p-2 text-gray-400 hover:text-white transition-colors relative"
              >
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="flex items-center space-x-3 pl-4 border-l border-white/10">
                <img 
                  src={userProfile.avatar} 
                  alt={userProfile.name} 
                  className="w-8 h-8 rounded-full border border-white/10 object-cover cursor-pointer hover:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <a href="#contact" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Contact Sales</a>
              <button 
                onClick={onOnboardingTrigger}
                className="px-5 py-2.5 bg-white text-brand-dark text-sm font-semibold rounded-full hover:bg-gray-100 transition-all cursor-pointer"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>

    {/* Mobile Header */}
    <div className="md:hidden glass border-b border-white/5 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('feed', 'city')}>
        <Logo size={32} className="rounded-lg" />
        <span className="text-lg font-bold tracking-tight text-white">WANZCORP</span>
      </div>
      <div className="flex items-center space-x-3">
        <button className="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <Search size={18} />
        </button>
        <button 
          onClick={onOpenChat}
          className="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors relative"
        >
          <MessageCircle size={18} />
        </button>
        <button 
          onClick={onOpenSidebar}
          className="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          <Menu size={18} />
        </button>
      </div>
    </div>

    {/* Mobile Tab Bar */}
    {userProfile && (
      <div className="md:hidden glass border-t border-white/5 flex items-center justify-around py-2">
        <button 
          onClick={() => onNavigate('feed', 'city')}
          className="flex-1 py-2 flex flex-col items-center justify-center text-brand-accent"
        >
          <Home size={20} />
        </button>
        <button 
          onClick={() => onNavigate('tools')}
          className="flex-1 py-2 flex flex-col items-center justify-center text-gray-500 hover:text-white transition-colors"
        >
          <Layout size={20} />
        </button>
        <button 
          onClick={() => onNavigate('marketplace')}
          className="flex-1 py-2 flex flex-col items-center justify-center text-gray-500 hover:text-white transition-colors"
        >
          <Briefcase size={20} />
        </button>
        <button 
          onClick={() => onNavigate('profile')}
          className="flex-1 py-2 flex flex-col items-center justify-center text-gray-500 hover:text-white transition-colors"
        >
          <User size={20} />
        </button>
      </div>
    )}
  </div>
);

export default Navbar;
