# Otávio Renan | Técnico de Informática e Programador

Landing page profissional para divulgação de serviços de informática, suporte técnico, montagem de computadores, redes e desenvolvimento de sistemas.

## Visão geral

O site apresenta os principais serviços, diferenciais profissionais, perguntas frequentes e um formulário de orçamento integrado ao WhatsApp. Os projetos selecionados são adicionados automaticamente à mensagem enviada ao cliente.

## Recursos

- Layout moderno, responsivo e acessível
- Menu adaptado para dispositivos móveis
- Catálogo de serviços gerado por JavaScript
- Formulário de orçamento com preenchimento automático
- Integração direta com WhatsApp Web
- Atendimento residencial, empresarial e remoto
- Configuração simples de número e mensagem padrão
- Compatível com GitHub Pages, Vercel e Netlify

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- WhatsApp Web
- Vercel

## Estrutura do projeto

```text
.
├── index.html
├── vercel.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Executando localmente

Não há dependências ou processo de compilação.

1. Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
cd otavio-renan-tecnico
```

2. Abra o arquivo `index.html` diretamente no navegador ou utilize uma extensão de servidor local no VS Code.

## Personalização

### WhatsApp

Edite as constantes no início de `js/script.js`:

```javascript
const WHATSAPP = "5553997073648";
const MSG_PADRAO = "olá, gostaria de fazer um orçamento";
```

Use o formato internacional: DDI + DDD + número, sem espaços, símbolos ou hífen.

### Serviços

Os cartões e as opções do formulário são definidos pela constante `SERVICOS`, também em `js/script.js`.

### Cores e estilos

As principais cores estão configuradas por meio de variáveis CSS no início de `css/style.css`:

```css
:root {
  --bg: #0b1220;
  --card: #111c30;
  --text: #e8eef8;
  --muted: #a9b7cc;
  --accent: #22c55e;
  --accent2: #38bdf8;
}
```

## Implantação

### Vercel

O projeto inclui o arquivo `vercel.json` e pode ser publicado diretamente pela Vercel:

1. Importar o repositório na Vercel.
2. Manter o diretório raiz como diretório do projeto.
3. Utilizar a configuração padrão para arquivos estáticos.
4. Concluir a implantação.

### GitHub Pages

1. Acesse **Settings** do repositório.
2. Entre em **Pages**.
3. Em **Build and deployment**, selecione a branch principal.
4. Configure a raiz do repositório como diretório de publicação.

## SEO e metadados

O `index.html` contém título, descrição, idioma e configuração de viewport. Antes da publicação em domínio próprio, recomenda-se adicionar:

- URL canônica
- Open Graph para compartilhamentos sociais
- Twitter Cards
- Favicon
- Dados estruturados
- Imagem de pré-visualização

## Licença

Este projeto não possui uma licença definida. Entre em contato com o proprietário antes de reutilizar o código ou o conteúdo em outros projetos.
