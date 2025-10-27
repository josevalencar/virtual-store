/**
 * Exemplo de uso da Loja Virtual com múltiplos métodos de pagamento
 */
import { VirtualStore } from './store/virtual-store';
import { PaymentMethodType } from './interfaces/payment.types';
import { Customer } from './models/store.models';

async function demonstrateVirtualStore() {
  console.log('🛒 === LOJA VIRTUAL COM MÚLTIPLOS MÉTODOS DE PAGAMENTO ===\n');

  // Inicializa a loja virtual
  const store = new VirtualStore();

  // Registra um cliente
  const customer: Customer = {
    id: 'CUST_001',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 99999-9999',
    address: {
      street: 'Rua das Flores',
      number: '123',
      neighborhood: 'Centro',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01234-567',
      country: 'Brasil'
    }
  };
  store.registerCustomer(customer);

  console.log('👤 Cliente registrado:', customer.name);

  // Lista produtos disponíveis
  console.log('\n📦 Produtos disponíveis:');
  const products = store.getAllProducts();
  products.forEach(product => {
    console.log(`  - ${product.name}: R$ ${product.price.toFixed(2)} (Estoque: ${product.stock})`);
  });

  // Cria um carrinho de compras
  const cart = store.createShoppingCart();
  console.log('\n🛒 Carrinho criado');

  // Adiciona produtos ao carrinho
  console.log('\n➕ Adicionando produtos ao carrinho...');
  store.addToCart(cart, 'PROD_001', 1); // Smartphone
  store.addToCart(cart, 'PROD_003', 2); // Fones de ouvido
  
  console.log(`📊 Carrinho atualizado:`);
  console.log(`   Itens: ${cart.itemCount}`);
  console.log(`   Total: R$ ${cart.total.toFixed(2)}`);

  // Lista métodos de pagamento disponíveis
  console.log('\n💳 Métodos de pagamento disponíveis:');
  const paymentMethods = store.getAvailablePaymentMethods();
  paymentMethods.forEach(method => {
    console.log(`  - ${method.info.name}: ${method.info.description}`);
    console.log(`    Tempo de processamento: ${method.info.processingTime}`);
    console.log(`    Moedas suportadas: ${method.info.supportedCurrencies.join(', ')}`);
  });

  // Demonstra diferentes métodos de pagamento
  const paymentTypes = [
    PaymentMethodType.CREDIT_CARD,
    PaymentMethodType.PIX,
    PaymentMethodType.BOLETO
  ];

  for (const paymentType of paymentTypes) {
    console.log(`\n🔄 === PROCESSANDO PAGAMENTO COM ${paymentType.toUpperCase()} ===`);
    
    try {
      const result = await store.processPayment(cart, paymentType, customer);
      
      console.log(`✅ Pedido criado: ${result.order.id}`);
      console.log(`💰 Status do pagamento: ${result.paymentResult.status}`);
      console.log(`📝 Mensagem: ${result.paymentResult.message}`);
      console.log(`🆔 ID da transação: ${result.paymentResult.transactionId}`);
      
      if (result.paymentResult.metadata) {
        console.log(`⏱️  Tempo de processamento: ${result.paymentResult.metadata.processingTime}`);
      }

      // Se for boleto, mostra informações específicas
      if (paymentType === PaymentMethodType.BOLETO && result.paymentResult.metadata) {
        console.log(`📄 Código do boleto: ${result.paymentResult.metadata.boletoCode}`);
        console.log(`📅 Data de vencimento: ${new Date(result.paymentResult.metadata.dueDate).toLocaleDateString('pt-BR')}`);
      }

    } catch (error) {
      console.error(`❌ Erro no pagamento com ${paymentType}:`, (error as Error).message);
    }

    // Aguarda um pouco entre os pagamentos
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Mostra estatísticas finais
  console.log('\n📊 === ESTATÍSTICAS FINAIS ===');
  const orders = store.getAllOrders();
  console.log(`📦 Total de pedidos: ${orders.length}`);
  
  const paidOrders = orders.filter(order => order.status === 'paid');
  console.log(`✅ Pedidos pagos: ${paidOrders.length}`);
  
  const cancelledOrders = orders.filter(order => order.status === 'cancelled');
  console.log(`❌ Pedidos cancelados: ${cancelledOrders.length}`);

  // Mostra estoque atualizado
  console.log('\n📦 Estoque atualizado:');
  const updatedProducts = store.getAllProducts();
  updatedProducts.forEach(product => {
    console.log(`  - ${product.name}: ${product.stock} unidades`);
  });

  console.log('\n🎉 Demonstração concluída!');
}

// Executa a demonstração
if (require.main === module) {
  demonstrateVirtualStore().catch(console.error);
}

export { demonstrateVirtualStore };
