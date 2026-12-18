# Pet Para Todos — Sistema de Adoção Responsável de Animais

Projeto universitário desenvolvido na UniNorte em 2025, voltado à adoção responsável de animais: cadastro de animais e ONGs, favoritos, adoções, chat entre adotantes e ONGs e sistema de compatibilidade (matching) entre perfil do adotante e do animal.

## Tecnologias

- **Backend:** Node.js com Express, arquitetura MVC (controllers, models, routes, services, middleware)
- **Banco de dados:** PostgreSQL (esquema em `database/schema.sql`)
- **Autenticação:** JWT e bcrypt
- **Infraestrutura:** Docker e Docker Compose
- **Frontend web e mobile:** React e React Native (partes do projeto original; ver observação abaixo)

## Estrutura

- `backend/` — API em Node.js/Express (rotas de animais, usuários, ONGs, adoções, favoritos, chat, matching e administração)
- `database/` — esquema do banco de dados
- `docs/` — documentação e diagramas (arquitetura, casos de uso, classes, entidade-relacionamento, sequência, chat e pontuação de compatibilidade)
- `docker-compose.yml` — ambiente de desenvolvimento com Docker

> **Observação:** esta cópia reúne backend, banco de dados e documentação. O frontend web e o aplicativo mobile do projeto original estão guardados em arquivos compactados grandes e ainda não foram incluídos aqui.

## Participação

Projeto acadêmico em equipe do curso de Ciência da Computação da UniNorte, com participação de Renysow da Silva Ferreira.
