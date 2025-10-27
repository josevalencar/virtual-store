/**
 * Implementação Strategy para pagamento com cartão de crédito
 */
import { PaymentStrategy } from '../interfaces/payment.strategy';
import { PaymentData, PaymentResult, PaymentStatus, PaymentMethodType } from '../interfaces/payment.types';

export class CreditCardPaymentStrategy implements PaymentStrategy {
  private readonly apiKey: string;
  private readonly merchantId: string;

  constructor(apiKey: string, merchantId: string) {
    this.apiKey = apiKey;
    this.merchantId = merchantId;
  }

  async processPayment(data: PaymentData): Promise<PaymentResult> {
    // Simula processamento de cartão de crédito
    console.log(`Processando pagamento com cartão de crédito: R$ ${data.amount}`);
    
    // Simula delay de processamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simula validação (90% de sucesso)
    const isApproved = Math.random() > 0.1;
    
    const transactionId = `CC_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      transactionId,
      status: isApproved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED,
      message: isApproved 
        ? 'Pagamento com cartão de crédito aprovado' 
        : 'Pagamento com cartão de crédito rejeitado',
      processedAt: new Date(),
      metadata: {
        paymentMethod: 'credit_card',
        merchantId: this.merchantId,
        processingTime: '2s'
      }
    };
  }

  validatePaymentData(data: PaymentData): boolean {
    return data.amount > 0 && 
           data.currency === 'BRL' && 
           data.amount >= 5.00; // Valor mínimo para cartão
  }

  getPaymentMethodType(): string {
    return PaymentMethodType.CREDIT_CARD;
  }

  getPaymentMethodInfo() {
    return {
      name: 'Cartão de Crédito',
      description: 'Pagamento seguro com cartão de crédito',
      supportedCurrencies: ['BRL', 'USD'],
      processingTime: '2-5 segundos'
    };
  }
}
