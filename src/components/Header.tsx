import { useState } from 'react';
import { Menu, X, Crown, Gift, FileText, Phone, Home, Sparkles } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  openLoginModal: () => void;
}

export default function Header({ currentPage, setCurrentPage, openLoginModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { key: 'HOME', label: 'หน้าหลัก', icon: Home },
    { key: 'PROMOTIONS', label: 'โปรโมชั่น', icon: Gift },
    { key: 'ARTICLES', label: 'บทความ', icon: FileText },
    { key: 'CONTACT', label: 'ติดต่อเรา', icon: Phone },
  ] as const;

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-gold-500/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => { setCurrentPage('HOME'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            id="header-logo"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full border border-gold-500 bg-black/80 flex items-center justify-center shadow-[0_0_12px_rgba(229,169,59,0.3)] group-hover:shadow-[0_0_20px_rgba(229,169,59,0.6)] duration-300">
                <Crown className="w-5 h-5 text-gold-400 group-hover:scale-110 duration-300" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black tracking-widest text-lg text-white group-hover:text-gold-300 duration-300">
                GALAXY <span className="gold-text-gradient">LUXE</span>
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-gold-400/80 uppercase">
                Celestial Casino
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center" id="desktop-nav">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setCurrentPage(item.key);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  id={`nav-btn-${item.key.toLowerCase()}`}
                  className={`px-5 py-2.5 rounded-sm flex items-center gap-2 text-sm font-medium tracking-wide transition-all duration-300 uppercase
                    ${isActive 
                      ? 'bg-gradient-to-r from-gold-600/30 to-gold-500/15 border-b-2 border-gold-500 text-gold-300 shadow-[0_4px_12px_rgba(229,169,59,0.1)]' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gold-400' : 'text-gray-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Secondary Actions */}
          <div className="hidden md:flex items-center gap-4" id="header-actions">
            <button
              id="header-register-btn"
              onClick={openLoginModal}
              className="px-5 py-2 text-xs font-semibold tracking-wider text-white border border-white/20 hover:border-gold-300 hover:text-gold-300 uppercase transition-all duration-300 active:scale-95"
            >
              สมัครสมาชิก
            </button>
            <button
              id="header-login-btn"
              onClick={openLoginModal}
              className="relative overflow-hidden group bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 text-black px-6 py-2 text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(229,169,59,0.4)] active:scale-95"
            >
              {/* Shine Overlay animation */}
              <div className="absolute inset-0 w-1/2 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000"></div>
              <div className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>เข้าสู่ระบบ</span>
              </div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden" id="mobile-menu-btn-container">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="block h-6 w-6 text-gold-400" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6 text-gold-400" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-gold-500/10 animate-fadeIn" id="mobile-menu-dropdown">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setCurrentPage(item.key);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  id={`mobile-nav-${item.key.toLowerCase()}`}
                  className={`w-full text-left px-4 py-3 rounded-md flex items-center gap-3 text-base font-medium transition-all duration-300
                    ${isActive 
                      ? 'bg-gold-500/10 text-gold-300 border-l-4 border-gold-500' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-gold-400' : 'text-gray-400'}`} />
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 pb-2 border-t border-white/5 px-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLoginModal();
                }}
                id="mobile-register"
                className="w-full text-center px-4 py-2.5 text-sm font-medium border border-white/20 text-white rounded-md hover:border-gold-300 active:scale-95 duration-200"
              >
                สมัครสมาชิก
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLoginModal();
                }}
                id="mobile-login"
                className="w-full text-center px-4 py-2.5 text-sm font-bold bg-gradient-to-r from-gold-500 to-gold-600 text-black rounded-md hover:brightness-110 active:scale-95 duration-200"
              >
                เข้าสู่ระบบ VIP
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
