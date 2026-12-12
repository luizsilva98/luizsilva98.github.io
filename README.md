# Portfólio — Luiz Silva

Site pessoal de portfólio (Cientista de Dados · BI), feito em HTML, CSS e JavaScript puros e hospedado no GitHub Pages.

## Estrutura

| Arquivo      | O que tem                                              |
|--------------|--------------------------------------------------------|
| `index.html` | Todo o conteúdo (seções Sobre, Competências, etc.)     |
| `styles.css` | Visual: cores, fontes, layout e versão mobile          |
| `script.js`  | Menu mobile, abas do projeto, zoom das imagens e tempo de casa calculado automaticamente |

## Editar o conteúdo

- **Textos:** edite direto no `index.html`; cada seção está marcada com um comentário (`<!-- SOBRE -->`, `<!-- PROJETO -->`…).
- **Cores:** mude as variáveis no topo do `styles.css` (`--accent` é o azul principal).
- **Tempo de experiência:** é calculado sozinho a partir do atributo `data-since="AAAA-MM-DD"`.

## Pendências

- [ ] Atualizar o currículo. O botão "Baixar currículo" está oculto no topo do `index.html`: salve o PDF novo como `curriculo.pdf` nesta pasta e remova o comentário do botão.
- [ ] Atualizar o certificado do CCAA (Inglês). Hoje a imagem é uma foto antiga.
- [ ] Criar um projeto novo e reativar a seção **Projeto**. Ela está oculta com `hidden` no `index.html`.

## Ver localmente

```powershell
python -m http.server 5500
```

E abra http://localhost:5500.

## Publicar

Qualquer `git push` na branch `main` atualiza o site em alguns minutos
(GitHub Pages configurado para publicar a partir da raiz da `main`).
