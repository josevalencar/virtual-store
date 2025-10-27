# 🏗️ Arquitetura da Loja Virtual

## Diagrama de Classes

```
┌─────────────────────────────────────────────────────────────────┐
│                        VirtualStore                            │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ - products: Map<string, Product>                        │  │
│  │ - orders: Map<string, Order>                           │  │
│  │ - customers: Map<string, Customer>                     │  │
│  │ - paymentFactory: PaymentMethodFactoryImpl              │  │
│  └─────────────────────────────────────────────────────────┘  │
│  + addProduct(product: Product): void                        │
│  + createShoppingCart(): ShoppingCart                        │
│  + addToCart(cart, productId, quantity): ShoppingCart       │
│  + processPayment(cart, method, customer): Promise<Result>  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ uses
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                PaymentMethodFactoryImpl                         │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ - supportedTypes: PaymentMethodType[]                  │  │
│  │ - config: Map<PaymentMethodType, any>                  │  │
│  └─────────────────────────────────────────────────────────┘  │
│  + createPaymentMethod(type): PaymentStrategy                │
│  + getSupportedPaymentTypes(): PaymentMethodType[]           │
│  + addSupportedPaymentType(type, config): void               │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ creates
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    PaymentStrategy                              │
│  + processPayment(data: PaymentData): Promise<PaymentResult>   │
│  + validatePaymentData(data: PaymentData): boolean             │
│  + getPaymentMethodType(): string                             │
│  + getPaymentMethodInfo(): PaymentMethodInfo                  │
└─────────────────────────────────────────────────────────────────┘
                                ▲
                                │ implements
                ┌───────────────┼───────────────┐
                │               │               │
                ▼               ▼               ▼
┌─────────────────────┐ ┌─────────────────┐ ┌─────────────────────┐
│ CreditCardStrategy  │ │ PixStrategy     │ │ BoletoStrategy      │
│ - apiKey: string    │ │ - pixKey: string│ │ - bankCode: string  │
│ - merchantId: string│ │ - bankCode: str │ │ - agency: string    │
└─────────────────────┘ └─────────────────┘ │ - account: string   │
                                             └─────────────────────┘
```

## Fluxo de Pagamento

```
Cliente → VirtualStore → PaymentMethodFactory → PaymentStrategy
    │           │              │                    │
    │           │              │                    │
    ▼           ▼              ▼                    ▼
1. Adiciona   2. Cria        3. Seleciona        4. Processa
   produtos    carrinho       método de          pagamento
   ao carrinho                pagamento
    │           │              │                    │
    │           │              │                    │
    ▼           ▼              ▼                    ▼
5. Valida     6. Atualiza    7. Retorna         8. Retorna
   dados       estoque        resultado          status
```

## Padrões Implementados

### Strategy Pattern
- **Interface**: `PaymentStrategy`
- **Implementações**: `CreditCardStrategy`, `PixStrategy`, `BoletoStrategy`
- **Benefício**: Permite intercambiar algoritmos de pagamento em tempo de execução

### Factory Method Pattern
- **Interface**: `PaymentMethodFactory`
- **Implementação**: `PaymentMethodFactoryImpl`
- **Benefício**: Centraliza a criação de objetos e facilita extensibilidade

## Extensibilidade

Para adicionar um novo método de pagamento:

1. **Implementar Strategy**:
   ```typescript
   class PayPalStrategy implements PaymentStrategy {
     // Implementar métodos obrigatórios
   }
   ```

2. **Registrar na Factory**:
   ```typescript
   factory.addSupportedPaymentType('paypal', config);
   ```

3. **Usar na Loja**:
   ```typescript
   store.processPayment(cart, 'paypal', customer);
   ```

## Vantagens da Arquitetura

✅ **Flexibilidade**: Fácil troca de métodos de pagamento
✅ **Extensibilidade**: Novos métodos sem alterar código existente
✅ **Manutenibilidade**: Código organizado e modular
✅ **Testabilidade**: Cada componente pode ser testado isoladamente
✅ **SOLID**: Princípios aplicados corretamente
