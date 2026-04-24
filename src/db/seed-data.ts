import type { Customer, Quotation, Invoice, CompanySettings } from '../types'

export const defaultSettings: CompanySettings = {
  companyName: 'My Company Ltd.',
  address: '456 Commerce Street\nLondon, UK EC2A 1NT',
  phone: '+44 20 1234 5678',
  email: 'billing@mycompany.com',
  website: 'https://mycompany.com',
  taxId: 'GB-123456789',
  logoUrl: '',
  defaultTaxRate: 0.07,
  quotationPrefix: 'QUO',
  invoicePrefix: 'INV',
  nextQuotationNumber: 4,
  nextInvoiceNumber: 2,
  currency: 'THB',
  currencySymbol: '฿',
  paymentTerms: 'Payment is due within 30 days of invoice date.',
}

export const seedCustomers: Customer[] = [
  {
    id: 'cust_001', name: 'Acme Corporation', email: 'billing@acme.com',
    phone: '+1 555-0100', address: '123 Business Ave, Suite 100\nNew York, NY 10001',
    taxId: 'US-123456789', createdAt: '2026-01-15T10:00:00Z', updatedAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 'cust_002', name: 'TechStart Labs', email: 'finance@techstart.io',
    phone: '+1 555-0200', address: '456 Innovation Blvd\nSan Francisco, CA 94105',
    taxId: 'US-987654321', createdAt: '2026-02-01T10:00:00Z', updatedAt: '2026-02-01T10:00:00Z',
  },
  {
    id: 'cust_003', name: 'Global Traders Co.', email: 'accounts@globaltraders.com',
    phone: '+44 20 7946 0958', address: '789 Trade Lane\nLondon, UK EC1A 1BB',
    taxId: 'GB-555123456', createdAt: '2026-03-10T10:00:00Z', updatedAt: '2026-03-10T10:00:00Z',
  },
]

export const seedQuotations: Quotation[] = [
  {
    id: 'quo_001', number: 'QUO-2026-0001', date: '2026-04-01', validUntil: '2026-05-01',
    customerId: 'cust_001', customerName: 'Acme Corporation',
    items: [
      { id: 'item_001', description: 'Website Redesign', quantity: 1, unitPrice: 150000, amount: 150000 },
      { id: 'item_002', description: 'SEO Optimization', quantity: 1, unitPrice: 35000, amount: 35000 },
    ],
    subtotal: 185000, taxRate: 0.07, taxAmount: 12950, discountRate: 0, discountAmount: 0, total: 197950,
    status: 'approved', notes: 'Includes 3 revision rounds.', createdAt: '2026-04-01T10:00:00Z', updatedAt: '2026-04-05T14:00:00Z',
  },
  {
    id: 'quo_002', number: 'QUO-2026-0002', date: '2026-04-10', validUntil: '2026-05-10',
    customerId: 'cust_002', customerName: 'TechStart Labs',
    items: [
      { id: 'item_003', description: 'Mobile App Development', quantity: 1, unitPrice: 250000, amount: 250000 },
      { id: 'item_004', description: 'UI/UX Design', quantity: 80, unitPrice: 1500, amount: 120000 },
    ],
    subtotal: 370000, taxRate: 0.07, taxAmount: 25900, discountRate: 0.05, discountAmount: 18500, total: 377400,
    status: 'sent', notes: 'Platform: iOS + Android. Tech stack: React Native.', createdAt: '2026-04-10T10:00:00Z', updatedAt: '2026-04-10T10:00:00Z',
  },
  {
    id: 'quo_003', number: 'QUO-2026-0003', date: '2026-04-20', validUntil: '2026-05-20',
    customerId: 'cust_003', customerName: 'Global Traders Co.',
    items: [
      { id: 'item_005', description: 'ERP System Integration', quantity: 1, unitPrice: 500000, amount: 500000 },
    ],
    subtotal: 500000, taxRate: 0.07, taxAmount: 35000, discountRate: 0, discountAmount: 0, total: 535000,
    status: 'draft', notes: '', createdAt: '2026-04-20T10:00:00Z', updatedAt: '2026-04-20T10:00:00Z',
  },
]

export const seedInvoices: Invoice[] = [
  {
    id: 'inv_001', number: 'INV-2026-0001', quotationId: 'quo_001', quotationNumber: 'QUO-2026-0001',
    customerId: 'cust_001', customerName: 'Acme Corporation',
    date: '2026-04-06', dueDate: '2026-05-06',
    items: [
      { id: 'item_001', description: 'Website Redesign', quantity: 1, unitPrice: 150000, amount: 150000 },
      { id: 'item_002', description: 'SEO Optimization', quantity: 1, unitPrice: 35000, amount: 35000 },
    ],
    subtotal: 185000, taxRate: 0.07, taxAmount: 12950, discountRate: 0, discountAmount: 0, total: 197950,
    paymentStatus: 'paid', paidDate: '2026-04-15', notes: '',
    createdAt: '2026-04-06T10:00:00Z', updatedAt: '2026-04-15T09:00:00Z',
  },
]
