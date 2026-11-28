# INVEST — Personal Investment Tracker

Primeira versão local da interface, em React, TypeScript e Vite. Os montantes, gráficos e posições são **dados fictícios**. Não existem autenticação, base de dados, cotações reais ou integração com serviços externos nesta fase.

## Começar

Requer Node.js 20.19+ ou 22.12+ e npm.

```bash
npm install
npm run dev
```

Para abrir no iPhone, liga o computador e o iPhone à mesma rede Wi-Fi e abre `Iniciar INVEST.cmd`. Esse ficheiro compila a app e serve a versão otimizada. Mantém a janela aberta e usa o endereço `Network` mostrado no terminal. Se o Windows pedir autorização de acesso à rede privada para o Node.js, permite-a. A aplicação pode ser adicionada ao ecrã principal pelo menu Partilhar do Safari; para instalação PWA completa em iPhone, é necessário servir por HTTPS, normalmente após publicação.

## Verificação

```bash
npm run lint
npm run test
npm run build
```

## Publicação da demonstração no GitHub Pages

O workflow `.github/workflows/pages.yml` publica o build quando há um push para `main`, depois de passar lint, testes e build. Ativa **Settings → Pages → Build and deployment → GitHub Actions** no repositório. O `base` da aplicação é calculado a partir do nome real do repositório. A navegação usa URLs com `#`, para que os quatro ecrãs funcionem ao atualizar a página no GitHub Pages.

**A página publicada é acessível a qualquer pessoa que tenha o URL**, mesmo se o repositório for privado. Esta versão contém apenas dados fictícios. Não introduzir dados financeiros reais antes de implementar autenticação e Row Level Security no backend.

## Estado

- **Fase 1:** quatro ecrãs navegáveis, carteira demonstrativa, filtros de período e de classe, ocultação de valores, temas e layout responsivo.
- **Fase 2:** transações, posições calculadas, contas e registo manual.
- **Fase 3:** Supabase, autenticação, políticas RLS e persistência.
- **Fase 4:** cotações, câmbio e histórico real.
- **Fase 5:** notícias reais, alertas e exportação.
- **Fase 6:** testes no Safari, segurança e publicação.

O gráfico e as percentagens desta versão são apenas ilustrativos. Os botões de adicionar investimentos e notificações anunciam funções futuras e não gravam dados. `src/demo.ts` contém os dados de demonstração. Nenhum valor financeiro real é guardado.
