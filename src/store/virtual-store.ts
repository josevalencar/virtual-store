/**
 * Classe principal da Loja Virtual
 */
import { PaymentMethodFactoryImpl } from '../factories/payment-method.factory';
import { PaymentStrategy } from '../interfaces/payment.strategy';
import { PaymentData, PaymentResult, PaymentMethodType } from '../interfaces/payment.types';
import { 
  Product, 
  CartItem, 
  ShoppingCart, 
  Order, 
  OrderStatus, 
  Customer 
} from '../models/store.models';

export class VirtualStore {
  private paymentFactory: PaymentMethodFactoryImpl;
  private products: Map<string, Product> = new Map();
  private orders: Map<string, Order> = new Map();
  private customers: Map<string, Customer> = new Map();

  constructor() {
    this.paymentFactory = new PaymentMethodFactoryImpl();
    this.initializeProducts();
  }

  /**
   * Adiciona um produto ao catálogo
   */
  addProduct(product: Product): void {
    this.products.set(product.id, product);
  }

  /**
   * Remove um produto do catálogo
   */
  removeProduct(productId: string): boolean {
    return this.products.delete(productId);
  }

  /**
   * Busca um produto por ID
   */
  getProduct(productId: string): Product | undefined {
    return this.products.get(productId);
  }

  /**
   * Lista todos os produtos
   */
  getAllProducts(): Product[] {
    return Array.from(this.products.values());
  }

  /**
   * Cria um carrinho de compras
   */
  createShoppingCart(): ShoppingCart {
    return {
      items: [],
      total: 0,
      currency: 'BRL',
      itemCount: 0
    };
  }

  /**
   * Adiciona um item ao carrinho
   */
  addToCart(cart: ShoppingCart, productId: string, quantity: number): ShoppingCart {
    const product = this.getProduct(productId);
    if (!product) {
      throw new Error(`Produto não encontrado: ${productId}`);
    }

    if (product.stock < quantity) {
      throw new Error(`Estoque insuficiente. Disponível: ${product.stock}`);
    }

    const existingItem = cart.items.find(item => item.product.id === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.subtotal = existingItem.quantity * product.price;
    } else {
      const newItem: CartItem = {
        product,
        quantity,
        subtotal: quantity * product.price
      };
      cart.items.push(newItem);
    }

    this.updateCartTotals(cart);
    return cart;
  }

  /**
   * Remove um item do carrinho
   */
  removeFromCart(cart: ShoppingCart, productId: string): ShoppingCart {
    cart.items = cart.items.filter(item => item.product.id !== productId);
    this.updateCartTotals(cart);
    return cart;
  }

  /**
   * Atualiza a quantidade de um item no carrinho
   */
  updateCartItemQuantity(cart: ShoppingCart, productId: string, quantity: number): ShoppingCart {
    const item = cart.items.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        return this.removeFromCart(cart, productId);
      }
      
      if (item.product.stock < quantity) {
        throw new Error(`Estoque insuficiente. Disponível: ${item.product.stock}`);
      }
      
      item.quantity = quantity;
      item.subtotal = quantity * item.product.price;
      this.updateCartTotals(cart);
    }
    return cart;
  }

  /**
   * Processa o pagamento de um pedido
   */
  async processPayment(
    cart: ShoppingCart, 
    paymentMethod: PaymentMethodType, 
    customer: Customer
  ): Promise<{ order: Order; paymentResult: PaymentResult }> {
    if (cart.items.length === 0) {
      throw new Error('Carrinho vazio');
    }

    // Cria o pedido
    const order = this.createOrder(cart, customer, paymentMethod);
    
    // Cria a estratégia de pagamento
    const paymentStrategy = this.paymentFactory.createPaymentMethod(paymentMethod);
    
    // Prepara os dados de pagamento
    const paymentData: PaymentData = {
      amount: cart.total,
      currency: cart.currency,
      description: `Pedido ${order.id}`,
      metadata: {
        orderId: order.id,
        customerId: customer.id,
        itemCount: cart.itemCount
      }
    };

    // Valida os dados de pagamento
    if (!paymentStrategy.validatePaymentData(paymentData)) {
      throw new Error('Dados de pagamento inválidos');
    }

    // Processa o pagamento
    const paymentResult = await paymentStrategy.processPayment(paymentData);
    
    // Atualiza o status do pedido
    order.status = paymentResult.status === 'approved' ? OrderStatus.PAID : OrderStatus.CANCELLED;
    order.paymentResult = paymentResult;
    order.updatedAt = new Date();

    // Atualiza o estoque se o pagamento foi aprovado
    if (paymentResult.status === 'approved') {
      this.updateStockAfterPayment(cart);
    }

    return { order, paymentResult };
  }

  /**
   * Registra um cliente
   */
  registerCustomer(customer: Customer): void {
    this.customers.set(customer.id, customer);
  }

  /**
   * Busca um cliente por ID
   */
  getCustomer(customerId: string): Customer | undefined {
    return this.customers.get(customerId);
  }

  /**
   * Lista todos os pedidos
   */
  getAllOrders(): Order[] {
    return Array.from(this.orders.values());
  }

  /**
   * Busca um pedido por ID
   */
  getOrder(orderId: string): Order | undefined {
    return this.orders.get(orderId);
  }

  /**
   * Retorna informações sobre métodos de pagamento disponíveis
   */
  getAvailablePaymentMethods(): Array<{ type: PaymentMethodType; info: any }> {
    const supportedTypes = this.paymentFactory.getSupportedPaymentTypes();
    return supportedTypes.map(type => {
      const strategy = this.paymentFactory.createPaymentMethod(type);
      return {
        type,
        info: strategy.getPaymentMethodInfo()
      };
    });
  }

  private updateCartTotals(cart: ShoppingCart): void {
    cart.total = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
    cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  private createOrder(cart: ShoppingCart, customer: Customer, paymentMethod: PaymentMethodType): Order {
    const orderId = `ORD_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const order: Order = {
      id: orderId,
      customerId: customer.id,
      items: [...cart.items],
      total: cart.total,
      currency: cart.currency,
      paymentMethod,
      status: OrderStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.orders.set(orderId, order);
    return order;
  }

  private updateStockAfterPayment(cart: ShoppingCart): void {
    cart.items.forEach(cartItem => {
      const product = this.products.get(cartItem.product.id);
      if (product) {
        product.stock -= cartItem.quantity;
      }
    });
  }

  private initializeProducts(): void {
    const sampleProducts: Product[] = [
      {
        id: 'PROD_001',
        name: 'Smartphone Galaxy S23',
        description: 'Smartphone Samsung Galaxy S23 128GB',
        price: 2999.99,
        currency: 'BRL',
        category: 'Eletrônicos',
        stock: 10,
        imageUrl: 'https://example.com/galaxy-s23.jpg'
      },
      {
        id: 'PROD_002',
        name: 'Notebook Dell Inspiron',
        description: 'Notebook Dell Inspiron 15 3000',
        price: 2499.99,
        currency: 'BRL',
        category: 'Eletrônicos',
        stock: 5,
        imageUrl: 'https://example.com/dell-inspiron.jpg'
      },
      {
        id: 'PROD_003',
        name: 'Fone de Ouvido Bluetooth',
        description: 'Fone de ouvido sem fio com cancelamento de ruído',
        price: 299.99,
        currency: 'BRL',
        category: 'Acessórios',
        stock: 20,
        imageUrl: 'https://example.com/bluetooth-headphones.jpg'
      },
      {
        id: 'PROD_004',
        name: 'Camiseta Básica',
        description: 'Camiseta básica de algodão',
        price: 49.99,
        currency: 'BRL',
        category: 'Roupas',
        stock: 50,
        imageUrl: 'https://example.com/basic-tshirt.jpg'
      }
    ];

    sampleProducts.forEach(product => this.addProduct(product));
  }
}
