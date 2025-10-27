/**
 * Implementação Strategy para pagamento com Pix
 */
import { PaymentStrategy } from '../interfaces/payment.strategy';
import { PaymentData, PaymentResult, PaymentStatus, PaymentMethodType } from '../interfaces/payment.types';

export class PixPaymentStrategy implements PaymentStrategy {
  private readonly pixKey: string;
  private readonly bankCode: string;

  constructor(pixKey: string, bankCode: string) {
    this.pixKey = pixKey;
    this.bankCode = bankCode;
  }

  async processPayment(data: PaymentData): Promise<PaymentResult> {
    // Simula processamento de Pix
    console.log(`Processando pagamento com Pix: R$ ${data.amount}`);
    
    // Simula delay de processamento (Pix é mais rápido)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simula validação (95% de sucesso)
    const isApproved = Math.random() > 0.05;
    
    const transactionId = `PIX_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      transactionId,
      status: isApproved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED,
      message: isApproved 
        ? 'Pagamento com Pix aprovado' 
        : 'Pagamento com Pix rejeitado',
      processedAt: new Date(),
      metadata: {
        paymentMethod: 'pix',
        pixKey: this.pixKey,
        bankCode: this.bankCode,
        processingTime: '1s'
      }
    };
  }

  validatePaymentData(data: PaymentData): boolean {
    return data.amount > 0 && 
           data.currency === 'BRL' && 
           data.amount >= 0.01; // Valor mínimo para Pix
  }

  getPaymentMethodType(): string {
    return PaymentMethodType.PIX;
  }

  getPaymentMethodInfo() {
    return {
      name: 'Pix',
      description: 'Pagamento instantâneo via Pix',
      supportedCurrencies: ['BRL'],
      processingTime: '1-3 segundos'
    };
  }
}
