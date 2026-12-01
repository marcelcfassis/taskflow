# Roteiro Evolutivo de Engenharia Full Stack TypeScript (React + Node.js + PostgreSQL)

> **Propósito deste Documento:** Este arquivo é o mapa técnico exclusivo do projeto prático. Os conceitos teóricos (System Design, HTTP, SQL, arquitetura, CI/CD) serão estudados em sessões curtas no chat; aqui está a **evolução progressiva de um único sistema real** que cresce em complexidade conforme você domina cada camada — sem criar 50 projetos descartáveis e sem jogar tudo num `app.ts` gigante.
>
> **Regra de Qualidade desde o Dia 1:** Mesmo no estágio mais simples, o código nasce com organização moderna: separação real de camadas no back-end (`routes → controllers → services → repositories`), validação de entrada, tipagem estrita em TypeScript (`strict: true`) e componentização limpa no React (Tailwind CSS).

---

## Visão do Projeto Evolutivo: **TaskFlow → LaunchOps** (De um Gestor de Entregas Simples a uma Plataforma de Operações)

Em vez de fazer um "To-Do List" isolado que morre na primeira semana, vamos construir **um único sistema que evolui em 5 Estágios (Sprints)**. Ele começa extremamente simples — um registro de tarefas/entregas com status — e vai ganhando músculos reais de banco de dados, regras de negócio, métricas e resiliência até virar um sistema completo de gestão de operações e campanhas.

```
[Estágio 1: Núcleo Simples]  ──▶  [Estágio 2: Relacionamentos & SQL]  ──▶  [Estágio 3: Regras & Fluxo]
        (1 Tabela)                     (1:N, JOIN, Filtros)               (Transições, Validações)
                                                                                     │
[Estágio 5: Produção & CI]   ◀──  [Estágio 4: Métricas & Escala]    ◀────────────────┘
 (Testes, Logs, Rate Limit)        (Agregações, Índices, Cache)
```

---

## Arquitetura Padrão do Projeto (Mantida em Todos os Estágios)

Você nunca vai escrever regra de negócio nem query SQL dentro do `app.ts` ou dentro de uma rota. Desde o Estágio 1, o repositório segue este esqueleto:

```text
/meu-projeto
├── docker-compose.yml          # PostgreSQL isolado e reproduzível
├── PROJETO.md                  # Este roteiro de evolução
├── /api                        # Back-end (Node.js + TypeScript)
│   ├── tsconfig.json           # strict: true
│   └── src/
│       ├── app.ts              # Apenas configuração do servidor, plugins e registro de rotas
│       ├── server.ts           # Apenas inicialização da porta e conexão
│       ├── routes/             # Definição de URLs e métodos HTTP
│       ├── controllers/        # Lê req (params/body/query), chama Service, devolve status HTTP
│       ├── services/           # Regras de negócio puras (não conhece HTTP nem req/res)
│       ├── repositories/       # Acesso exclusivo ao banco de dados (SQL / ORM)
│       ├── schemas/            # Validação de entrada com Zod + inferência de tipos (z.infer)
│       ├── types/              # Interfaces e tipos de domínio compartilhados
│       └── errors/             # Erros customizados + tratamento global de exceções
└── /web                        # Front-end (React + TypeScript + Vite + Tailwind)
    └── src/
        ├── api/                # Cliente HTTP tipado e chamadas para a API
        ├── hooks/              # Hooks de dados (TanStack Query: useQuery / useMutation)
        ├── components/         # Componentes pequenos, reutilizáveis e bem tipados
        ├── pages/              # Composição das telas
        └── types/              # Contratos de dados recebidos e enviados para a API
```

---

## Como Construir Cada Estágio (Fatias Verticais)

As seções de cada estágio estão listadas por camada (Banco, Back-end, Front-end) só para organizar o conteúdo. **Na prática, não construa uma camada inteira antes de outra.** Construa uma funcionalidade ponta a ponta (migration → repository → service → controller → rota → schema Zod → hook React → componente), testando-a na tela antes de passar para a próxima. Cada fatia vira um PR pequeno e revisável.

Fatias planejadas:
* **Antes do Estágio 5:** fatia de **autenticação** (login, middleware que protege rotas, rota protegida no front) e fatia de **deploy** (variáveis de ambiente e segredos, subir back e banco em um serviço real).

---

## Estágio 1 — O Núcleo Limpo (Uma Entidade, Arquitetura Completa)
**Meta:** Fazer o básico funcionar de ponta a ponta **do jeito certo**, interiorizando como cada camada conversa sem misturar responsabilidades.

* **O que o sistema faz:** Cria, lista, atualiza status (`todo` | `doing` | `done`) e exclui itens de entrega (*Tasks/Deliverables*).
* **Banco de Dados (PostgreSQL):**
  * Tabela `deliverables`: `id` (UUID/Serial), `title` (varchar), `description` (text nullable), `status` (varchar), `created_at` (timestamp), `updated_at` (timestamp).
  * Escrever e rodar a primeira migration limpa.
* **Back-end (Node + TS):**
  * Montar toda a espinha dorsal (`routes → controllers → services → repositories`).
  * Validar o payload de criação/edição com **Zod** e derivar o DTO com `z.infer`.
  * Implementar handler global de erros (retornando `400` para validação, `404` para item inexistente, `500` para falha inesperada).
* **Front-end (React + TS + Tailwind):**
  * Quebrar a tela em componentes claros: `DeliverableForm`, `DeliverableList`, `DeliverableCard`, `StatusBadge`.
  * Buscar e mutar dados com **TanStack Query** (invalidando a lista automaticamente ao criar ou mudar status, sem `useEffect` para fetch).
* **Critério para avançar ao Estágio 2:** Você consegue explicar sem hesitar o papel exato de `Controller`, `Service` e `Repository` e sabe rastrear um dado saindo do formulário React até a linha gravada no Postgres.

---

## Estágio 2 — Relacionamentos & Consultas Reais (De 1 Tabela para Sistema Relacional)
**Meta:** Sair do CRUD plano de uma tabela e dominar chaves estrangeiras, `1:N`, filtros e ordenação no banco.

* **O que o sistema ganha:** As entregas agora pertencem a **Projetos / Campanhas** (`Projects`), têm **Tags/Canais** e filtros na tela.
* **Banco de Dados (PostgreSQL):**
  * Nova tabela `projects`: `id`, `name`, `status` (`active` | `archived`), `deadline`, `created_at`.
  * Alteração via **migration** na tabela `deliverables`: adicionar `project_id` (`FOREIGN KEY` referenciando `projects.id`), `priority` (`low` | `medium` | `high`) e `due_date`.
  * Praticar consultas SQL com `JOIN`, filtros combinados (`WHERE project_id = ... AND status = ...`) e paginação (`LIMIT` / `OFFSET` ou cursor).
* **Back-end (Node + TS):**
  * Endpoints aninhados ou filtráveis: `POST /projects`, `GET /projects`, `GET /projects/:id/deliverables`.
  * Regra de negócio no `Service`: não permitir criar ou mover entregas para um projeto que esteja `archived`.
* **Front-end (React + TS + Tailwind):**
  * Navegação com **React Router** (`/projects` e `/projects/:id`).
  * Barra de filtros por status e prioridade sincronizada com a URL (`useSearchParams`).
  * Componentes de formulário reutilizáveis e estados explícitos de carregamento/vazio/erro (`Discriminated Unions` no TS).
* **Critério para avançar ao Estágio 3:** Você escreve um `JOIN` e uma chave estrangeira entendendo integridade referencial, e usa `Omit`, `Pick` e `Partial` no TypeScript sem depender de `any`.

---

## Estágio 3 — Fluxo de Estado, Regras de Negócio & Integridade
**Meta:** Deixar o back-end inteligente — protegendo regras de domínio, histórico e operações repetidas.

* **O que o sistema ganha:** Máquina de estados nas entregas, histórico de atividades (*Audit Log*) e recebimento de eventos externos (ex.: webhook de conclusão ou clique/conversão) sem duplicidade.
* **Banco de Dados (PostgreSQL):**
  * Nova tabela `activity_logs`: registra toda mudança de status (`deliverable_id`, `from_status`, `to_status`, `changed_at`).
  * Nova tabela `webhook_events`: `id`, `idempotency_key` (`UNIQUE`), `event_type`, `payload` (JSONB), `processed_at`.
  * Uso de **Transações SQL (`BEGIN / COMMIT / ROLLBACK`)**: ao mudar o status de uma entrega, atualizar `deliverables` e inserir em `activity_logs` de forma atômica (ou grava os dois, ou não grava nenhum).
* **Back-end (Node + TS):**
  * Regra de transição no `Service`: bloquear saltos inválidos (ex.: uma entrega `done` não pode voltar direto para `todo` sem reabertura explícita).
  * Endpoint `POST /webhooks/events` com **idempotência**: se chegar o mesmo `idempotency_key` duas vezes por falha de rede, o sistema reconhece e não duplica o efeito.
* **Front-end (React + TS + Tailwind):**
  * Timeline/histórico de alterações dentro do detalhe da entrega.
  * Atualização otimista (*Optimistic Update*) ou feedback instantâneo ao mudar status no quadro/lista.
* **Critério para avançar ao Estágio 4:** Você entende por que transações garantem consistência e sabe explicar o que é idempotência e por que ela evita bugs graves em produção.

---

## Estágio 4 — Dados em Volume, Agregações & Performance de Banco
**Meta:** Pensar como pleno quando a base cresce — tirando cálculo pesado da memória do Node e otimizando leitura.

* **O que o sistema ganha:** Um **Dashboard Analítico** por projeto com totais, taxas de conclusão/conversão, itens atrasados e evolução por dia.
* **Banco de Dados (PostgreSQL):**
  * Criar script de *seed* para popular milhares de registros realistas no banco local.
  * Escrever queries analíticas direto no banco usando `COUNT`, `FILTER`, `GROUP BY` e `DATE_TRUNC` (nada de puxar 20 mil linhas para o Node e usar `.reduce()`).
  * Criar **índices compostos** (ex.: `(project_id, status, created_at)`) e usar `EXPLAIN ANALYZE` para ver na prática a diferença entre um *Seq Scan* lento e um *Index Scan* rápido.
* **Back-end (Node + TS):**
  * Endpoint `GET /projects/:id/dashboard` devolvendo DTO tipado com KPIs e série temporal.
  * Tipagem genérica padronizada para respostas da API (`ApiResponse<T>`, `PaginatedResponse<T>`).
* **Front-end (React + TS + Tailwind):**
  * Cards de KPI reutilizáveis (`MetricCard`), visualização de série temporal e seletor de período (`7d`, `30d`, `90d`).
* **Critério para avançar ao Estágio 5:** Você sabe ler um `EXPLAIN ANALYZE` básico, entende quando criar um índice e sabe explicar por que agregar no banco escala muito mais do que filtrar em memória.

---

## Estágio 5 — Blindagem, Testes Automatizados & Rotina de Entrega (CI/CD)
**Meta:** Fechar o ciclo de engenharia profissional com testes nas regras críticas, proteção da API e automação de verificação.

* **Back-end (Node + TS):**
  * **Testes de integração com Vitest:** testar contra um banco de teste as regras críticas (bloqueio de projeto arquivado, transição inválida de status, rollback de transação e idempotência de webhook).
  * **Rate Limiting & Logs estruturados:** limitar requisições abusivas em rotas sensíveis e registrar logs com contexto (`requestId`, rota, tempo de resposta).
* **Front-end (React + TS):**
  * Testes de comportamento em componentes críticos e revisão de acessibilidade/estados de erro.
* **Engenharia & CI/CD (GitHub Actions):**
  * Configurar um pipeline simples (`.github/workflows/ci.yml`) que roda automaticamente a cada `push`: `tsc --noEmit` (checagem de tipos), lint, build do front/back e suíte de testes.
  * Documentar no `README.md` a arquitetura em camadas, o modelo relacional e as decisões técnicas tomadas em cada estágio.
* **Critério de Conclusão:** Você tem um projeto real, moderno, limpo e testado no GitHub onde cada arquivo foi escrito por você e você domina a arquitetura de ponta a ponta para defender qualquer pergunta técnica em entrevista.
