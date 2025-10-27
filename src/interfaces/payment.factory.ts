/**
 * Interface Factory Method para criação de métodos de pagamento
 */
import { PaymentStrategy } from './payment.strategy';
import { PaymentMethodType } from './payment.types';

export interface PaymentMethodFactory {
  /**
   * Cria uma instância do método de pagamento
   */
  createPaymentMethod(type: PaymentMethodType): PaymentStrategy;
  
  /**
   * Retorna os tipos de pagamento suportados
   */
  getSupportedPaymentTypes(): PaymentMethodType[];
  
  /**
   * Verifica se um tipo de pagamento é suportado
   */
  isPaymentTypeSupported(type: PaymentMethodType): boolean;
}
