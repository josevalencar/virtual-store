/**
 * Implementação Strategy para pagamento com boleto
 */
import { PaymentStrategy } from '../interfaces/payment.strategy';
import { PaymentData, PaymentResult, PaymentStatus, PaymentMethodType } from '../interfaces/payment.types';

export class BoletoPaymentStrategy implements PaymentStrategy {
  private readonly bankCode: string;
  private readonly agency: string;
  private readonly account: string;

  constructor(bankCode: string, agency: string, account: string) {
    this.bankCode = bankCode;
    this.agency = agency;
    this.account = account;
  }

  async processPayment(data: PaymentData): Promise<PaymentResult> {
    // Simula geração de boleto
    console.log(`Gerando boleto para pagamento: R$ ${data.amount}`);
    
    // Simula delay de processamento (boleto é mais lento)
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Boleto sempre é gerado com sucesso
    const transactionId = `BOL_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const boletoCode = this.generateBoletoCode();
    const dueDate = this.calculateDueDate();
    
    return {
      transactionId,
      status: PaymentStatus.PENDING,
      message: 'Boleto gerado com sucesso',
      processedAt: new Date(),
      metadata: {
        paymentMethod: 'boleto',
        boletoCode,
        dueDate: dueDate.toISOString(),
        bankCode: this.bankCode,
        agency: this.agency,
        account: this.account,
        processingTime: '3s'
      }
    };
  }

  validatePaymentData(data: PaymentData): boolean {
    return data.amount > 0 && 
           data.currency === 'BRL' && 
           data.amount >= 1.00; // Valor mínimo para boleto
  }

  getPaymentMethodType(): string {
    return PaymentMethodType.BOLETO;
  }

  getPaymentMethodInfo() {
    return {
      name: 'Boleto Bancário',
      description: 'Pagamento via boleto bancário',
      supportedCurrencies: ['BRL'],
      processingTime: '3-5 segundos'
    };
  }

  private generateBoletoCode(): string {
    // Simula geração de código de barras
    const random = Math.random().toString().substr(2, 44);
    return random.padStart(44, '0');
  }

  private calculateDueDate(): Date {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3); // 3 dias para vencimento
    return dueDate;
  }
}
