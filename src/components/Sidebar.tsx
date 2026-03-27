import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'analytics', icon: 'analytics', label: 'Analytics' },
    { id: 'inbox', icon: 'inbox', label: 'Inbox' },
    { id: 'quotes', icon: 'description', label: 'Quotes' },
    { id: 'contacts', icon: 'group', label: 'Contacts' },
    { id: 'settings', icon: 'settings', label: 'Settings' },
  ];

  return (
    <aside className="w-[280px] h-full bg-surface-container-low border-r border-outline-variant flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
          <span className="material-symbols-outlined text-on-primary text-2xl">factory</span>
        </div>
        <div>
          <h1 className="font-headline font-bold text-on-background leading-tight">InboxFlow</h1>
          <p className="text-xs text-on-surface-variant font-medium">Enterprise Manufacturing</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id
                ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
            }`}
          >
            <span className={`material-symbols-outlined text-[22px] ${
              activeTab === item.id ? 'text-on-primary' : 'text-on-surface-variant group-hover:text-on-surface'
            }`}>
              {item.icon}
            </span>
            <span className="font-label font-semibold text-sm">{item.label}</span>
            {item.id === 'inbox' && (
              <span className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold ${
                activeTab === item.id ? 'bg-on-primary text-primary' : 'bg-primary-container text-on-primary-container'
              }`}>
                12
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/30 editorial-shadow">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary-container text-lg">bolt</span>
            </div>
            <p className="text-xs font-bold text-on-surface">AI Extraction</p>
          </div>
          <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[85%] rounded-full"></div>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-2 font-medium">85% Quota Used</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
