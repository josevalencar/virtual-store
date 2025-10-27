# 🚀 Como Executar a Loja Virtual

## Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

## Instalação

```bash
# Clone o repositório
git clone <repository-url>
cd virtual-store

# Instale as dependências
npm install
```

## Execução

### 1. Exemplo Completo
```bash
# Compila o TypeScript
npm run build

# Executa a demonstração completa
npm start
```

### 2. Exemplo Simples
```bash
# Executa exemplo básico diretamente
npx ts-node src/exemplo-simples.ts
```

### 3. Testes de Extensibilidade
```bash
# Executa testes de extensibilidade
npx ts-node src/tests/extensibility.test.ts
```

### 4. Modo Desenvolvimento
```bash
# Executa sem compilar (usando ts-node)
npm run dev
```

## Saída Esperada

### Exemplo Completo
```
=== LOJA VIRTUAL COM MÚLTIPLOS MÉTODOS DE PAGAMENTO ===

Cliente registrado: João Silva

Produtos disponíveis:
  - Smartphone Galaxy S23: R$ 2999.99 (Estoque: 10)
  - Notebook Dell Inspiron: R$ 2499.99 (Estoque: 5)
  - Fone de Ouvido Bluetooth: R$ 299.99 (Estoque: 20)
  - Camiseta Básica: R$ 49.99 (Estoque: 50)

Métodos de pagamento disponíveis:
  - Cartão de Crédito: Pagamento seguro com cartão de crédito
  - Pix: Pagamento instantâneo via Pix
  - Boleto Bancário: Pagamento via boleto bancário

=== PROCESSANDO PAGAMENTO COM CREDIT_CARD ===
Pedido criado: ORD_xxx
Status do pagamento: approved
Mensagem: Pagamento com cartão de crédito aprovado

=== PROCESSANDO PAGAMENTO COM PIX ===
Pedido criado: ORD_xxx
Status do pagamento: approved
Mensagem: Pagamento com Pix aprovado

=== PROCESSANDO PAGAMENTO COM BOLETO ===
Pedido criado: ORD_xxx
Status do pagamento: pending
Mensagem: Boleto gerado com sucesso
Código do boleto: 00000000000000000000000000000683058813312143
Data de vencimento: 30/10/2025

=== ESTATÍSTICAS FINAIS ===
Total de pedidos: 3
Pedidos pagos: 2
Pedidos cancelados: 1

Demonstração concluída!
```

## Estrutura de Arquivos

```
virtual-store/
├── src/
│   ├── interfaces/          # Interfaces e tipos
│   ├── strategies/          # Implementações Strategy
│   ├── factories/           # Factory Method
│   ├── models/              # Modelos de dados
│   ├── store/               # Classe principal
│   ├── tests/               # Testes e exemplos
│   ├── index.ts             # Exemplo completo
│   └── exemplo-simples.ts   # Exemplo básico
├── dist/                    # Código compilado
├── package.json
├── tsconfig.json
├── README.md
└── ARCHITECTURE.md
```

## Comandos Disponíveis

- `npm run build` - Compila o TypeScript
- `npm start` - Executa o exemplo completo
- `npm run dev` - Executa em modo desenvolvimento
- `npm test` - Executa testes (quando configurado)

## Troubleshooting

### Erro: "tsc: command not found"
```bash
npm install
```

### Erro: "Cannot find module"
```bash
npm install
npm run build
```

### Erro de tipos TypeScript
```bash
npm install @types/node
```

## Próximos Passos

1. **Adicionar novos métodos de pagamento** seguindo o padrão Strategy
2. **Implementar persistência** com banco de dados
3. **Adicionar testes unitários** com Jest
4. **Implementar API REST** com Express
5. **Adicionar interface web** com React/Vue
6. **Implementar autenticação** de usuários
7. **Adicionar logs** e monitoramento
8. **Implementar cache** para melhor performance
