# Capítulo 1 — Expedição Bem-Estar

## Publicado

**https://fernandopassoni.github.io/aula-capitulo-01-6ano/**

Repositório: https://github.com/fernandopassoni/aula-capitulo-01-6ano

Site estático da aula interativa **Capítulo 1 — A importância da alimentação para uma boa saúde**, com versão mobile-first, podcast, Phaser, imagens do livro e área do professor. Funciona offline quando baixado; nesta publicação, o GitHub Pages entrega os arquivos do site.

## O que o site contém

- 5 paradas e 5 selos, 500 XP no total, sem ranking ou cronômetro;
- jogo Phaser da Feira da variedade com tabuleiro mobile e versão em botões;
- podcast de 4 min 44 s no botão ao lado de **Professor(a)**, com transcrição e nota de curadoria;
- título do capítulo em destaque no topo da aula e transições com GSAP;
- área do professor com BNCC, plano de aula, rubrica, gabarito e curadoria;
- imagens do livro extraídas do PDF e creditadas em `CREDITOS.md`.

A página foi testada em celular e computador, sem rede, e usa caminhos relativos para funcionar também em subpasta do GitHub Pages.

## Como atualizar o site

Edite os arquivos desta pasta e envie o commit:

```bash
git add -A
git commit -m "Atualizar aula"
git push
```

O GitHub Pages refaz o deploy automaticamente a cada push na branch `main` (leva cerca de um minuto). A configuração usada é **Settings → Pages → Deploy from a branch → main → / (root)**. O arquivo `.nojekyll` evita que o GitHub processe o site como um tema Jekyll.

Se for necessário recriar a publicação do zero: crie um repositório público vazio, adicione o remoto, envie a branch `main` e ative o Pages nessa mesma configuração. O GitHub CLI pode fazer isso com `gh auth login`, `gh repo create ... --public --source=. --remote=origin --push` e `gh api --method POST repos/USUARIO/REPOSITORIO/pages -f 'source[branch]=main' -f 'source[path]=/'`.

## Observação

Esta é uma hospedagem estática pública: qualquer pessoa com a URL pode abrir a aula. O progresso de cada estudante fica apenas no `localStorage` do navegador do próprio dispositivo. Para remover a publicação, exclua o repositório ou desative o Pages nas configurações.
