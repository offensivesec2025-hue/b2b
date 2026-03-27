import React, { useMemo } from 'react';
import { Quote } from '../types';

interface ContactsViewProps {
  quotesList: Quote[];
}

const ContactsView: React.FC<ContactsViewProps> = ({ quotesList }) => {
  const contacts = useMemo(() => {
    const companyMap: Record<string, {
      name: string;
      totalAmount: number;
      orderCount: number;
      products: Record<string, number>;
    }> = {};

    quotesList.forEach((quote: any) => {
      if (!companyMap[quote.company]) {
        companyMap[quote.company] = {
          name: quote.company,
          totalAmount: 0,
          orderCount: 0,
          products: {}
        };
      }

      const c = companyMap[quote.company];
      c.orderCount += 1;

      const num = parseFloat(quote.total.replace(/[^0-9.-]+/g, ""));
      if (!isNaN(num)) c.totalAmount += num;

      if (quote.lineItems && Array.isArray(quote.lineItems)) {
        quote.lineItems.forEach((item: any) => {
          if (!item.item) return;
          if (!c.products[item.item]) {
            c.products[item.item] = 0;
          }
          const qty = parseInt(String(item.qty).replace(/\D/g, ''), 10) || 1;
          c.products[item.item] += qty;
        });
      }
    });

    return Object.values(companyMap).map(c => {
      const sortedProducts = Object.entries(c.products).sort((a, b) => b[1] - a[1]);
      const topProducts = sortedProducts.slice(0, 2).map(p => p[0]).join(', ');

      return {
        ...c,
        formattedTotal: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(c.totalAmount),
        topProducts: topProducts || 'No items listed'
      };
    }).sort((a, b) => b.totalAmount - a.totalAmount);
  }, [quotesList]);

  return (
    <div className="flex-1 overflow-y-auto p-12 bg-background">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-on-primary-container text-xl">group</span>
            </div>
            <h3 className="font-headline font-extrabold text-2xl text-on-background tracking-tight">Customer Directory</h3>
          </div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
            Total Contacts: <span className="text-primary">{contacts.length}</span>
          </p>
        </div>

        {contacts.length === 0 ? (
          <div className="bg-surface-container-lowest p-20 rounded-[40px] border border-outline-variant/30 editorial-shadow flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 bg-surface-container-low rounded-[40px] flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-5xl text-outline-variant">group</span>
            </div>
            <h3 className="font-headline font-extrabold text-3xl text-on-background tracking-tight mb-4">No contacts found</h3>
            <p className="text-on-surface-variant font-medium leading-relaxed max-w-md">
              Your customer directory is automatically built from processed quotations. Start by syncing your inbox and extracting quotes.
            </p>
          </div>
        ) : (
          <div className="bg-surface-container-lowest rounded-[40px] border border-outline-variant/30 editorial-shadow overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-surface-container-high/50">
                <tr>
                  <th className="px-8 py-6 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Company Name</th>
                  <th className="px-8 py-6 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Total Orders</th>
                  <th className="px-8 py-6 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">Frequently Bought</th>
                  <th className="px-8 py-6 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest text-right">Lifetime Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {contacts.map((contact, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-high/30 transition-all">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                          <span className="material-symbols-outlined text-xl">business</span>
                        </div>
                        <span className="font-bold text-on-background">{contact.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/30 text-xs font-bold text-on-surface-variant">
                        {contact.orderCount} Quote{contact.orderCount !== 1 ? 's' : ''}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-bold text-on-surface-variant bg-surface-container-low px-4 py-2 rounded-xl inline-block max-w-xs truncate">
                        {contact.topProducts}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <span className="text-lg font-headline font-extrabold text-primary tracking-tight">
                        {contact.formattedTotal}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactsView;
