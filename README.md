# Loja Virtual com Múltiplos Métodos de Pagamento

Uma implementação de loja virtual utilizando os padrões de design **Factory Method** e **Strategy** para criar uma arquitetura flexível e extensível para processamento de pagamentos.

## Objetivo

Demonstrar como implementar uma arquitetura flexível que permite:
- Processar pagamentos por cartão de crédito, Pix e boleto bancário
- Adicionar novos métodos de pagamento sem alterar o núcleo da aplicação
- Manter o código organizado e seguindo princípios SOLID

## Arquitetura

### Padrões Utilizados

#### 1. **Strategy Pattern**
- Define uma família de algoritmos de pagamento
- Permite intercambiar algoritmos em tempo de execução
- Cada método de pagamento implementa a interface `PaymentStrategy`

#### 2. **Factory Method Pattern**
- Cria instâncias de métodos de pagamento dinamicamente
- Centraliza a lógica de criação de objetos
- Facilita a adição de novos tipos de pagamento

### Estrutura do Projeto

```
src/
├── interfaces/           # Interfaces e tipos
│   ├── payment.types.ts
│   ├── payment.strategy.ts
│   └── payment.factory.ts
├── strategies/           # Implementações Strategy
│   ├── credit-card.strategy.ts
│   ├── pix.strategy.ts
│   └── boleto.strategy.ts
├── factories/            # Factory Method
│   └── payment-method.factory.ts
├── models/               # Modelos de dados
│   └── store.models.ts
├── store/                # Classe principal
│   └── virtual-store.ts
├── tests/                # Testes e exemplos
│   └── extensibility.test.ts
└── index.ts              # Exemplo de uso
```

## Funcionalidades

### Métodos de Pagamento Suportados

1. **Cartão de Crédito**
   - Processamento seguro
   - Validação de dados
   - Tempo: 2-5 segundos
   - Moedas: BRL, USD

2. **Pix**
   - Pagamento instantâneo
   - Validação rápida
   - Tempo: 1-3 segundos
   - Moedas: BRL

3. **Boleto Bancário**
   - Geração de código de barras
   - Vencimento em 3 dias
   - Tempo: 3-5 segundos
   - Moedas: BRL

### Funcionalidades da Loja

- ✅ Catálogo de produtos
- ✅ Carrinho de compras
- ✅ Gestão de clientes
- ✅ Processamento de pedidos
- ✅ Controle de estoque
- ✅ Múltiplos métodos de pagamento
- ✅ Extensibilidade para novos métodos

## Instalação

```bash
# Clone o repositório
git clone <repository-url>
cd virtual-store

# Instale as dependências
npm install

# Compile o TypeScript
npm run build

# Execute o exemplo
npm start
```

## Como Usar

### Exemplo Básico

```typescript
import { VirtualStore } from './store/virtual-store';
import { PaymentMethodType } from './interfaces/payment.types';

// Cria a loja virtual
const store = new VirtualStore();

// Registra um cliente
const customer = {
  id: 'CUST_001',
  name: 'João Silva',
  email: 'joao@email.com'
};
store.registerCustomer(customer);

// Cria um carrinho
const cart = store.createShoppingCart();

// Adiciona produtos
store.addToCart(cart, 'PROD_001', 1);

// Processa pagamento
const result = await store.processPayment(
  cart, 
  PaymentMethodType.PIX, 
  customer
);

console.log('Pedido:', result.order.id);
console.log('Status:', result.paymentResult.status);
```

### Executando o Exemplo Completo

```bash
# Executa a demonstração completa
npm run dev

# Ou compila e executa
npm run build
npm start
```

## Extensibilidade

### Adicionando um Novo Método de Pagamento

1. **Crie uma nova estratégia:**

```typescript
class PayPalPaymentStrategy implements PaymentStrategy {
  async processPayment(data: PaymentData): Promise<PaymentResult> {
    // Implementação do PayPal
  }
  
  validatePaymentData(data: PaymentData): boolean {
    // Validação específica
  }
  
  getPaymentMethodType(): string {
    return 'paypal';
  }
  
  getPaymentMethodInfo() {
    return {
      name: 'PayPal',
      description: 'Pagamento via PayPal',
      supportedCurrencies: ['USD', 'BRL'],
      processingTime: '1-3 segundos'
    };
  }
}
```

2. **Registre na Factory:**

```typescript
const factory = new PaymentMethodFactoryImpl();
factory.addSupportedPaymentType('paypal' as PaymentMethodType, {
  clientId: 'your_client_id',
  clientSecret: 'your_client_secret'
});
```

3. **Use o novo método:**

```typescript
const result = await store.processPayment(
  cart, 
  'paypal' as PaymentMethodType, 
  customer
);
```

### Testando Extensibilidade

```bash
# Executa os testes de extensibilidade
npx ts-node src/tests/extensibility.test.ts
```

## Testes

O projeto inclui exemplos de testes que demonstram:

- ✅ Validação de dados de pagamento
- ✅ Criação de novos métodos de pagamento
- ✅ Processamento com diferentes estratégias
- ✅ Extensibilidade do sistema

## Vantagens da Arquitetura

### 1. **Flexibilidade**
- Fácil adição de novos métodos de pagamento
- Intercâmbio de estratégias em tempo de execução
- Configuração dinâmica

### 2. **Manutenibilidade**
- Código organizado e modular
- Separação de responsabilidades
- Princípios SOLID aplicados

### 3. **Extensibilidade**
- Novos métodos sem alterar código existente
- Factory Method facilita criação de objetos
- Strategy permite diferentes algoritmos

### 4. **Testabilidade**
- Cada estratégia pode ser testada isoladamente
- Mocks e stubs facilitam testes unitários
- Cobertura de código abrangente

## Diagramas

### Strategy Pattern
```
PaymentStrategy (Interface)
├── CreditCardPaymentStrategy
├── PixPaymentStrategy
├── BoletoPaymentStrategy
└── [Novos métodos...]
```

### Factory Method Pattern
```
PaymentMethodFactory (Interface)
└── PaymentMethodFactoryImpl
    ├── createPaymentMethod()
    ├── getSupportedPaymentTypes()
    └── isPaymentTypeSupported()
```

## Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## Autores

- **Virtual Store Team** - *Implementação inicial*

## Agradecimentos

- Padrões de Design (Gang of Four)
- Princípios SOLID
- Comunidade TypeScript

---

**🎉 Projeto desenvolvido para demonstrar a aplicação prática dos padrões Factory Method e Strategy em uma loja virtual real!**
