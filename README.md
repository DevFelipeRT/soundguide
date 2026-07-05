# SoundGuide

SoundGuide é um site responsivo e orientado a conteúdo sobre fones de ouvido: um portal informativo com guias de compra, reviews de produtos, recomendações e um canal de contato.

O projeto é uma SPA frontend-only — sem backend, autenticação ou banco de dados. Todo o conteúdo é renderizado dinamicamente a partir de dados locais, simulando o consumo de uma API externa. É também um exercício acadêmico, desenvolvido para atender aos requisitos de HTML, CSS, JavaScript e jQuery mantendo a organização de um produto frontend real.

Para o detalhamento completo do produto, veja [PRODUCT.md](PRODUCT.md) (motivação, domínio, páginas, requisitos funcionais e não funcionais) e [ARCHITECTURE.md](ARCHITECTURE.md) (stack, estrutura de pastas, regras de dependência, dados, roteamento, validação de formulário e SEO).

## Funcionalidades

- **Home** — apresenta a proposta do site e destaca conteúdo (fones e categorias em destaque, chamadas para os guias).
- **Headphones** — catálogo de fones em cards interativos, com filtro por tipo e ordenação por tipo/preço/avaliação, e visualização detalhada da review completa.
- **Guides** — catálogo de guias educativos com busca por palavra-chave no título, e um FAQ em acordeão.
- **Guide article** — leitura de um guia individual, com URL amigável e conteúdo renderizado bloco a bloco.
- **Contact** — formulário de contato com validação client-side, mensagens de erro por campo e feedback de sucesso (envio simulado).
- **Internacionalização** — conteúdo completo em inglês e português, com seletor de idioma persistente.

## Stack

React + Vite, Tailwind CSS, shadcn/ui, React Router, i18next, e jQuery usado pontualmente em efeitos visuais pós-validação do formulário e navegação do artigo. Detalhes e justificativas em [ARCHITECTURE.md](ARCHITECTURE.md).

## Estrutura do projeto

```
src/
  app/          Application shell: rotas, menu, layouts, páginas
  lib/          Utilitários e helpers compartilhados
  hooks/        Hooks React compartilhados
  components/   UI genérica: primitivos shadcn/ui e componentes visuais
  features/     Lógica principal do produto, uma pasta por feature
    headphones/
    guides/
docs/           Documentação por feature (data, lógica, UI, integração)
```

A documentação detalhada de cada feature está em `docs/<feature>/` (`DATA.md`, `LOGIC.md`, `UI.md`, `INTEGRATION.md`).

## Como rodar

```bash
npm install
npm run dev
```

Outros scripts disponíveis:

```bash
npm run build     # gera o build estático de produção
npm run preview   # serve o build gerado localmente
npm run lint      # roda o ESLint
```

## Deploy

O artefato de produção é um build estático gerado pelo Vite (`npm run build`), pronto para publicação em hospedagem compartilhada. Como o roteamento é feito pelo React Router no cliente, o servidor precisa de um fallback para o arquivo de entrada da aplicação ao servir rotas internas diretamente (ver seção 6 de [ARCHITECTURE.md](ARCHITECTURE.md) e `public/.htaccess`).
