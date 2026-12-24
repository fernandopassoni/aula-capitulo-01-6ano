# Capítulo 1 — Expedição Bem-Estar

Site estático da aula interativa **Capítulo 1 — A importância da alimentação para uma boa saúde**, com versão mobile-first, podcast, Rive, Phaser, imagens do livro e área do professor. Funciona offline quando baixado; nesta publicação, o GitHub Pages apenas entrega os arquivos do site.

## Publicar no GitHub Pages

O repositório já está inicializado e com o primeiro commit em `main`. Falta apenas enviá-lo para a sua conta do GitHub.

### Opção 1 — GitHub Desktop ou linha de comando (recomendada)

1. Crie um repositório **público e vazio** no GitHub, por exemplo com o nome `aula-capitulo-01-6ano`. Não marque a opção de adicionar README ou `.gitignore`.
2. Nesta pasta, conecte o repositório local ao seu (troque `SEU-USUARIO`):

   ```bash
   git remote add origin https://github.com/SEU-USUARIO/aula-capitulo-01-6ano.git
   git push -u origin main
   ```

3. No GitHub, abra **Settings → Pages**. Em **Build and deployment → Source**, escolha **Deploy from a branch**. Selecione a branch **main** e a pasta **/ (root)**. Clique em **Save**.
4. Em cerca de 1–3 minutos o endereço ficará disponível em:

   `https://SEU-USUARIO.github.io/aula-capitulo-01-6ano/`

   (O nome do repositório precisa ser exatamente o mesmo usado no link.)

Se preferir usar o GitHub CLI: autentique com `gh auth login`, crie o repositório com `gh repo create aula-capitulo-01-6ano --public --source=. --remote=origin --push` e ative o Pages nas configurações. Na conta, `gh api` também permite configurar a origem `main` em `/`.

### Opção 2 — Enviar pelo site do GitHub

1. Crie um repositório público vazio.
2. Use **Add file → Upload files** e envie `index.html`, `assets/`, `CREDITOS.md`, `LEIA-ME.md` e `.nojekyll`. O GitHub aceita arrastar pastas.
3. Ative **Settings → Pages → Deploy from a branch → main → / (root)**.

O arquivo `.nojekyll` evita que o GitHub processe o site como um tema Jekyll.

## O que o site contém

- 5 paradas e 5 selos, 500 XP no total, sem ranking ou cronômetro;
- jogo Phaser da Feira da variedade com tabuleiro mobile e versão em botões;
- podcast de 4 min 44 s no botão ao lado de **Professor(a)**, com transcrição e nota de curadoria;
- mascote animado com Rive e transições com GSAP;
- área do professor com BNCC, plano de aula, rubrica, gabarito e curadoria;
- imagens do livro extraídas do PDF e creditadas em `CREDITOS.md`.

A página foi testada em celular e computador, sem rede, e usa caminhos relativos para funcionar também em subpasta do GitHub Pages.

## Observação

Esta é uma hospedagem estática pública: qualquer pessoa com a URL pode abrir a aula. O progresso de cada estudante fica apenas no `localStorage` do navegador do próprio dispositivo. Para remover a publicação, exclua o repositório ou desative o Pages nas configurações.
