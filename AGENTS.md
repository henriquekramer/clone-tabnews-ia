# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) feito para o curso [curso.dev](https://curso.dev), construído com a ajuda de agentes de IA.

## Stack

- Next.js (App Router)
- React
- JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm test`: faz o build de produção, sobe o servidor numa porta livre, roda os testes do Vitest (`tests/`) e desliga o servidor no fim
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier

## Subagents

Definidos em `.claude/agents/`:

- `test-runner`: roda `npm test` e devolve só o resumo das falhas. Use antes de commitar ou abrir PR.
- `code-reviewer`: revisa as mudanças da branch (somente leitura) e devolve achados com arquivo e linha. Passe a base e o objetivo da mudança, não a sua opinião sobre o código.

## Convenções

- Idioma do conteúdo e da comunicação: português (pt-BR).
- Hook de pre-commit (Husky + lint-staged): roda `eslint --fix` e `prettier --write` nos arquivos em stage. Erros de lint, warnings do ESLint ou arquivos que o Prettier não consegue parsear bloqueiam o commit. Configuração em `.husky/pre-commit` e `.lintstagedrc.json`.
