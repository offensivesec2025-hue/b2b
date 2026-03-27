import React from 'react';
import { Email, SyncError } from '../types';

interface InboxViewProps {
  emails: Email[];
  selectedEmail: Email | null;
  setSelectedEmail: (email: Email) => void;
  runAIExtraction: (email?: Email) => void;
  isExtracting: boolean;
  syncZohoEmails: () => void;
  isSyncing: boolean;
  syncError: SyncError;
}

const InboxView: React.FC<InboxViewProps> = ({
  emails,
  selectedEmail,
  setSelectedEmail,
  runAIExtraction,
  isExtracting,
  syncZohoEmails,
  isSyncing,
  syncError,
}) => {
  return (
    <div className="flex-1 flex overflow-hidden bg-background">
      {/* Email List */}
      <div className="w-[380px] h-full border-r border-outline-variant/30 flex flex-col bg-surface-container-lowest shrink-0">
        <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between shrink-0">
          <h3 className="font-headline font-extrabold text-xl text-on-background tracking-tight">Inquiries</h3>
          <button
            onClick={syncZohoEmails}
            disabled={isSyncing}
            className={`w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary-container hover:bg-primary transition-all ${isSyncing ? 'animate-spin' : ''}`}
          >
            <span className="material-symbols-outlined text-xl">sync</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {syncError.message && (
            <div className={`p-4 rounded-2xl border ${syncError.message === 'CORS_ANYWHERE_DEMO_REQUIRED' ? 'bg-secondary-container/20 border-secondary/30 text-secondary' : 'bg-error-container/20 border-error/30 text-error'} mb-4`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-lg">
                  {syncError.message === 'CORS_ANYWHERE_DEMO_REQUIRED' ? 'info' : 'error'}
                </span>
                <p className="text-xs font-bold uppercase tracking-widest">
                  {syncError.message === 'CORS_ANYWHERE_DEMO_REQUIRED' ? 'Proxy Required' : 'Sync Error'}
                </p>
              </div>
              <p className="text-xs font-medium leading-relaxed">
                {syncError.message === 'CORS_ANYWHERE_DEMO_REQUIRED' ? (
                  <>
                    Please unlock the CORS proxy: <br />
                    <a href="https://cors-anywhere.herokuapp.com/corsdemo" target="_blank" rel="noreferrer" className="underline font-bold">Click here to unlock</a>
                  </>
                ) : syncError.message}
              </p>
            </div>
          )}

          {emails.length === 0 && !isSyncing && (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-16 h-16 bg-surface-container-low rounded-3xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-3xl text-outline-variant">mail</span>
              </div>
              <p className="text-sm font-bold text-on-surface-variant">No inquiries found</p>
              <p className="text-xs text-on-surface-variant/60 mt-1">Sync your Zoho inbox to fetch customer emails</p>
            </div>
          )}

          {emails.map((email) => (
            <button
              key={email.id}
              onClick={() => setSelectedEmail(email)}
              className={`w-full text-left p-4 rounded-2xl transition-all duration-200 group border ${
                selectedEmail?.id === email.id
                  ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20'
                  : 'bg-surface-container-lowest border-outline-variant/30 hover:bg-surface-container-low hover:border-outline-variant'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <p className={`text-sm font-bold truncate pr-4 ${selectedEmail?.id === email.id ? 'text-on-primary' : 'text-on-background'}`}>
                  {email.sender}
                </p>
                <p className={`text-[10px] font-extrabold shrink-0 ${selectedEmail?.id === email.id ? 'text-on-primary/70' : 'text-on-surface-variant'}`}>
                  {email.date}
                </p>
              </div>
              <p className={`text-xs font-bold truncate mb-3 ${selectedEmail?.id === email.id ? 'text-on-primary/90' : 'text-on-surface'}`}>
                {email.subject}
              </p>
              <div className="flex gap-2">
                {email.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest border ${
                      selectedEmail?.id === email.id
                        ? 'bg-on-primary/20 border-on-primary/30 text-on-primary'
                        : 'bg-surface-container-low border-outline-variant/30 text-on-surface-variant'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Email Detail */}
      <div className="flex-1 h-full overflow-y-auto p-12 bg-surface-container-lowest">
        {selectedEmail ? (
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-secondary-container flex items-center justify-center border border-secondary/20">
                  <span className="material-symbols-outlined text-on-secondary-container text-2xl">person</span>
                </div>
                <div>
                  <h3 className="font-headline font-extrabold text-2xl text-on-background tracking-tight">{selectedEmail.sender}</h3>
                  <p className="text-sm font-bold text-on-surface-variant">{selectedEmail.email} • {selectedEmail.date}</p>
                </div>
              </div>
              <button
                onClick={() => runAIExtraction(selectedEmail)}
                disabled={isExtracting}
                className="flex items-center gap-3 px-6 py-4 bg-primary text-on-primary rounded-2xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
              >
                <span className={`material-symbols-outlined text-xl ${isExtracting ? 'animate-spin' : ''}`}>
                  {isExtracting ? 'sync' : 'bolt'}
                </span>
                {isExtracting ? 'Extracting...' : 'AI Extract Quote'}
              </button>
            </div>

            <div className="space-y-6">
              <h4 className="font-headline font-bold text-xl text-on-background border-b border-outline-variant/30 pb-4">
                {selectedEmail.subject}
              </h4>
              <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/30">
                <p className="text-on-surface font-medium leading-relaxed whitespace-pre-wrap text-sm">
                  {selectedEmail.body}
                </p>
              </div>
            </div>

            {selectedEmail.attachments.length > 0 && (
              <div className="space-y-4">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Attachments</p>
                <div className="grid grid-cols-2 gap-4">
                  {selectedEmail.attachments.map((file, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl hover:border-primary transition-all cursor-pointer group">
                      <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant group-hover:bg-primary-container group-hover:text-primary">
                        <span className="material-symbols-outlined text-xl">description</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-on-background truncate">{file.name}</p>
                        <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">{file.size}</p>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant text-xl">download</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-surface-container-low rounded-[40px] flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-5xl text-outline-variant">mail</span>
            </div>
            <h3 className="font-headline font-extrabold text-3xl text-on-background tracking-tight mb-4">Select an inquiry</h3>
            <p className="text-on-surface-variant font-medium leading-relaxed">
              Choose a customer email from the list to view details and use AI to automatically extract quote data.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InboxView;
