/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Product, Email, Quote, SyncError } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import InboxView from './components/InboxView';
import QuotesView from './components/QuotesView';
import SettingsView from './components/SettingsView';
import ContactsView from './components/ContactsView';

const INITIAL_PRODUCTS: Product[] = [
  { sku: 'AL-HSG-7075', name: 'CNC Aluminum Housing', material: '6061-T6 Aluminum', unitPrice: 3200 },
  { sku: 'SS-BRKT-45C', name: 'Steel Shaft 545C', material: 'Stainless Steel', unitPrice: 1700 },
  { sku: 'CU-BSB-100', name: 'Copper Busbar Standard', material: 'Copper', unitPrice: 850 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [emails, setEmails] = useState<Email[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isExtracting, setIsExtracting] = useState(false);
  const [quotesList, setQuotesList] = useState<Quote[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  const [nangoSecretKey, setNangoSecretKey] = useState('');
  const [connectionId, setConnectionId] = useState('fd7706d1-adad-4842-9d63-077a08604a4f');
  const [zohoDomain, setZohoDomain] = useState('mail.zoho.in');
  const [proxyType, setProxyType] = useState('cors-anywhere');
  const [customProxyUrl, setCustomProxyUrl] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isNangoConnected, setIsNangoConnected] = useState(false);
  const [syncError, setSyncError] = useState<SyncError>({ message: '', isCors: false });

  const fetchWithProxy = async (url: string, options: RequestInit = {}) => {
    const headers = new Headers(options.headers || {});
    headers.set('Accept', 'application/json');
    const fetchOptions: RequestInit = { ...options, headers };

    if (proxyType === 'none') return fetch(url, fetchOptions);
    if (proxyType === 'cors-anywhere') return fetch(`https://cors-anywhere.herokuapp.com/${url}`, fetchOptions);
    if (proxyType === 'custom' && customProxyUrl) {
      const cleanCustomUrl = customProxyUrl.replace(/\/$/, '');
      headers.set('ngrok-skip-browser-warning', '69420');
      return fetch(`${cleanCustomUrl}/${url}`, { ...fetchOptions, mode: 'cors', credentials: 'omit' });
    }
    return fetch(url, fetchOptions);
  };

  const runAIExtraction = async (targetEmail: Email | null = selectedEmail, isAutoSync = false, isFirstAuto = false) => {
    const emailToProcess = targetEmail || selectedEmail;
    if (!emailToProcess) return;
    if (isAutoSync && quotesList.some(q => q.emailId === emailToProcess.id)) return;

    setIsExtracting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Extract quote details from: ${emailToProcess.body}. Catalog: ${JSON.stringify(products)}`;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              company: { type: Type.STRING },
              deliveryDate: { type: Type.STRING },
              paymentTerms: { type: Type.STRING },
              total: { type: Type.STRING },
              confidence: { type: Type.INTEGER },
              lineItems: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    item: { type: Type.STRING },
                    qty: { type: Type.INTEGER },
                    unit: { type: Type.STRING },
                    total: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });

      if (!response.text) throw new Error(`API returned no text`);
      const parsedQuote = JSON.parse(response.text);
      const newQuote: Quote = {
        ...parsedQuote,
        id: 'Q-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 10000).toString().padStart(4, '0'),
        dateSaved: new Date().toLocaleDateString(),
        emailId: emailToProcess.id
      };
      
      setQuotesList(prev => prev.some(q => q.emailId === emailToProcess.id) ? prev : [newQuote, ...prev]);
      if (!isAutoSync || isFirstAuto) {
        setSelectedQuote(newQuote);
        setActiveTab('quotes');
      }
    } catch (error) {
      console.warn("Extraction failed", error);
    } finally {
      setIsExtracting(false);
    }
  };

  const syncZohoEmails = async () => {
    setIsSyncing(true);
    setSyncError({ message: '', isCors: false });
    if (!nangoSecretKey) {
      setSyncError({ message: "Missing Nango Secret Key", isCors: false });
      setIsSyncing(false);
      setActiveTab('settings');
      return;
    }

    try {
      const nangoRes = await fetch(`https://api.nango.dev/connections/${connectionId}?provider_config_key=zoho-mail`, {
        headers: { 'Authorization': `Bearer ${nangoSecretKey.trim()}` }
      });
      if (!nangoRes.ok) throw new Error("Nango connection failed");
      const nangoData = await nangoRes.json();
      const zohoToken = nangoData.credentials.access_token;
      setIsNangoConnected(true);

      const accountRes = await fetchWithProxy(`https://${zohoDomain}/api/accounts`, {
        headers: { 'Authorization': `Zoho-oauthtoken ${zohoToken}` }
      });
      if (!accountRes.ok) throw new Error("Zoho account fetch failed");
      const accountData = await accountRes.json();
      const accountId = accountData.data[0].accountId;

      const msgRes = await fetchWithProxy(`https://${zohoDomain}/api/accounts/${accountId}/messages/view?limit=10`, {
        headers: { 'Authorization': `Zoho-oauthtoken ${zohoToken}` }
      });
      const msgData = await msgRes.json();

      if (msgData.data) {
        const fetchedEmails: Email[] = await Promise.all(msgData.data.map(async (m: any) => {
          let fullBody = m.summary || "No content";
          try {
            const contentRes = await fetchWithProxy(`https://${zohoDomain}/api/accounts/${accountId}/folders/${m.folderId}/messages/${m.messageId}/content`, {
               headers: { 'Authorization': `Zoho-oauthtoken ${zohoToken}` }
            });
            const contentData = await contentRes.json();
            if (contentData.data?.content) {
              fullBody = contentData.data.content.replace(/<[^>]+>/g, '').trim();
            }
          } catch (e) {}
          return {
            id: m.messageId,
            sender: m.sender.split('@')[0],
            email: m.sender,
            date: new Date(parseInt(m.receivedTime)).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
            subject: m.subject,
            body: fullBody,
            tags: ['Synced via Zoho'],
            attachments: [],
            status: 'unread'
          };
        }));
        
        const newArrivals = fetchedEmails.filter(f => !emails.some(e => e.id === f.id));
        setEmails(prev => [...fetchedEmails, ...prev].filter((v, i, a) => a.findIndex(t => t.id === v.id) === i));
        if (newArrivals.length > 0) {
          for (let i = 0; i < Math.min(newArrivals.length, 3); i++) {
            await runAIExtraction(newArrivals[i], true, i === 0);
          }
        }
      }
    } catch (error: any) {
      setSyncError({ message: error.message, isCors: false });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter(l => l.trim() !== '');
      if (lines.length > 1) {
        const newProducts = lines.slice(1).map(line => {
          const parts = line.split(',');
          return { sku: parts[0]?.trim(), name: parts[1]?.trim(), material: parts[2]?.trim(), unitPrice: parseFloat(parts[3]) || 0 };
        });
        setProducts(prev => [...prev, ...newProducts]);
      }
    };
    reader.readAsText(file);
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'analytics': return 'Analytics Terminal';
      case 'inbox': return 'Inquiry Management';
      case 'quotes': return 'Quotation Pipeline';
      case 'contacts': return 'Customer Directory';
      case 'settings': return 'System Settings';
      default: return 'InboxFlow';
    }
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title={getHeaderTitle()} 
          isSyncing={isSyncing} 
          isNangoConnected={isNangoConnected} 
          nangoSecretKey={!!nangoSecretKey} 
        />
        <main className="flex-1 overflow-hidden flex">
          {activeTab === 'dashboard' && <DashboardView quotesList={quotesList} />}
          {activeTab === 'analytics' && <DashboardView quotesList={quotesList} />}
          {activeTab === 'inbox' && (
            <InboxView 
              emails={emails} 
              selectedEmail={selectedEmail} 
              setSelectedEmail={setSelectedEmail}
              runAIExtraction={runAIExtraction}
              isExtracting={isExtracting}
              syncZohoEmails={syncZohoEmails}
              isSyncing={isSyncing}
              syncError={syncError}
            />
          )}
          {activeTab === 'quotes' && (
            <QuotesView 
              quotesList={quotesList} 
              selectedQuote={selectedQuote} 
              setSelectedQuote={setSelectedQuote} 
            />
          )}
          {activeTab === 'contacts' && <ContactsView quotesList={quotesList} />}
          {activeTab === 'settings' && (
            <SettingsView 
              products={products} 
              handleFileUpload={handleFileUpload}
              zohoDomain={zohoDomain} setZohoDomain={setZohoDomain}
              nangoSecretKey={nangoSecretKey} setNangoSecretKey={setNangoSecretKey}
              connectionId={connectionId} setConnectionId={setConnectionId}
              proxyType={proxyType} setProxyType={setProxyType}
              customProxyUrl={customProxyUrl} setCustomProxyUrl={setCustomProxyUrl}
              syncError={syncError}
            />
          )}
        </main>
      </div>
    </div>
  );
}

