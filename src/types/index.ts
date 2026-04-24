// ── Status Types ──────────────────────────────────────

export type QuotationStatus = 'draft' | 'sent' | 'approved' | 'rejected' | 'cancelled'
export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'overdue'

// ── Customer ─────────────────────────────────────────

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  taxId: string
  createdAt: string
  updatedAt: string
}

// ── Quotation ────────────────────────────────────────

export interface QuotationItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  amount: number
}

export interface Quotation {
  id: string
  number: string
  date: string
  validUntil: string
  customerId: string
  customerName: string
  items: QuotationItem[]
  subtotal: number
  taxRate: number
  taxAmount: number
  discountRate: number
  discountAmount: number
  total: number
  status: QuotationStatus
  notes: string
  createdAt: string
  updatedAt: string
}

// ── Invoice ──────────────────────────────────────────

export interface Invoice {
  id: string
  number: string
  quotationId: string
  quotationNumber: string
  customerId: string
  customerName: string
  date: string
  dueDate: string
  items: QuotationItem[]
  subtotal: number
  taxRate: number
  taxAmount: number
  discountRate: number
  discountAmount: number
  total: number
  paymentStatus: PaymentStatus
  paidDate: string | null
  notes: string
  createdAt: string
  updatedAt: string
}

// ── Settings ─────────────────────────────────────────

export interface CompanySettings {
  companyName: string
  address: string
  phone: string
  email: string
  website: string
  taxId: string
  logoUrl: string
  defaultTaxRate: number
  quotationPrefix: string
  invoicePrefix: string
  nextQuotationNumber: number
  nextInvoiceNumber: number
  currency: string
  currencySymbol: string
  paymentTerms: string
}

// ── App State ────────────────────────────────────────

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

export interface DashboardStats {
  totalQuotations: number
  totalRevenue: number
  pendingCount: number
  approvedCount: number
  draftCount: number
  totalInvoices: number
  unpaidTotal: number
  paidTotal: number
}

export type SortDirection = 'asc' | 'desc'

export interface SortConfig {
  key: string
  direction: SortDirection
}
