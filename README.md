# Site institucional — F.M. Transportes de Veículos

Primeira versão estática, responsiva e pronta para publicação.

## Estrutura

```text
fm-transportes-site/
├── index.html
├── css/styles.css
├── js/main.js
├── assets/
│   ├── brand/
│   │   ├── logo-fm.svg
│   │   └── logo-fm-white.svg
│   ├── icons/favicon.svg
│   └── images/
│       ├── hero-caminhao-fm.svg
│       └── og-fm-transportes.svg
├── manifest.webmanifest
├── robots.txt
├── sitemap.xml
└── README.md
```

## Como abrir

1. Copie a pasta para `D:\Desktop\GERAL 2026\FM TRANSPORTES\fm-transportes-site`.
2. Abra `index.html` com dois cliques para uma conferência rápida.
3. Para testar como servidor local, abra o terminal dentro da pasta e execute:

```powershell
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Publicação

O projeto não exige instalação, build ou dependências. Publique todo o conteúdo da pasta na raiz do domínio.

## Formulário

O formulário valida os dados no navegador e abre uma mensagem estruturada no WhatsApp `(62) 98219-0265`. Nenhum dado é armazenado localmente ou enviado a um backend.

## Substituição dos assets oficiais

Os arquivos vetoriais incluídos funcionam como fallback completo da primeira versão. Quando os arquivos finais aprovados estiverem disponíveis, substitua mantendo os mesmos nomes:

- `assets/brand/logo-fm.svg`
- `assets/brand/logo-fm-white.svg`
- `assets/images/hero-caminhao-fm.svg`
- `assets/images/og-fm-transportes.svg`

O layout não precisará ser alterado.

## Tracking preparado

Os cliques e o envio do formulário alimentam `window.dataLayer`, deixando o projeto pronto para Google Tag Manager. Eventos disponíveis:

- `site_interaction`
- `quote_form_submit`
- `faq_open`

## Checklist técnico concluído

- HTML semântico e H1 único
- Responsividade desktop, tablet e celular
- Navegação móvel acessível
- CTA acima da dobra e CTA final
- Cotação funcional via WhatsApp
- SEO básico, Open Graph, Schema.org, robots e sitemap
- Estados de foco e mensagens de validação
- Compatibilidade com `prefers-reduced-motion`
- Assets locais, sem dependências externas
