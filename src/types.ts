export interface Product {
  sku: string;
  name: string;
  material: string;
  unitPrice: number;
}

export interface Email {
  id: string;
  sender: string;
  email: string;
  date: string;
  subject: string;
  body: string;
  tags: string[];
  attachments: any[];
  status: 'unread' | 'read';
}

export interface LineItem {
  item: string;
  qty: number;
  unit: string;
  total: string;
}

export interface Quote {
  id: string;
  company: string;
  deliveryDate: string;
  paymentTerms: string;
  total: string;
  confidence: number;
  lineItems: LineItem[];
  dateSaved: string;
  emailId: string;
}

export interface SyncError {
  message: string;
  isCors: boolean;
}
