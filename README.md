# Podcast Manager

Este é um projeto Node.js para um aplicativo de podcasts, desenvolvido em TypeScript, que expõe uma API para listar e filtrar episódios de podcasts.

## Sumário
- [Descrição](#descrição)
- [Funcionalidades](#funcionalidades)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Execução](#execução)
- [Rotas da API](#rotas-da-api)
- [Modelos de Dados](#modelos-de-dados)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Licença](#licença)

## Descrição
Este projeto implementa uma API RESTful para gerenciamento e consulta de episódios de podcasts. Permite listar todos os episódios e filtrar episódios por parâmetros de busca.

## Funcionalidades
- Listar todos os episódios de podcasts
- Filtrar episódios por parâmetros de busca (ex: nome, tema)

## Estrutura do Projeto
```
projeto-app-podcasts/
├── docs/                  # Documentação do projeto
├── src/
│   ├── app.ts             # Configuração principal do app
│   ├── server.ts          # Inicialização do servidor HTTP
│   ├── controllers/       # Controllers da API
│   ├── model/             # Modelos de dados
│   ├── repository/        # Repositório e fonte de dados
│   ├── routes/            # Definição das rotas
│   ├── services/          # Lógica de negócio
│   └── utils/             # Utilitários
├── package.json           # Dependências e scripts
├── tsconfig.json          # Configuração do TypeScript
└── .env                   # Variáveis de ambiente
```

## Instalação
1. Clone o repositório:
   ```bash
   git clone https://github.com/felipeluisfs/podcast-manager-node-typescript-no-frameworks
   cd projeto-app-podcasts
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```

## Execução
- Para rodar em modo desenvolvimento:
  ```bash
  npm run dev
  ```
- Para rodar em modo watch (auto-reload):
  ```bash
  npm run watch
  ```
- Para gerar build de produção:
  ```bash
  npm run dist
  ```

A aplicação será iniciada na porta definida no arquivo `.env` (padrão: 3333).

## Rotas da API
- `GET /api/list` — Lista todos os episódios de podcasts
- `GET /api/episode?p=<param>` — Filtra episódios pelo parâmetro informado (ex: nome, tema)

## Modelos de Dados
Os modelos de dados estão definidos em `src/model/`. O repositório de episódios está em `src/repository/podcasts.json`.

## Scripts Disponíveis
- `npm run dev` — Executa o servidor em modo desenvolvimento
- `npm run watch` — Executa o servidor com auto-reload
- `npm run dist` — Gera build de produção
- `npm run start:dist` — Executa build de produção

## Tecnologias Utilizadas
- Node.js
- TypeScript
- HTTP nativo (sem frameworks)
- TSX (execução de TS)
- TSUP (build)

## Licença
Este projeto está licenciado sob a licença ISC.
