/**
 * Exemplo simples de uso da Loja Virtual
 */
import { VirtualStore } from './store/virtual-store';
import { PaymentMethodType } from './interfaces/payment.types';
import { Customer } from './models/store.models';

async function exemploSimples() {
  console.log('🛒 Exemplo Simples - Loja Virtual\n');

  // 1. Cria a loja virtual
  const loja = new VirtualStore();

  // 2. Registra um cliente
  const cliente: Customer = {
    id: 'CLI_001',
    name: 'Maria Santos',
    email: 'maria@email.com',
    phone: '(11) 88888-8888'
  };
  loja.registerCustomer(cliente);

  // 3. Cria um carrinho de compras
  const carrinho = loja.createShoppingCart();

  // 4. Adiciona produtos ao carrinho
  loja.addToCart(carrinho, 'PROD_001', 1); // Smartphone
  loja.addToCart(carrinho, 'PROD_003', 1); // Fone de ouvido

  console.log(`💰 Total do carrinho: R$ ${carrinho.total.toFixed(2)}`);

  // 5. Processa pagamento com Pix
  try {
    const resultado = await loja.processPayment(
      carrinho, 
      PaymentMethodType.PIX, 
      cliente
    );

    console.log(`✅ Pedido criado: ${resultado.order.id}`);
    console.log(`💳 Status: ${resultado.paymentResult.status}`);
    console.log(`📝 Mensagem: ${resultado.paymentResult.message}`);

  } catch (erro) {
    console.error('❌ Erro:', (erro as Error).message);
  }
}

// Executa o exemplo
exemploSimples().catch(console.error);
