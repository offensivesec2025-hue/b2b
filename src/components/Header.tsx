import React from 'react';

interface HeaderProps {
  title: string;
  isSyncing: boolean;
  isNangoConnected: boolean;
  nangoSecretKey: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, isSyncing, isNangoConnected, nangoSecretKey }) => {
  return (
    <header className="h-20 border-b border-outline-variant/30 flex items-center justify-between px-8 bg-surface-container-lowest shrink-0">
      <div className="flex items-center gap-6">
        <h2 className="font-headline font-extrabold text-2xl text-on-background tracking-tight">{title}</h2>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-xl border border-outline-variant/30">
          <span className="material-symbols-outlined text-on-surface-variant text-lg">search</span>
          <input
            type="text"
            placeholder="Search quotes, items, or customers..."
            className="bg-transparent border-none focus:outline-none text-sm font-medium text-on-surface placeholder:text-on-surface-variant/50 w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isNangoConnected ? 'bg-primary animate-pulse' : (nangoSecretKey ? 'bg-secondary' : 'bg-outline')}`}></div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
            {isNangoConnected ? 'Nango Connected' : (nangoSecretKey ? 'Ready to Sync' : 'Missing Nango Key')}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all">
            <span className="material-symbols-outlined text-xl">notifications</span>
          </button>
          <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center border border-primary/20">
            <span className="material-symbols-outlined text-on-primary-container text-xl">person</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
