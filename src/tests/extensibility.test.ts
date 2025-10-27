/**
 * Testes e exemplos de extensibilidade da Loja Virtual
 */
import { VirtualStore } from '../store/virtual-store';
import { PaymentMethodFactoryImpl } from '../factories/payment-method.factory';
import { PaymentStrategy } from '../interfaces/payment.strategy';
import { PaymentData, PaymentResult, PaymentStatus, PaymentMethodType } from '../interfaces/payment.types';

/**
 * Exemplo de como adicionar um novo método de pagamento (PayPal)
 * Demonstra a extensibilidade do sistema usando Strategy pattern
 */
class PayPalPaymentStrategy implements PaymentStrategy {
  private readonly clientId: string;
  private readonly clientSecret: string;

  constructor(clientId: string, clientSecret: string) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
  }

  async processPayment(data: PaymentData): Promise<PaymentResult> {
    console.log(`Processando pagamento com PayPal: $${data.amount}`);
    
    // Simula processamento PayPal
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const isApproved = Math.random() > 0.08; // 92% de sucesso
    const transactionId = `PP_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      transactionId,
      status: isApproved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED,
      message: isApproved ? 'Pagamento PayPal aprovado' : 'Pagamento PayPal rejeitado',
      processedAt: new Date(),
      metadata: {
        paymentMethod: 'paypal',
        clientId: this.clientId,
        processingTime: '1.5s'
      }
    };
  }

  validatePaymentData(data: PaymentData): boolean {
    return data.amount > 0 && 
           (data.currency === 'USD' || data.currency === 'BRL') && 
           data.amount >= 1.00;
  }

  getPaymentMethodType(): string {
    return 'paypal';
  }

  getPaymentMethodInfo() {
    return {
      name: 'PayPal',
      description: 'Pagamento seguro via PayPal',
      supportedCurrencies: ['USD', 'BRL'],
      processingTime: '1-3 segundos'
    };
  }
}

/**
 * Exemplo de como adicionar um novo método de pagamento (Apple Pay)
 */
class ApplePayPaymentStrategy implements PaymentStrategy {
  private readonly merchantId: string;
  private readonly certificatePath: string;

  constructor(merchantId: string, certificatePath: string) {
    this.merchantId = merchantId;
    this.certificatePath = certificatePath;
  }

  async processPayment(data: PaymentData): Promise<PaymentResult> {
    console.log(`Processando pagamento com Apple Pay: $${data.amount}`);
    
    // Simula processamento Apple Pay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const isApproved = Math.random() > 0.03; // 97% de sucesso
    const transactionId = `AP_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      transactionId,
      status: isApproved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED,
      message: isApproved ? 'Pagamento Apple Pay aprovado' : 'Pagamento Apple Pay rejeitado',
      processedAt: new Date(),
      metadata: {
        paymentMethod: 'apple_pay',
        merchantId: this.merchantId,
        processingTime: '0.8s'
      }
    };
  }

  validatePaymentData(data: PaymentData): boolean {
    return data.amount > 0 && 
           (data.currency === 'USD' || data.currency === 'BRL') && 
           data.amount >= 0.50;
  }

  getPaymentMethodType(): string {
    return 'apple_pay';
  }

  getPaymentMethodInfo() {
    return {
      name: 'Apple Pay',
      description: 'Pagamento rápido e seguro com Apple Pay',
      supportedCurrencies: ['USD', 'BRL'],
      processingTime: '0.5-1 segundo'
    };
  }
}

/**
 * Demonstra como estender o sistema com novos métodos de pagamento
 */
async function demonstrateExtensibility() {
  console.log('🔧 === DEMONSTRAÇÃO DE EXTENSIBILIDADE ===\n');

  // Cria uma nova instância da factory
  const factory = new PaymentMethodFactoryImpl();

  // Adiciona novos métodos de pagamento
  console.log('➕ Adicionando novos métodos de pagamento...');
  
  // Adiciona PayPal
  factory.addSupportedPaymentType('paypal' as PaymentMethodType, {
    clientId: 'paypal_client_123',
    clientSecret: 'paypal_secret_456'
  });

  // Adiciona Apple Pay
  factory.addSupportedPaymentType('apple_pay' as PaymentMethodType, {
    merchantId: 'apple_merchant_789',
    certificatePath: '/path/to/certificate.pem'
  });

  console.log('✅ Novos métodos adicionados!');

  // Lista todos os métodos suportados
  console.log('\n💳 Métodos de pagamento suportados:');
  const supportedTypes = factory.getSupportedPaymentTypes();
  supportedTypes.forEach((type: PaymentMethodType) => {
    console.log(`  - ${type}`);
  });

  // Testa criação de novos métodos
  console.log('\n🧪 Testando criação de novos métodos...');
  
  try {
    const paypalStrategy = factory.createPaymentMethod('paypal' as PaymentMethodType);
    console.log(`✅ PayPal criado: ${paypalStrategy.getPaymentMethodInfo().name}`);
    
    const applePayStrategy = factory.createPaymentMethod('apple_pay' as PaymentMethodType);
    console.log(`✅ Apple Pay criado: ${applePayStrategy.getPaymentMethodInfo().name}`);
    
    } catch (error) {
      console.error('❌ Erro ao criar novos métodos:', (error as Error).message);
  }

  // Demonstra processamento com novos métodos
  console.log('\n💸 Testando processamento com novos métodos...');
  
  const testPaymentData: PaymentData = {
    amount: 100.00,
    currency: 'USD',
    description: 'Teste de pagamento'
  };

  // Testa PayPal
  try {
    const paypalStrategy = new PayPalPaymentStrategy('test_client', 'test_secret');
    const paypalResult = await paypalStrategy.processPayment(testPaymentData);
    console.log(`PayPal: ${paypalResult.status} - ${paypalResult.message}`);
  } catch (error) {
    console.error('Erro PayPal:', (error as Error).message);
  }

  // Testa Apple Pay
  try {
    const applePayStrategy = new ApplePayPaymentStrategy('test_merchant', '/test/cert');
    const applePayResult = await applePayStrategy.processPayment(testPaymentData);
    console.log(`Apple Pay: ${applePayResult.status} - ${applePayResult.message}`);
  } catch (error) {
    console.error('Erro Apple Pay:', (error as Error).message);
  }

  console.log('\n🎉 Demonstração de extensibilidade concluída!');
}

/**
 * Testa a validação de dados de pagamento
 */
function testPaymentValidation() {
  console.log('\n🔍 === TESTE DE VALIDAÇÃO DE PAGAMENTO ===');

  const factory = new PaymentMethodFactoryImpl();
  const testCases = [
    { amount: 0, currency: 'BRL', description: 'Valor zero' },
    { amount: -10, currency: 'BRL', description: 'Valor negativo' },
    { amount: 100, currency: 'USD', description: 'Moeda USD' },
    { amount: 4.99, currency: 'BRL', description: 'Valor abaixo do mínimo para cartão' },
    { amount: 0.005, currency: 'BRL', description: 'Valor abaixo do mínimo para Pix' },
    { amount: 0.50, currency: 'BRL', description: 'Valor abaixo do mínimo para boleto' },
    { amount: 100, currency: 'BRL', description: 'Valor válido' }
  ];

  const strategies = [
    { type: PaymentMethodType.CREDIT_CARD, name: 'Cartão de Crédito' },
    { type: PaymentMethodType.PIX, name: 'Pix' },
    { type: PaymentMethodType.BOLETO, name: 'Boleto' }
  ];

  strategies.forEach(strategy => {
    console.log(`\n📋 Testando ${strategy.name}:`);
    const paymentStrategy = factory.createPaymentMethod(strategy.type);
    
    testCases.forEach(testCase => {
      const isValid = paymentStrategy.validatePaymentData(testCase as PaymentData);
      console.log(`  ${testCase.description}: ${isValid ? '✅' : '❌'}`);
    });
  });
}

// Executa os testes se este arquivo for executado diretamente
if (require.main === module) {
  demonstrateExtensibility()
    .then(() => testPaymentValidation())
    .catch(console.error);
}

export { 
  demonstrateExtensibility, 
  testPaymentValidation,
  PayPalPaymentStrategy,
  ApplePayPaymentStrategy 
};
