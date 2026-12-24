# Expedição Bem-Estar — Capítulo 1

**Aula interativa mobile-first e offline para o 6º ano do Ensino Fundamental**
Tema: *A importância da alimentação para uma boa saúde* (capítulo 1, p. 8–11 do LIVRO 6 ANO).

## Para usar no celular

- A experiência foi reorganizada para uso em pé, em uma coluna: barra superior compacta, **título do capítulo em destaque** e **navegação fixa na parte inferior** com as cinco paradas.
- O jogo da feira tem um tabuleiro vertical 2×2 que **cabe na largura da tela**, sem rolagem horizontal. A cesta e o botão de conferir ficam logo abaixo.
- As ilustrações do livro aparecem na página inicial: uma cena de refeição em família e a arte de equilíbrio na travessia.
- Os botões têm alvos de toque amplos. O conteúdo continua funcionando em computador e em telas maiores.
- A versão em arquivo único mobile (`Aula_Capitulo_01_mobile.html`) e o pacote ZIP original fazem parte do projeto local, mas não são necessários para este site no GitHub Pages.

## Como abrir

1. Extraia a pasta da aula, se ela estiver em um arquivo `.zip`.
2. Abra **`index.html`** em um navegador atualizado (Chrome, Edge, Firefox ou Safari).
   Não é necessário instalar nada, iniciar servidor ou acessar a internet.
3. Para compartilhar a versão em pasta, copie a **pasta inteira** ou o `.zip` — não apenas o `index.html`, porque os estilos, scripts, fontes e a animação estão em `assets/`.
4. Este repositório já contém a versão completa do site em `index.html` + `assets/`. Para usar um único arquivo no celular, pegue o `Aula_Capitulo_01_mobile.html` no pacote original do projeto.

Funciona diretamente pelo protocolo `file://`. O progresso do estudante fica salvo no
`localStorage` daquele navegador/perfil. Use o botão circular no topo para recomeçar entre
turmas. Se o navegador bloquear o armazenamento local, a aula continua funcionando, mas sem
salvar o progresso ao fechar.

## O que tem dentro

| Seção | Para que serve |
|---|---|
| **Aluno(a)** | Trilha gamificada com 5 paradas, selos, XP, feedback formativo e passaporte final. |
| **Professor(a)** | BNCC, plano de aula completo, avaliação, gabarito, curadoria, acessibilidade e fontes. |
| **Podcast** | Botão ao lado de **Professor(a)** que abre o player nativo do áudio do capítulo (4 min 44 s), com transcrição e nota de curadoria. Funciona offline. |
| **Imprimir / salvar PDF** | Disponível no passaporte do estudante e no plano do professor. Usa a impressão do navegador. |

### Percurso do estudante

1. **Bússola de crenças** — mito ou verdade? (4 afirmações)
2. **Mapa do cuidado** — ligar funções da alimentação às pistas; desafio opcional de porcentagem.
3. **Feira da variedade** — jogo em Phaser: escolher 4 alimentos de 4 territórios diferentes.
4. **Radar de informações** — avaliar a confiabilidade de três mensagens.
5. **Meu plano de cuidado** — escolher até 3 ações possíveis e gerar o passaporte.

Cada parada vale **100 XP**; o máximo é **500 XP**. Não há cronômetro, ranking ou perda de
pontos. Tentativas erradas geram pistas e podem ser refeitas. O percurso leva cerca de 30
minutos, mas o plano de aula sugere como distribuí-lo em duas aulas de 50 minutos.

## Podcast

O botão **Podcast**, ao lado de **Professor(a)** no cabeçalho, abre um player nativo com o
MP4 fornecido para esta aula — 4 min 44 s, em português. O arquivo é um *Audio Overview* do
Gemini Notebook e tem também uma faixa visual. No próprio diálogo estão a transcrição e uma
nota de curadoria: o áudio reproduz simplificações do livro sobre serotonina e sobre cálcio +
ferro, que a aula problematiza. A escuta pode ser usada como ponto de partida para análise,
sempre com mediação. O player e a transcrição funcionam sem internet.

## Acessibilidade e cuidados

- Navegação por teclado, foco visível, link de salto e estrutura semântica.
- O jogo visual tem **versão em botões** para teclado/leitor de tela, disponível no resumo “Prefere teclado ou leitor de tela?”.
- O podcast tem controles nativos, transcrição textual no diálogo, fecha com Esc ou pelo botão “Fechar” e pausa ao fechar.
- No celular, a navegação inferior marca visualmente a parada atual e as concluídas.
- Informações não dependem apenas de cor.
- A preferência do sistema por **menos movimento** reduz as animações.
- A aula não pede peso, medidas corporais, dietas, diários alimentares nem relatos pessoais.
- Antes de usar com estudantes, leia a seção **Curadoria e cuidados** na área do professor.

## Estrutura da pasta

```text
capitulo-01/
├── index.html                  # aplicação completa (aluno + professor)
├── LEIA-ME.md
├── CREDITOS.md
└── assets/
    ├── css/aula.css            # Tailwind CSS compilado, sem CDN
    ├── fonts/                  # Fredoka e Nunito Sans locais + licenças
    ├── audio/                  # MP4 do podcast (Audio Overview, 4 min 44 s)
    ├── img/feira/              # SVGs originais dos alimentos (Twemoji)
    ├── img/livro/              # ilustrações extraídas do PDF (p. 7–11)
    ├── img/podcast/            # capa do podcast (primeiro quadro do MP4)
    ├── js/app.js               # lógica da aula, estado e acessibilidade
    ├── js/feira-game.js        # mini-jogo Phaser (tabuleiro vertical 360×286)
    ├── js/feira-icons.js       # ícones incorporados como data URLs
    ├── js/rive-mascot-data.js  # .riv incorporado em base64 (funciona em file://)
    ├── rive/pip-pastel.riv     # arquivo Rive original do mascote
    └── vendor/                 # GSAP, Phaser, runtime Rive + licenças
```

### Editar sem perder o offline

O CSS em `assets/css/aula.css` é gerado a partir de Tailwind CSS. A fonte de estilos está em
`src/estilo.css` e o build é descrito em `package.json`. Para mudanças visuais, edite
`index.html` e os arquivos em `assets/js/` e recompile com `npm install` + `npm run css`.
Depois, `npm run mobile` regenera o arquivo único `Aula_Capitulo_01_mobile.html` (na pasta
`aulas/6ano/`), com o CSS novo, as imagens, o podcast e todos os scripts já incorporados. Não troque os
arquivos locais por CDNs: a aula foi feita para funcionar sem rede. Todos os detalhes de
autoria, licenças e fontes estão em `CREDITOS.md`.

## Observações técnicas

- **Tailwind CSS 4.3.5** compilado e minificado localmente.
- **GSAP 3.15.1** para transições, progresso, entrada de tela e confete (respeita `prefers-reduced-motion`).
- **Phaser 3.90.0** para a feira interativa: tabuleiro vertical 360×286, feito para caber no celular (renderização em canvas; sem áudio).
- **Rive runtime 2.61.0** (`@rive-app/canvas-single`) e arquivos do mascote: o runtime e os arquivos continuam no pacote, mas o mascote não é exibido na interface atual — o topo do aluno traz o título do capítulo.
- **Podcast:** MP4 H.264/AAC fornecido para a aula, 720×1280, 4 min 44 s. O player usa o recurso nativo do navegador e a transcrição está em HTML; ambos são incorporados ao arquivo único.
- Nenhum pedido HTTP é feito ao abrir. Os links das fontes na área do professor são opcionais.
- Sem cadastro, telemetria, cookies ou envio de dados.

## Imagens do livro

As ilustrações de **p. 7** (refeição em família) e **p. 8–9** (equilíbrio na travessia) foram
extraídas do PDF do livro fornecido e adaptadas para a interface. As páginas originais de
**p. 8–9 e p. 10–11** ficam na área do professor para consulta e curadoria. Os direitos
autorais são dos autores e da Editora Saúde Brasil; este material não as relicencia. Detalhes
de origem e tratamento estão em `CREDITOS.md`.

## Créditos resumidos

Podcast: *Audio Overview* “Como a alimentação transforma o seu corpo”, fornecido para a aula (quadro de abertura: Gemini Notebook).
Mascote “Pip”: *Rebuilt this pastel mascot rig*, de **piyushkacha** (Rive Community, CC BY 4.0).
Ícones de alimentos: **Twemoji** / jdecked (CC BY 4.0). Fontes: **Fredoka** e **Nunito Sans**
(SIL OFL 1.1). Demais ícones são vetores originais desta aula. Lista completa, links e
licenças em `CREDITOS.md` e `assets/vendor/LICENCAS.txt`.

Versão 1.2 — mobile-first + podcast — 23 de dezembro de 2026. Publicação no GitHub Pages.
