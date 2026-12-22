# Oráculo da Nayô

Site de Nayara Oliveira (Nayô): tarô online, trabalhos energéticos, Mentoria Raízes, e-books e o clube Oráculo da Consciência.

HTML, CSS e JavaScript puros, sem dependências nem etapa de build.

## Estrutura

```
index.html              a página inteira (o visual de cada bloco está nos estilos em linha)
404.html                página de erro
robots.txt, sitemap.xml indexação no Google
site.webmanifest        nome, cores e ícones no celular
vercel.json             cache das imagens e cabeçalhos de segurança na Vercel
assets/
  css/style.css         fontes, ajustes de celular e estados de abrir/fechar
  js/main.js            menu, cartas que abrem os atendimentos, moedas, depoimentos, carta do dia
  fonts/                Fraunces e Nunito Sans (só o necessário para português)
  img/                  foto, guia, depoimentos, ícones e imagem de compartilhamento
```

## Como editar

- **Preços:** bloco `PRECOS` em `assets/js/main.js`. Os valores em real também estão escritos no `index.html` (o Google lê esses) e nos dados estruturados do `<head>`.
- **Links da Hotmart:** procure por `pay.hotmart.com` no `index.html`. O guia "Valide sua vida dos sonhos" já aponta para https://pay.hotmart.com/U108941999A. O e-book do salto quântico ainda abre o WhatsApp: quando tiver o link, troque o endereço do botão "Pedir pelo WhatsApp" e o texto para "Ver na Hotmart".
- **WhatsApp:** os links usam `https://wa.me/5513997825213`. Para trocar o número, use localizar e substituir.
- **Carta do dia:** bloco `CARTAS` em `assets/js/main.js`.

## Publicar na Vercel

Importe o repositório, Configuração de aplicação **Other**, diretório raiz `./`, sem comando de build. Cada push na branch de produção atualiza o site.

## Domínio próprio

Troque `https://oraculo-da-nayo.vercel.app/` pelo novo endereço em `index.html`, `robots.txt` e `sitemap.xml` (localizar e substituir).

## Para o Google encontrar o site

1. No [Google Search Console](https://search.google.com/search-console), adicione o endereço e confirme a propriedade (há um espaço comentado no `<head>` para a meta `google-site-verification`).
2. Em **Sitemaps**, envie `sitemap.xml`.
3. Em **Inspeção de URL**, peça a indexação da página inicial.
4. Coloque o link do site na bio do Instagram, no WhatsApp Business e na página de vendas da Hotmart.
