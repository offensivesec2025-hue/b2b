import React from 'react';
import { Product, SyncError } from '../types';

interface SettingsViewProps {
  products: Product[];
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  zohoDomain: string;
  setZohoDomain: (domain: string) => void;
  nangoSecretKey: string;
  setNangoSecretKey: (key: string) => void;
  connectionId: string;
  setConnectionId: (id: string) => void;
  proxyType: string;
  setProxyType: (type: string) => void;
  customProxyUrl: string;
  setCustomProxyUrl: (url: string) => void;
  syncError: SyncError;
}

const SettingsView: React.FC<SettingsViewProps> = ({
  products,
  handleFileUpload,
  zohoDomain,
  setZohoDomain,
  nangoSecretKey,
  setNangoSecretKey,
  connectionId,
  setConnectionId,
  proxyType,
  setProxyType,
  customProxyUrl,
  setCustomProxyUrl,
  syncError,
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-12 bg-background space-y-12">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Zoho & Nango Config */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center border border-primary/20">
                <span className="material-symbols-outlined text-on-primary-container text-xl">settings</span>
              </div>
              <h3 className="font-headline font-extrabold text-2xl text-on-background tracking-tight">System Configuration</h3>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/30 editorial-shadow space-y-6">
              <div className="space-y-2">
                <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Nango Secret Key</p>
                <input
                  type="password"
                  value={nangoSecretKey}
                  onChange={(e) => setNangoSecretKey(e.target.value)}
                  placeholder="Paste your Nango Secret Key here..."
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/30 rounded-xl text-sm font-medium text-on-surface focus:outline-none focus:border-primary transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Zoho Domain</p>
                  <input
                    type="text"
                    value={zohoDomain}
                    onChange={(e) => setZohoDomain(e.target.value)}
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/30 rounded-xl text-sm font-medium text-on-surface focus:outline-none focus:border-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Connection ID</p>
                  <input
                    type="text"
                    value={connectionId}
                    onChange={(e) => setConnectionId(e.target.value)}
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/30 rounded-xl text-sm font-medium text-on-surface focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Proxy Configuration</p>
                <div className="grid grid-cols-3 gap-2">
                  {['none', 'cors-anywhere', 'custom'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setProxyType(type)}
                      className={`px-3 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-widest border transition-all ${
                        proxyType === type
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-high'
                      }`}
                    >
                      {type.replace('-', ' ')}
                    </button>
                  ))}
                </div>
                {proxyType === 'custom' && (
                  <input
                    type="text"
                    value={customProxyUrl}
                    onChange={(e) => setCustomProxyUrl(e.target.value)}
                    placeholder="https://your-proxy.com"
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/30 rounded-xl text-sm font-medium text-on-surface mt-2 focus:outline-none focus:border-primary transition-all"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Product Catalog */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center border border-secondary/20">
                  <span className="material-symbols-outlined text-on-secondary-container text-xl">inventory_2</span>
                </div>
                <h3 className="font-headline font-extrabold text-2xl text-on-background tracking-tight">Product Catalog</h3>
              </div>
              <label className="flex items-center gap-3 px-6 py-3 bg-secondary text-on-secondary rounded-2xl font-bold text-sm shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer">
                <span className="material-symbols-outlined text-xl">upload</span>
                Import CSV
                <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/30 editorial-shadow overflow-hidden">
              <div className="max-h-[400px] overflow-y-auto">
                <table className="w-full text-left">
                  <thead className="bg-surface-container-high/50 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">SKU / Name</th>
                      <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Material</th>
                      <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest text-right">Unit Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20">
                    {products.map((p, idx) => (
                      <tr key={idx} className="hover:bg-surface-container-high/30 transition-all">
                        <td className="px-6 py-4">
                          <p className="text-xs font-extrabold text-primary uppercase tracking-widest mb-0.5">{p.sku}</p>
                          <p className="text-sm font-bold text-on-background">{p.name}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-on-surface">{p.material}</p>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <p className="text-sm font-extrabold text-on-background">
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p.unitPrice)}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
