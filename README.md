# Oráculo da Nayô

Site de Nayara Oliveira (Nayô): tarô online, alinhamento energético, magia autoral, Mentoria Raízes e o clube Oráculo da Consciência.

Site estático em HTML, CSS e JavaScript puro, sem dependências nem etapa de build. Funciona direto no GitHub Pages.

## Estrutura

```
index.html              página única, com todo o conteúdo em HTML (bom para o Google)
404.html                página de erro
robots.txt              libera a indexação e aponta o sitemap
sitemap.xml             mapa do site para o Google
site.webmanifest        nome, cores e ícones quando salvo na tela inicial do celular
assets/
  css/style.css         todo o visual, do celular para o computador
  js/main.js            abas, moedas, carta do dia, menu e botão do WhatsApp
  fonts/                Fraunces e Nunito Sans (só o necessário para português)
  img/                  foto, depoimentos, cartas, ícones e imagem de compartilhamento
```

## Como editar

- **Preços:** em `assets/js/main.js`, no bloco `PRECOS`. Os valores em real também aparecem escritos no `index.html` (para o Google ler) e nos dados estruturados no topo do `index.html`.
- **WhatsApp:** o número está nos links `https://wa.me/5513997825213`. Para trocar, use localizar e substituir.
- **Cartas do dia:** no bloco `CARTAS` em `assets/js/main.js`. As imagens ficam em `assets/img/cartas/`.
- **Depoimentos:** imagens em `assets/img/depoimentos/`. Mantenha o texto do depoimento no `alt` de cada imagem.

## Publicar

**Vercel:** importe o repositório, Configuração de aplicação **Other**, diretório raiz `./`, sem comando de build. Cada push na branch de produção atualiza o site.

**GitHub Pages:** Settings › Pages › Deploy from a branch › `(root)`. Nesse caso troque o endereço do site pelos do GitHub Pages (veja abaixo).

## Se mudar para um domínio próprio

Troque `https://oraculo-da-nayo.vercel.app/` pelo novo endereço em `index.html` (canonical, Open Graph e dados estruturados), `robots.txt` e `sitemap.xml`. No `404.html`, troque `/oraculo-da-nayo/` por `/`.

## Para o Google encontrar o site

1. Entre no [Google Search Console](https://search.google.com/search-console), adicione o endereço do site e confirme a propriedade (a forma mais simples é colar a meta `google-site-verification` no `<head>` do `index.html`, já existe um espaço comentado para isso).
2. Em **Sitemaps**, envie `sitemap.xml`.
3. Em **Inspeção de URL**, peça a indexação da página inicial.
4. Coloque o link do site na bio do Instagram e no WhatsApp Business.
