import React, { useMemo } from 'react';
import { Quote } from '../types';

interface DashboardViewProps {
  quotesList: Quote[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ quotesList }) => {
  const totalPipeline = useMemo(() => {
    const sum = quotesList.reduce((acc, quote) => {
      const num = parseFloat(quote.total.replace(/[^0-9.-]+/g, ""));
      return acc + (isNaN(num) ? 0 : num);
    }, 0);
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(sum);
  }, [quotesList]);

  const COMMODITIES = [
    { name: 'Silver', price: '22,956.75', change: '-1.50%', up: false },
    { name: 'Iron Ore', price: '94.93', change: '+0.67%', up: true },
    { name: 'Aluminum', price: '14,680.57', change: '+0.96%', up: true },
    { name: 'Nickel', price: '23,543.20', change: '-1.56%', up: false },
    { name: 'Zinc', price: '54,320.05', change: '-1.83%', up: false },
    { name: 'Palladium', price: '15,609.85', change: '-1.80%', up: false },
    { name: 'Steel', price: '52,550.35', change: '-2.16%', up: false },
    { name: 'Gold', price: '29,722.70', change: '+0.17%', up: true },
    { name: 'Copper', price: '22,699.65', change: '+0.09%', up: true },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/30 editorial-shadow flex flex-col justify-between h-48">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-container text-xl">payments</span>
            </div>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Total Pipeline</p>
          </div>
          <div>
            <h3 className="text-3xl font-headline font-extrabold text-on-background tracking-tight">{totalPipeline}</h3>
            <p className="text-xs font-bold text-primary mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              +12.4% from last month
            </p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/30 editorial-shadow flex flex-col justify-between h-48">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary-container rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary-container text-xl">description</span>
            </div>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Active Quotes</p>
          </div>
          <div>
            <h3 className="text-3xl font-headline font-extrabold text-on-background tracking-tight">{quotesList.length}</h3>
            <p className="text-xs font-bold text-secondary mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">schedule</span>
              4 pending review
            </p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/30 editorial-shadow flex flex-col justify-between h-48">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-tertiary-container rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-on-tertiary-container text-xl">mail</span>
            </div>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">New Inquiries</p>
          </div>
          <div>
            <h3 className="text-3xl font-headline font-extrabold text-on-background tracking-tight">12</h3>
            <p className="text-xs font-bold text-tertiary mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">bolt</span>
              AI processing active
            </p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/30 editorial-shadow flex flex-col justify-between h-48">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-error-container rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-on-error-container text-xl">warning</span>
            </div>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Expiring Soon</p>
          </div>
          <div>
            <h3 className="text-3xl font-headline font-extrabold text-on-background tracking-tight">3</h3>
            <p className="text-xs font-bold text-error mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">priority_high</span>
              Requires attention
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 editorial-shadow">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-headline font-bold text-xl text-on-background">Commodity Price Index</h4>
            <button className="text-sm font-bold text-primary hover:underline">View Market Terminal</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {COMMODITIES.map((c, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-outline-variant/20 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${c.up ? 'bg-primary-container/30 text-primary' : 'bg-error-container/30 text-error'}`}>
                    <span className="material-symbols-outlined text-lg">{c.up ? 'trending_up' : 'trending_down'}</span>
                  </div>
                  <span className="font-semibold text-on-surface">{c.name}</span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-on-background">{c.price}</p>
                  <p className={`text-[10px] font-extrabold ${c.up ? 'text-primary' : 'text-error'}`}>{c.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 editorial-shadow flex flex-col">
          <h4 className="font-headline font-bold text-xl text-on-background mb-6">Recent Activity</h4>
          <div className="space-y-6 flex-1">
            {quotesList.slice(0, 5).map((quote, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-surface-variant text-xl">description</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-background">Quote Generated: {quote.company}</p>
                  <p className="text-xs text-on-surface-variant font-medium">{quote.dateSaved} • {quote.total}</p>
                </div>
              </div>
            ))}
            {quotesList.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <span className="material-symbols-outlined text-4xl text-outline-variant mb-4">history</span>
                <p className="text-sm font-bold text-on-surface-variant">No recent activity</p>
                <p className="text-xs text-on-surface-variant/60 mt-1">Generate quotes to see them here</p>
              </div>
            )}
          </div>
          <button className="w-full py-4 bg-surface-container-low rounded-2xl text-sm font-bold text-on-surface hover:bg-surface-container-high transition-all mt-8">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
