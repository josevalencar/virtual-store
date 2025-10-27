/**
 * Interface Strategy para métodos de pagamento
 */
import { PaymentData, PaymentResult } from './payment.types';

export interface PaymentStrategy {
  /**
   * Processa o pagamento
   */
  processPayment(data: PaymentData): Promise<PaymentResult>;
  
  /**
   * Valida os dados de pagamento
   */
  validatePaymentData(data: PaymentData): boolean;
  
  /**
   * Retorna o tipo do método de pagamento
   */
  getPaymentMethodType(): string;
  
  /**
   * Retorna informações sobre o método de pagamento
   */
  getPaymentMethodInfo(): {
    name: string;
    description: string;
    supportedCurrencies: string[];
    processingTime: string;
  };
}
