# Clone TabNews IA Constitution

## Core Principles

### I. Fidelidade ao TabNews

O projeto é um clone do [TabNews](https://tabnews.com.br) feito para o [curso.dev](https://curso.dev).

- Cada funcionalidade MUST ter como referência o comportamento observável do TabNews (rotas, regras
  de negócio, mensagens e fluxos). Desvios intencionais MUST ser registrados na spec da
  funcionalidade, com o motivo.
- Todo texto visível ao usuário, mensagens de erro e conteúdo MUST estar em português (pt-BR).
- Funcionalidades que não existem no TabNews MUST NOT ser adicionadas sem justificativa na spec.

**Racional**: o objetivo é aprender reproduzindo um produto real; a referência externa evita
discussões de escopo e dá um critério objetivo de "pronto".

### II. Testes contra o build de produção

- Toda mudança de comportamento (página, rota de API, regra de negócio) MUST vir acompanhada de
  testes automatizados no Vitest, em `tests/`, que a exercitem pela interface pública (requisições
  HTTP ao servidor).
- Os testes MUST rodar contra o build de produção (`next build` + `next start` numa porta livre),
  como faz `npm test`; MUST NOT depender do servidor de desenvolvimento nem de porta fixa.
- Testes MUST verificar o resultado observável (status HTTP, conteúdo, efeitos persistidos), não
  detalhes internos de implementação.
- Correções de bug SHOULD começar por um teste que reproduz a falha.
- Os testes MUST ser deterministas e encerrar todos os processos que iniciarem, mesmo em caso de falha.

**Racional**: testar o artefato que vai para produção pega erros que só aparecem no build
(pré-renderização, revalidação, imports dinâmicos) e mantém os testes válidos durante refatorações.

### III. Qualidade automatizada como portão

- O código MUST passar no ESLint sem erros e sem warnings (`--max-warnings=0`) e estar formatado
  pelo Prettier.
- O hook de pre-commit (Husky + lint-staged) MUST permanecer ativo; MUST NOT ser contornado
  (por exemplo, com `--no-verify`).
- Todo pull request MUST passar nos workflows de CI (Linting e Testes) antes do merge.
- Regras de lint MUST NOT ser desativadas pontualmente (`eslint-disable`) sem comentário que
  explique o motivo.

**Racional**: portões automáticos mantêm a qualidade constante, sobretudo quando boa parte do
código é escrita por agentes de IA.

### IV. Simplicidade e stack enxuta

- A stack é Next.js (App Router), React e JavaScript. TypeScript MUST NOT ser introduzido sem
  emenda a esta constituição.
- Cada mudança MUST resolver o problema descrito na spec com o mínimo de código e de abstração
  necessários (YAGNI). Abstrações MUST surgir de necessidade concreta, não de previsão.
- Novas dependências MUST ser justificadas no plano da funcionalidade (por que o recurso nativo da
  plataforma ou do Next.js não basta).
- Complexidade adicional MUST ser justificada na seção de rastreamento de complexidade do plano.

**Racional**: um projeto de curso precisa continuar legível para quem estuda; cada camada a mais
custa compreensão.

### V. Desempenho por padrão

- Páginas MUST preferir renderização no servidor ou estática (com revalidação quando o conteúdo
  muda) a buscar dados no cliente.
- Código de cliente MUST ficar restrito ao que precisa de interatividade; bibliotecas pesadas e
  não essenciais à primeira renderização SHOULD ser carregadas sob demanda.
- Componentes MUST NOT provocar re-renderizações evitáveis (por exemplo, `setState` síncrono dentro
  de efeitos).

**Racional**: o TabNews é um site de leitura; tempo de carregamento é parte da experiência que
está sendo reproduzida.

## Restrições de Stack e Idioma

- Runtime: Node.js LTS (o mesmo usado no CI); dependências instaladas com `npm ci` a partir do
  `package-lock.json`, que MUST ser versionado junto com qualquer mudança em `package.json`.
- Framework: Next.js com App Router (diretório `app/`). O Pages Router MUST NOT ser usado.
- Testes: Vitest, com o setup global em `tests/global-setup.mjs`.
- Qualidade: ESLint (`eslint-config-next` + `eslint-config-prettier`) e Prettier.
- Idioma: código pode usar identificadores em inglês, mas comentários, documentação, specs, planos,
  mensagens de commit, descrições de PR e textos de interface MUST estar em pt-BR.
- Segredos MUST NOT ser commitados; configuração sensível MUST vir de variáveis de ambiente.

## Fluxo de Desenvolvimento

- Mudanças na `main` MUST entrar por pull request a partir de uma branch nomeada
  `<tipo>/<descricao-curta>` (por exemplo, `feat/cadastro`, `ci/testes`).
- Commits MUST seguir Conventional Commits em pt-BR (`feat:`, `fix:`, `perf:`, `test:`, `docs:`,
  `ci:`, `chore:`, `style:`, `refactor:`), um assunto por commit.
- Funcionalidades novas SHOULD seguir o fluxo do Spec Kit: `/speckit-specify` → `/speckit-clarify`
  (quando houver ambiguidade) → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`.
- O plano de cada funcionalidade MUST passar pelo "Constitution Check" antes da implementação;
  violações MUST ser justificadas ou corrigidas.
- Mudanças em comandos, convenções ou ferramentas MUST ser refletidas no `AGENTS.md`.
- Antes de abrir o PR, `npm run lint`, `npm run format:check` e `npm test` MUST passar localmente.

## Governance

- Esta constituição prevalece sobre outras práticas do projeto. O `AGENTS.md` é o guia operacional
  do dia a dia e MUST NOT contradizê-la; em caso de conflito, vale a constituição até que um dos
  dois seja corrigido.
- Emendas MUST ser feitas por pull request que altere `.specify/memory/constitution.md` (via
  `/speckit-constitution`), com a justificativa da mudança e, se ela invalidar código existente,
  o plano de migração.
- Versionamento semântico da constituição:
  - MAJOR: remoção ou redefinição incompatível de princípio ou regra de governança.
  - MINOR: novo princípio ou seção, ou ampliação material de orientação existente.
  - PATCH: esclarecimentos, redação e correções sem mudança de significado.
- Revisões de PR MUST verificar a conformidade com estes princípios; desvios aceitos MUST ser
  registrados no plano da funcionalidade correspondente.

**Version**: 1.0.0 | **Ratified**: 2026-12-08 | **Last Amended**: 2026-12-08
