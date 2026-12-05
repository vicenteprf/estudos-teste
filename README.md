# Estudos de Testes Automatizados

Repositório de prática de **testes automatizados em TypeScript**. Cada pasta é um projeto independente, com as próprias dependências, dedicado a uma ferramenta de testes.

## Estrutura

```
estudos-teste/
├── jest/            # Testes unitários com Jest + ts-jest
├── biome.json       # Lint e formatação (vale para todo o repositório)
├── package.json     # Biome e scripts de lint/format
└── .gitignore
```

> Em breve: pasta `vitest/` com os mesmos exercícios usando Vitest.

## Tecnologias

- [TypeScript](https://www.typescriptlang.org/)
- [Jest](https://jestjs.io/) + [ts-jest](https://kulshekhar.github.io/ts-jest/)
- [Biome](https://biomejs.dev/) para lint e formatação

## Como rodar

**Pré-requisito:** Node.js instalado.

```bash
# clonar o repositório
git clone https://github.com/vicenteprf/estudos-teste.git
cd estudos-teste

# instalar o Biome (raiz)
npm install

# instalar as dependências do projeto Jest
npm install --prefix jest
```

### Testes

```bash
npm test --prefix jest
```

### Lint e formatação

```bash
npm run check   # verifica o código
npm run fix     # aplica as correções seguras
```

## O que é praticado

### `jest/`

Funções de um pequeno domínio de tarefas (`createTask` e `countPending`) testadas com **10 testes unitários**:

| Função         | Cenários testados                                                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `createTask`   | caminho feliz, prioridade padrão, remoção de espaços com `trim`, erro com título curto, erro com título só de espaços, limite de 3 caracteres |
| `countPending` | todas pendentes, mistura de pendentes e concluídas, todas concluídas, lista vazia                                                             |

Conceitos aplicados:

- Estrutura com `describe` / `it` e padrão **AAA** (Arrange, Act, Assert)
- Diferença entre os matchers `toBe` e `toEqual`
- Teste de erros com `expect(() => fn()).toThrow()`
- **Casos de borda** e validação de que o teste realmente falha quando o código quebra
- Dados independentes para cada cenário de teste

## Próximos passos

- [ ] Mocks com `jest.fn()` e `jest.spyOn()`
- [ ] Mesmos exercícios com Vitest

## Autor

**Vicente Ramos**: [GitHub](https://github.com/vicenteprf) · [LinkedIn](https://linkedin.com/in/vicente-ramos-dev) · [Portfólio](https://vicenteprf.github.io/Portfolio)
