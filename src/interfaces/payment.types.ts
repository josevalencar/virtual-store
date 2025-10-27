/**
 * Tipos e interfaces para métodos de pagamento
 */

export enum PaymentMethodType {
  CREDIT_CARD = 'credit_card',
  PIX = 'pix',
  BOLETO = 'boleto'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled'
}

export interface PaymentData {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface PaymentResult {
  transactionId: string;
  status: PaymentStatus;
  message: string;
  processedAt: Date;
  metadata?: Record<string, any>;
}

export interface PaymentMethodConfig {
  type: PaymentMethodType;
  enabled: boolean;
  config: Record<string, any>;
}
