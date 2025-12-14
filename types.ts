
export enum LeadStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  PROPOSAL = 'PROPOSAL',
  BOOKED = 'BOOKED',
  COMPLETED = 'COMPLETED'
}

export interface Lead {
  id: string;
  name: string;
  projectType: string;
  value: number;
  status: LeadStatus;
  lastActivity: string;
  tags: string[];
}

export interface QuoteItem {
  category: 'Pré-Produção' | 'Produção' | 'Pós-Produção' | 'Licenciamento' | 'Despesas';
  description: string;
  quantity: number;
  rate: number;
  total: number;
}

export interface QuoteSettings {
  taxRate: number;
  discount: number;
  currency: string;
  notes: string;
  validDays: number;
}

export interface Quote {
  id: string;
  clientName: string;
  clientCompany?: string;
  clientEmail?: string;
  items: QuoteItem[];
  settings: QuoteSettings;
  subtotal: number;
  taxAmount: number;
  total: number;
  status: 'Rascunho' | 'Enviado' | 'Aprovado';
  createdAt: string;
}

export interface PhotoAsset {
  id: string;
  url: string;
  filename: string;
  isSelected: boolean;
  rating: number; // 0-5
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  status: 'paid' | 'pending';
  paymentMethod?: string;
  projectId?: string;   // Novo: ID do projeto vinculado
  projectName?: string; // Novo: Nome do projeto para exibição
}

export enum NavView {
  DASHBOARD = 'DASHBOARD',
  CRM = 'CRM',
  SMART_QUOTE = 'SMART_QUOTE',
  GALLERY = 'GALLERY',
  FINANCE = 'FINANCE',
  SETTINGS = 'SETTINGS'
}
