import React from 'react';
import { Quote } from '../types';

interface QuotesViewProps {
  quotesList: Quote[];
  selectedQuote: Quote | null;
  setSelectedQuote: (quote: Quote) => void;
}

const QuotesView: React.FC<QuotesViewProps> = ({
  quotesList,
  selectedQuote,
  setSelectedQuote,
}) => {
  return (
    <div className="flex-1 flex overflow-hidden bg-background">
      {/* Quote List */}
      <div className="w-[380px] h-full border-r border-outline-variant/30 flex flex-col bg-surface-container-lowest shrink-0">
        <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between shrink-0">
          <h3 className="font-headline font-extrabold text-xl text-on-background tracking-tight">Quotations</h3>
          <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant">
            <span className="material-symbols-outlined text-xl">filter_list</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {quotesList.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-16 h-16 bg-surface-container-low rounded-3xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-3xl text-outline-variant">description</span>
              </div>
              <p className="text-sm font-bold text-on-surface-variant">No quotes generated</p>
              <p className="text-xs text-on-surface-variant/60 mt-1">AI-extracted quotes will appear here</p>
            </div>
          )}

          {quotesList.map((quote) => (
            <button
              key={quote.id}
              onClick={() => setSelectedQuote(quote)}
              className={`w-full text-left p-4 rounded-2xl transition-all duration-200 group border ${
                selectedQuote?.id === quote.id
                  ? 'bg-secondary text-on-secondary border-secondary shadow-lg shadow-secondary/20'
                  : 'bg-surface-container-lowest border-outline-variant/30 hover:bg-surface-container-low hover:border-outline-variant'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <p className={`text-sm font-bold truncate pr-4 ${selectedQuote?.id === quote.id ? 'text-on-secondary' : 'text-on-background'}`}>
                  {quote.company}
                </p>
                <p className={`text-[10px] font-extrabold shrink-0 ${selectedQuote?.id === quote.id ? 'text-on-secondary/70' : 'text-on-surface-variant'}`}>
                  {quote.dateSaved}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <p className={`text-xs font-bold ${selectedQuote?.id === quote.id ? 'text-on-secondary/90' : 'text-on-surface'}`}>
                  {quote.id}
                </p>
                <p className={`text-sm font-extrabold ${selectedQuote?.id === quote.id ? 'text-on-secondary' : 'text-primary'}`}>
                  {quote.total}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quote Detail */}
      <div className="flex-1 h-full overflow-y-auto p-12 bg-surface-container-lowest">
        {selectedQuote ? (
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center border border-primary/20">
                  <span className="material-symbols-outlined text-on-primary-container text-2xl">description</span>
                </div>
                <div>
                  <h3 className="font-headline font-extrabold text-2xl text-on-background tracking-tight">{selectedQuote.company}</h3>
                  <p className="text-sm font-bold text-on-surface-variant">Quote ID: {selectedQuote.id} • Saved on {selectedQuote.dateSaved}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-3 px-6 py-4 bg-surface-container-low text-on-surface rounded-2xl font-bold text-sm hover:bg-surface-container-high transition-all">
                  <span className="material-symbols-outlined text-xl">edit</span>
                  Edit Quote
                </button>
                <button className="flex items-center gap-3 px-6 py-4 bg-secondary text-on-secondary rounded-2xl font-bold text-sm shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  <span className="material-symbols-outlined text-xl">send</span>
                  Send to Customer
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/30">
                <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest mb-2">Delivery Date</p>
                <p className="text-lg font-bold text-on-background">{selectedQuote.deliveryDate}</p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/30">
                <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest mb-2">Payment Terms</p>
                <p className="text-lg font-bold text-on-background">{selectedQuote.paymentTerms}</p>
              </div>
              <div className="bg-secondary-container/20 p-6 rounded-3xl border border-secondary/30">
                <p className="text-[10px] font-extrabold text-secondary uppercase tracking-widest mb-2">AI Confidence</p>
                <div className="flex items-center gap-3">
                  <p className="text-lg font-bold text-secondary">{selectedQuote.confidence}%</p>
                  <div className="flex-1 h-1.5 bg-secondary/20 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full rounded-full" style={{ width: `${selectedQuote.confidence}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-headline font-bold text-xl text-on-background border-b border-outline-variant/30 pb-4">
                Line Items
              </h4>
              <div className="bg-surface-container-low rounded-3xl border border-outline-variant/30 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-surface-container-high/50">
                    <tr>
                      <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Item Description</th>
                      <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Quantity</th>
                      <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Unit Price</th>
                      <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20">
                    {selectedQuote.lineItems.map((item, idx) => (
                      <tr key={idx} className="hover:bg-surface-container-high/30 transition-all">
                        <td className="px-6 py-5">
                          <p className="text-sm font-bold text-on-background">{item.item}</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm font-bold text-on-surface">{item.qty} {item.unit}</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm font-bold text-on-surface">
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(parseFloat(item.total.replace(/[^0-9.-]+/g, "")) / item.qty)}
                          </p>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <p className="text-sm font-extrabold text-on-background">{item.total}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-surface-container-high/50">
                    <tr>
                      <td colSpan={3} className="px-6 py-6 text-right font-bold text-on-surface-variant uppercase tracking-widest text-xs">
                        Estimated Grand Total
                      </td>
                      <td className="px-6 py-6 text-right">
                        <p className="text-2xl font-headline font-extrabold text-primary tracking-tight">{selectedQuote.total}</p>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-surface-container-low rounded-[40px] flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-5xl text-outline-variant">description</span>
            </div>
            <h3 className="font-headline font-extrabold text-3xl text-on-background tracking-tight mb-4">Select a quotation</h3>
            <p className="text-on-surface-variant font-medium leading-relaxed">
              Choose a generated quote from the list to view full details, edit line items, or send the final proposal to the customer.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuotesView;
