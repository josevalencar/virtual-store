/**
 * Factory Method para criação de métodos de pagamento
 */
import { PaymentMethodFactory } from '../interfaces/payment.factory';
import { PaymentStrategy } from '../interfaces/payment.strategy';
import { PaymentMethodType } from '../interfaces/payment.types';
import { CreditCardPaymentStrategy } from '../strategies/credit-card.strategy';
import { PixPaymentStrategy } from '../strategies/pix.strategy';
import { BoletoPaymentStrategy } from '../strategies/boleto.strategy';

export class PaymentMethodFactoryImpl implements PaymentMethodFactory {
  private readonly supportedTypes: PaymentMethodType[] = [
    PaymentMethodType.CREDIT_CARD,
    PaymentMethodType.PIX,
    PaymentMethodType.BOLETO
  ];

  private readonly config: Map<PaymentMethodType, any> = new Map();

  constructor() {
    // Configurações padrão para cada método de pagamento
    this.config.set(PaymentMethodType.CREDIT_CARD, {
      apiKey: 'cc_api_key_123',
      merchantId: 'merchant_001'
    });

    this.config.set(PaymentMethodType.PIX, {
      pixKey: 'pix_key_456',
      bankCode: '001'
    });

    this.config.set(PaymentMethodType.BOLETO, {
      bankCode: '001',
      agency: '1234',
      account: '567890'
    });
  }

  createPaymentMethod(type: PaymentMethodType): PaymentStrategy {
    if (!this.isPaymentTypeSupported(type)) {
      throw new Error(`Tipo de pagamento não suportado: ${type}`);
    }

    const config = this.config.get(type);

    switch (type) {
      case PaymentMethodType.CREDIT_CARD:
        return new CreditCardPaymentStrategy(
          config.apiKey,
          config.merchantId
        );

      case PaymentMethodType.PIX:
        return new PixPaymentStrategy(
          config.pixKey,
          config.bankCode
        );

      case PaymentMethodType.BOLETO:
        return new BoletoPaymentStrategy(
          config.bankCode,
          config.agency,
          config.account
        );

      default:
        throw new Error(`Implementação não encontrada para: ${type}`);
    }
  }

  getSupportedPaymentTypes(): PaymentMethodType[] {
    return [...this.supportedTypes];
  }

  isPaymentTypeSupported(type: PaymentMethodType): boolean {
    return this.supportedTypes.includes(type);
  }

  /**
   * Adiciona um novo tipo de pagamento suportado
   */
  addSupportedPaymentType(type: PaymentMethodType, config: any): void {
    this.supportedTypes.push(type);
    this.config.set(type, config);
  }

  /**
   * Remove um tipo de pagamento suportado
   */
  removeSupportedPaymentType(type: PaymentMethodType): void {
    const index = this.supportedTypes.indexOf(type);
    if (index > -1) {
      this.supportedTypes.splice(index, 1);
      this.config.delete(type);
    }
  }

  /**
   * Atualiza configuração de um método de pagamento
   */
  updatePaymentMethodConfig(type: PaymentMethodType, config: any): void {
    if (this.isPaymentTypeSupported(type)) {
      this.config.set(type, config);
    } else {
      throw new Error(`Tipo de pagamento não suportado: ${type}`);
    }
  }
}
