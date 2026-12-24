/* Expedição Bem-Estar — Capítulo 1 — 6º ano
   Aplicação offline em JavaScript puro; usa Tailwind (CSS compilado), GSAP, Phaser e Rive. */
(function () {
  'use strict';

  const STORAGE_KEY = 'expedicao-bemestar-6a-capitulo01-v1';
  const STEPS = [
    { id: 'bussola', n: 1, title: 'Bússola de crenças', desc: 'Mito ou verdade?', time: '5 min', badge: 'bussola', badgeName: 'Olhar atento' },
    { id: 'mapa', n: 2, title: 'Mapa do cuidado', desc: 'Ligue as pistas', time: '7 min', badge: 'mapa', badgeName: 'Cartógrafo do cuidado' },
    { id: 'feira', n: 3, title: 'Feira da variedade', desc: 'Monte sua cesta', time: '8 min', badge: 'feira', badgeName: 'Cesta colorida' },
    { id: 'radar', n: 4, title: 'Radar de informações', desc: 'Investigue as manchetes', time: '5 min', badge: 'radar', badgeName: 'Detetive de pistas' },
    { id: 'plano', n: 5, title: 'Meu plano de cuidado', desc: 'Escolha o que é possível', time: '5 min', badge: 'plano', badgeName: 'Cuidador de mim' }
  ];
  const BADGE_ICONS = { bussola: 'compass', mapa: 'map', feira: 'basket', radar: 'radar', plano: 'heart' };

  const BUSSOLA = [
    {
      id: 'b1',
      statement: 'Existe um alimento que, sozinho, garante a nossa saúde.',
      answer: 'mito',
      hint: 'Será que um único alimento consegue fazer tudo pelo corpo?',
      explain: 'Nenhum alimento sozinho faz isso. O cuidado vem de um conjunto: variedade, quantidade adequada, regularidade e prazer.'
    },
    {
      id: 'b2',
      statement: 'Comer bem é nunca mais comer algo que a gente gosta.',
      answer: 'mito',
      hint: 'Cuidar da alimentação é o mesmo que proibir?',
      explain: 'Cuidar da alimentação não é proibir. Alimentos diferentes podem caber na rotina; o jeito como escolhemos ao longo dos dias é o que importa.'
    },
    {
      id: 'b3',
      statement: 'A alimentação fornece energia e materiais para o corpo crescer, se reparar e funcionar.',
      answer: 'verdade',
      hint: 'Pense no que a comida faz além de matar a fome.',
      explain: 'Sim! Os alimentos fornecem energia e nutrientes. Eles também fazem parte da cultura, do prazer e da convivência.'
    },
    {
      id: 'b4',
      statement: 'Nossa saúde depende só do que a gente come.',
      answer: 'mito',
      hint: 'Além da comida, o que mais participa da nossa saúde?',
      explain: 'Alimentação é importante, mas não é a única coisa. Movimento, sono, emoções, condições de vida e acesso a cuidados também influenciam. Não existe uma pílula de alegria ou de saúde.'
    }
  ];

  const POWERS = [
    { id: 'energia', name: 'Energia', clue: 'Fornece combustível para estudar, correr, brincar e pensar.', examples: 'Arroz, batata, pão, macarrão, azeite e banana ajudam a fornecer energia.' },
    { id: 'construcao', name: 'Construção', clue: 'Fornece materiais para crescer e renovar os tecidos do corpo.', examples: 'Ovos, feijão, lentilha, peixe, frango e leite são exemplos de alimentos construtores.' },
    { id: 'protecao', name: 'Proteção e regulação', clue: 'Participa das defesas do corpo e de muitas funções vitais.', examples: 'Frutas, legumes, verduras e grãos integrais trazem vitaminas, minerais e fibras.' },
    { id: 'convivio', name: 'Prazer e convívio', clue: 'Está no sabor, nas tradições e nos encontros em volta da mesa.', examples: 'Comer também é cultura, afeto e prazer. Isso não é “extra”: faz parte do cuidado.' }
  ];
  const CLUE_ORDER = ['construcao', 'convivio', 'energia', 'protecao'];

  const GROUPS = {
    energia: { name: 'Energia', colorClass: 'bg-sun', softClass: 'bg-sun-soft', text: 'Arroz, banana' },
    construcao: { name: 'Construção', colorClass: 'bg-coral', softClass: 'bg-coral-soft', text: 'Ovo, feijão' },
    protecao: { name: 'Proteção', colorClass: 'bg-leaf', softClass: 'bg-leaf-soft', text: 'Brócolis, laranja' },
    hidratacao: { name: 'Hidratação', colorClass: 'bg-sky', softClass: 'bg-sky-soft', text: 'Água, melancia' }
  };
  const FOODS = [
    { id: 'arroz', name: 'Arroz', group: 'energia' },
    { id: 'banana', name: 'Banana', group: 'energia' },
    { id: 'ovo', name: 'Ovo', group: 'construcao' },
    { id: 'feijao', name: 'Feijão', group: 'construcao' },
    { id: 'brocolis', name: 'Brócolis', group: 'protecao' },
    { id: 'laranja', name: 'Laranja', group: 'protecao' },
    { id: 'agua', name: 'Água', group: 'hidratacao' },
    { id: 'melancia', name: 'Melancia', group: 'hidratacao' }
  ];
  FOODS.forEach((food) => {
    food.icon = (window.FEIRA_ICONS && window.FEIRA_ICONS[food.id]) || '';
  });
  const FOOD_BY_ID = Object.fromEntries(FOODS.map((food) => [food.id, food]));

  const RADAR = [
    {
      id: 'r1',
      headline: 'Suco milagroso: um copo por dia e você nunca mais fica doente!',
      source: 'Exemplo de anúncio • fonte não identificada • sem data',
      answer: 'desconfio',
      hint: 'A frase promete demais, não mostra uma fonte e parece querer vender algo.',
      explain: 'A promessa é grande demais. Nenhum alimento ou bebida garante que você “nunca mais fique doente”. Desconfie de milagres, de anúncios sem fonte e de quem diz ter a solução para tudo.'
    },
    {
      id: 'r2',
      headline: 'Estudantes que tomam café da manhã dizem se concentrar melhor, aponta pesquisa com 600 jovens.',
      source: 'Exemplo didático de pesquisa • universidade pública • 2025',
      answer: 'cautela',
      hint: 'A pesquisa pode dar uma pista, mas ainda falta saber como ela foi feita e se outros estudos concordam.',
      explain: 'É uma pista mais cuidadosa do que uma promessa milagrosa, mas ainda precisamos de calma. Uma notícia curta não mostra como a pesquisa foi feita. Além disso, a palavra “relação” não é o mesmo que “garantia”.'
    },
    {
      id: 'r3',
      headline: 'Nenhum alimento sozinho garante saúde: o conjunto das escolhas e o contexto importam.',
      source: 'Guia Alimentar para a População Brasileira • Ministério da Saúde',
      answer: 'confio',
      hint: 'É uma referência oficial, construída com base em evidências, e combina com o que estudamos.',
      explain: 'A orientação é de uma referência oficial e considera o padrão alimentar, não alimentos isolados. Ela combina com o que investigamos: variedade, regularidade e contexto importam mais do que um único alimento.'
    }
  ];
  const RADAR_LEVELS = [
    { id: 'confio', label: 'Confio mais', hint: 'Parece uma fonte confiável.' },
    { id: 'cautela', label: 'Confio com cautela', hint: 'Vale investigar melhor.' },
    { id: 'desconfio', label: 'Desconfio bastante', hint: 'Tem algo estranho aqui.' }
  ];
  const CARE = [
    { id: 'agua', text: 'Beber água ao longo do dia.' },
    { id: 'fruta', text: 'Experimentar uma fruta ou legume diferente.' },
    { id: 'atencao', text: 'Comer com atenção em pelo menos uma refeição, sem tela.' },
    { id: 'cores', text: 'Deixar o prato com mais cores em uma refeição.' },
    { id: 'pausa', text: 'Fazer uma pausa para perceber a fome antes de repetir.' },
    { id: 'receita', text: 'Aprender uma receita simples com um adulto de confiança.' },
    { id: 'movimento', text: 'Encontrar um jeito gostoso de se mover durante o dia.' },
    { id: 'sono', text: 'Combinar um horário de dormir que ajude seu corpo a descansar.' }
  ];
  const CARE_BY_ID = Object.fromEntries(CARE.map((c) => [c.id, c]));
  const PIP_MESSAGES = {
    home: 'Oi! Eu sou a Pip. Vamos investigar o que a comida faz pelo nosso corpo?',
    bussola: 'Vamos calibrar a bússola: nem tudo que parece conselho é ciência.',
    mapa: 'Cada alimento pode ajudar em mais de uma função. Vamos ligar as pistas?',
    feira: 'A feira está aberta! Monte uma cesta com 4 territórios diferentes.',
    radar: 'Título chamativo não é prova. Vamos investigar as informações?',
    plano: 'Para fechar: escolha cuidados possíveis. Sem pressa e sem culpa.',
    complete: 'Você conquistou os 5 selos! Seu passaporte está pronto.'
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const storageAvailable = testStorage();

  let state = loadState();
  let currentScreen = 'home';
  let currentView = 'student';
  let bussolaIndex = 0;
  let bussolaButtonLocked = false;
  let selectedPower = null;
  let selectedClue = null;
  let radarIndex = 0;
  let feiraGameApi = null;
  let feiraGameMounting = false;
  let feiraGameFailed = false;
  let riveInstance = null;
  let riveReady = false;
  let toastTimer = null;
  let riveResizeFrame = null;

  function testStorage() {
    try {
      const key = '__expedicao_teste__';
      window.localStorage.setItem(key, '1');
      window.localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }

  function defaultState() {
    return {
      version: 1,
      badges: [],
      bussolaAnswers: {},
      mapaMatched: [],
      mapaBonus: false,
      feiraSelection: [],
      radarAnswers: {},
      plan: [],
      completedAt: null
    };
  }

  function loadState() {
    const base = defaultState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 1) return base;
      base.badges = Array.isArray(parsed.badges) ? parsed.badges.filter((id) => STEPS.some((s) => s.badge === id)) : [];
      base.bussolaAnswers = parsed.bussolaAnswers && typeof parsed.bussolaAnswers === 'object' ? parsed.bussolaAnswers : {};
      base.mapaMatched = Array.isArray(parsed.mapaMatched) ? parsed.mapaMatched.filter((id) => POWERS.some((p) => p.id === id)) : [];
      base.mapaBonus = Boolean(parsed.mapaBonus);
      base.feiraSelection = Array.isArray(parsed.feiraSelection) ? parsed.feiraSelection.filter((id) => FOOD_BY_ID[id]).slice(0, 4) : [];
      base.radarAnswers = parsed.radarAnswers && typeof parsed.radarAnswers === 'object' ? parsed.radarAnswers : {};
      base.plan = Array.isArray(parsed.plan) ? parsed.plan.filter((id) => CARE_BY_ID[id]).slice(0, 3) : [];
      base.completedAt = typeof parsed.completedAt === 'string' ? parsed.completedAt : null;
      return base;
    } catch (_) { return base; }
  }

  function saveState() {
    if (!storageAvailable) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* memória apenas */ }
  }

  function hasBadge(id) { return state.badges.includes(id); }
  function badgeCount() { return state.badges.length; }
  function completeAll() { return STEPS.every((s) => hasBadge(s.badge)); }
  function stepById(id) { return STEPS.find((s) => s.id === id); }
  function isUnlocked(stepId) {
    const index = STEPS.findIndex((s) => s.id === stepId);
    if (index < 0) return false;
    if (index === 0) return true;
    return hasBadge(STEPS[index - 1].badge);
  }
  function firstIncomplete() { return STEPS.find((s) => !hasBadge(s.badge)) || STEPS[STEPS.length - 1]; }

  function setPip(text) {
    const el = $('#pipSay');
    if (!el || el.textContent === text) return;
    el.textContent = text;
    if (window.gsap && !reduceMotion) {
      window.gsap.fromTo(el, { opacity: 0.35, y: 4 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'opacity,transform' });
    }
  }

  function announce(text) {
    const el = $('#srStatus');
    if (!el) return;
    el.textContent = '';
    window.setTimeout(() => { el.textContent = text; }, 30);
  }

  function showToast(text) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 4200);
  }

  function awardBadge(id, options) {
    const opts = options || {};
    const step = STEPS.find((s) => s.badge === id);
    if (!step || hasBadge(id)) return false;
    state.badges.push(id);
    saveState();
    updateShell();
    if (!opts.silent) {
      celebrate();
      announce('Selo conquistado: ' + step.badgeName + '. ' + (opts.message || ''));
    }
    return true;
  }

  function celebrate() {
    if (reduceMotion || !window.gsap) return;
    const wrapper = $('#celebration');
    if (!wrapper) return;
    wrapper.hidden = false;
    wrapper.innerHTML = '';
    const colors = ['#f3ca62', '#ef8d6d', '#539b78', '#7cc3dc', '#cbb7f5', '#fff1bd'];
    const pieces = [];
    for (let i = 0; i < 34; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.background = colors[i % colors.length];
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.top = '-1.5rem';
      piece.style.transform = 'rotate(' + (Math.random() * 160 - 80) + 'deg)';
      wrapper.appendChild(piece);
      pieces.push(piece);
    }
    window.gsap.to(pieces, {
      y: window.innerHeight + 80,
      x: () => (Math.random() - 0.5) * 160,
      rotation: () => Math.random() * 540 - 270,
      duration: () => 1.5 + Math.random() * 0.8,
      ease: 'power1.in',
      stagger: { each: 0.012, from: 'random' },
      onComplete: () => { wrapper.hidden = true; wrapper.innerHTML = ''; }
    });
  }

  function updateShell() {
    const count = badgeCount();
    const xp = count * 100;
    const progressText = $('#progressText');
    if (progressText) progressText.textContent = count + ' de 5 selos';
    const xpText = $('#xpText');
    if (xpText) xpText.textContent = xp + ' XP';
    const sealCounter = $('#sealCounter');
    if (sealCounter) sealCounter.textContent = count + ' de 5';
    const pct = (count / STEPS.length) * 100;
    const bar = $('#globalProgressBar');
    if (bar) {
      if (window.gsap && !reduceMotion) window.gsap.to(bar, { width: pct + '%', duration: 0.45, ease: 'power2.out' });
      else bar.style.width = pct + '%';
    }
    $$('.seal').forEach((seal) => {
      const earned = state.badges.includes(seal.dataset.seal);
      seal.classList.toggle('is-earned', earned);
      seal.setAttribute('aria-label', (earned ? 'Selo conquistado: ' : 'Selo ainda não conquistado: ') + seal.dataset.name);
    });
    $$('.route-step').forEach((button) => {
      const step = stepById(button.dataset.step);
      if (!step) return;
      const done = hasBadge(step.badge);
      const active = currentScreen === step.id;
      const unlocked = isUnlocked(step.id);
      button.disabled = !unlocked;
      button.classList.toggle('is-active', active);
      button.classList.toggle('is-done', done);
      if (active) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
      button.setAttribute('aria-label', 'Parada ' + step.n + ': ' + step.title + (done ? ' — concluída' : unlocked ? '' : ' — bloqueada até concluir a parada anterior'));
      const num = $('.step-num', button);
      if (num) num.textContent = done ? '✓' : String(step.n);
      const stateIcon = $('.step-state', button);
      if (stateIcon) {
        if (done) stateIcon.innerHTML = svgIcon('check', 'icon w-4 h-4');
        else if (!unlocked) stateIcon.innerHTML = svgIcon('lock', 'icon w-4 h-4');
        else stateIcon.innerHTML = svgIcon('arrow', 'icon w-4 h-4');
      }
    });
    $$('.route-card[data-step]').forEach((card) => {
      const step = stepById(card.dataset.step);
      if (!step) return;
      const done = hasBadge(step.badge);
      const next = !done && isUnlocked(step.id) && firstIncomplete().id === step.id;
      card.classList.toggle('is-done', done);
      card.classList.toggle('is-next', next);
      const num = $('.route-card-num', card);
      if (num) num.textContent = done ? '✓' : String(step.n);
    });
    $$('.bottom-step').forEach((button) => {
      const step = stepById(button.dataset.bottomStep);
      if (!step) return;
      const done = hasBadge(step.badge);
      const active = currentScreen === step.id;
      const unlocked = isUnlocked(step.id);
      button.disabled = !unlocked;
      button.classList.toggle('is-active', active);
      button.classList.toggle('is-done', done);
      if (active) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
      button.setAttribute('aria-label', 'Parada ' + step.n + ': ' + step.title + (done ? ' — concluída' : unlocked ? '' : ' — bloqueada até concluir a parada anterior'));
      const num = $('.bottom-step-num', button);
      if (num) num.textContent = done ? '✓' : String(step.n);
    });
    const homeBar = $('#homeProgressBar');
    if (homeBar) {
      if (window.gsap && !reduceMotion) window.gsap.to(homeBar, { width: pct + '%', duration: 0.5, ease: 'power2.out' });
      else homeBar.style.width = pct + '%';
    }
    updateHome();
    updateMobileStep();
  }

  function updateHome() {
    const count = badgeCount();
    const complete = completeAll();
    const next = firstIncomplete();
    const action = $('#homeStart');
    const note = $('#homeProgressNote');
    const noteText = $('#homeProgressText');
    if (action) {
      action.textContent = count === 0 ? 'Começar expedição' : complete ? 'Abrir meu passaporte' : 'Continuar expedição';
      if (window.gsap && !reduceMotion) {
        window.gsap.fromTo(action, { scale: 0.985 }, { scale: 1, duration: 0.25, ease: 'back.out(1.7)', clearProps: 'transform' });
      }
    }
    if (note) {
      note.hidden = count === 0;
      if (noteText) noteText.textContent = complete
        ? 'Você concluiu as 5 paradas. Seu passaporte está guardado.'
        : 'Você já tem ' + count + (count === 1 ? ' selo' : ' selos') + '. A próxima parada é “' + next.title + '”.';
    }
  }

  function updateMobileStep() {
    const el = $('#mobileStepLabel');
    if (!el) return;
    if (currentScreen === 'home') { el.textContent = 'Roteiro • 5 paradas'; return; }
    const step = stepById(currentScreen);
    el.textContent = step ? 'Parada ' + step.n + ' de 5 • ' + step.title : '';
  }

  function svgIcon(name, classes) {
    return '<svg class="' + (classes || 'icon') + '" aria-hidden="true" focusable="false"><use href="#icon-' + name + '"></use></svg>';
  }

  function safeText(text) { return String(text); }

  // ---------- Rive mascote ----------
  function showRiveFallback() {
    const c = $('#pipCanvas');
    const f = $('#pipFallback');
    if (c) c.hidden = true;
    if (f) f.hidden = false;
  }

  function resizeRive() {
    if (!riveInstance) return;
    try { riveInstance.resizeDrawingSurfaceToCanvas(); } catch (_) {}
  }

  function initRive() {
    const canvas = $('#pipCanvas');
    if (!canvas || !window.rive || !window.PIP_RIVE_B64) { showRiveFallback(); return; }
    try {
      const raw = window.atob(window.PIP_RIVE_B64);
      const bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      riveInstance = new window.rive.Rive({
        buffer: bytes.buffer,
        canvas,
        artboard: 'Character Mesh 2',
        stateMachine: 'State Machine 1',
        autoplay: true,
        layout: new window.rive.Layout({ fit: window.rive.Fit.Contain, alignment: window.rive.Alignment.Center }),
        onLoad: () => {
          riveReady = true;
          window.__AULA_RIVE_READY__ = true;
          const f = $('#pipFallback');
          if (f) f.hidden = true;
          canvas.hidden = false;
          window.requestAnimationFrame(() => {
            resizeRive();
            if (reduceMotion || currentView === 'teacher') { try { riveInstance.pause(); } catch (_) {} }
          });
        },
        onLoadError: () => { showRiveFallback(); }
      });
      const shell = canvas.closest('.pip-canvas-shell') || canvas.parentElement;
      if (shell) {
        const ro = new ResizeObserver(() => {
          window.cancelAnimationFrame(riveResizeFrame);
          riveResizeFrame = window.requestAnimationFrame(resizeRive);
        });
        ro.observe(shell);
      }
    } catch (_) { showRiveFallback(); }
  }

  // ---------- Navegação principal ----------
  function setScreen(name, options) {
    const opts = options || {};
    if (name !== 'home' && !stepById(name)) return;
    if (name !== 'home' && !isUnlocked(name)) return;
    if (currentScreen === 'feira' && name !== 'feira' && feiraGameApi) feiraGameApi.pause();
    currentScreen = name;
    document.body.dataset.screen = name;
    $$('#view-student .screen').forEach((screen) => {
      const isTarget = screen.id === 'screen-' + name;
      screen.hidden = !isTarget;
    });
    const target = $('#screen-' + name);
    if (!target) return;
    if (name === 'bussola') renderBussola();
    else if (name === 'mapa') renderMapa();
    else if (name === 'feira') renderFeira();
    else if (name === 'radar') renderRadar();
    else if (name === 'plano') renderPlano();
    if (name === 'feira' && feiraGameApi) feiraGameApi.resume();
    updateShell();
    updatePipForScreen();
    if (opts.focus !== false) {
      const heading = target.querySelector('[data-screen-title]');
      if (heading) window.setTimeout(() => heading.focus({ preventScroll: true }), 80);
    }
    if (opts.scroll !== false) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    if (window.gsap && !reduceMotion && opts.animate !== false) {
      window.gsap.fromTo(target, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'opacity,transform' });
    }
    document.title = (name === 'home' ? 'Capítulo 1' : stepById(name).title) + ' • Expedição Bem-Estar';
  }

  function updatePipForScreen() {
    if (completeAll() && (currentScreen === 'plano' || currentScreen === 'home')) { setPip(PIP_MESSAGES.complete); return; }
    setPip(PIP_MESSAGES[currentScreen] || PIP_MESSAGES.home);
  }

  function switchView(view, options) {
    const opts = options || {};
    if (view !== 'student' && view !== 'teacher') return;
    if (currentScreen === 'feira' && feiraGameApi) feiraGameApi.pause();
    if (view === 'teacher' && feiraGameApi) feiraGameApi.pause();
    currentView = view;
    const isTeacher = view === 'teacher';
    document.body.classList.toggle('is-teacher', isTeacher);
    document.body.classList.toggle('is-student', !isTeacher);
    const vStudent = $('#view-student');
    const vTeacher = $('#view-teacher');
    if (vStudent) vStudent.hidden = isTeacher;
    if (vTeacher) vTeacher.hidden = !isTeacher;
    const tabS = $('#tab-student'), tabT = $('#tab-teacher');
    if (tabS) { tabS.setAttribute('aria-selected', String(!isTeacher)); tabS.tabIndex = isTeacher ? -1 : 0; }
    if (tabT) { tabT.setAttribute('aria-selected', String(isTeacher)); tabT.tabIndex = isTeacher ? 0 : -1; }
    const progress = $('#progressChip');
    if (progress) progress.classList.toggle('hidden', isTeacher);
    const mobileToggle = $('#mobileViewToggle');
    if (mobileToggle) {
      mobileToggle.textContent = isTeacher ? 'Aluno(a)' : 'Professor(a)';
      mobileToggle.setAttribute('aria-label', isTeacher ? 'Voltar à área do aluno' : 'Abrir área do professor');
    }
    if (riveInstance) {
      if (isTeacher || reduceMotion) { try { riveInstance.pause(); } catch (_) {} }
      else { try { riveInstance.play(); } catch (_) {} }
    }
    if (isTeacher && currentScreen === 'feira' && feiraGameApi) feiraGameApi.pause();
    if (!isTeacher && currentScreen === 'feira' && feiraGameApi && !hasBadge('feira')) feiraGameApi.resume();
    if (opts.focus !== false) {
      const target = isTeacher ? $('#view-teacher [data-screen-title]') : $('#screen-' + currentScreen + ' [data-screen-title]');
      if (target) window.setTimeout(() => target.focus({ preventScroll: true }), 80);
    }
    if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    document.title = isTeacher ? 'Plano de aula • Capítulo 1' : (currentScreen === 'home' ? 'Capítulo 1' : stepById(currentScreen).title + ' • Expedição Bem-Estar');
    updatePipForScreen();
  }

  // ---------- Bússola ----------
  function answeredBussolaCount() { return Object.keys(state.bussolaAnswers).length; }

  function renderBussola() {
    const play = $('#bussolaPlay');
    const done = $('#bussolaDone');
    if (!play || !done) return;
    if (hasBadge('bussola')) {
      play.hidden = true;
      done.hidden = false;
      return;
    }
    play.hidden = false;
    done.hidden = true;
    bussolaIndex = BUSSOLA.findIndex((q) => !state.bussolaAnswers[q.id]);
    if (bussolaIndex < 0) { awardBadge('bussola'); renderBussola(); return; }
    renderBussolaQuestion();
  }

  function renderBussolaQuestion() {
    const q = BUSSOLA[bussolaIndex];
    if (!q) return;
    bussolaButtonLocked = false;
    const stage = $('#bussolaStage');
    const dots = $('#bussolaDots');
    const count = $('#bussolaCount');
    if (count) count.textContent = 'Pista ' + (bussolaIndex + 1) + ' de ' + BUSSOLA.length;
    if (dots) {
      dots.innerHTML = BUSSOLA.map((item, i) => '<span class="dot ' + (state.bussolaAnswers[item.id] ? 'is-done' : i === bussolaIndex ? 'is-current' : '') + '"></span>').join('');
    }
    if (stage) {
      stage.innerHTML =
        '<div class="belief-card">' +
          '<p class="eyebrow mb-3">Mito ou verdade?</p>' +
          '<p class="belief-statement">' + q.statement + '</p>' +
        '</div>' +
        '<div class="choice-grid mt-4" role="group" aria-label="Escolha uma resposta para a afirmação">' +
          '<button type="button" class="choice-btn" data-choice="verdade"><span class="btn-label">É verdade</span></button>' +
          '<button type="button" class="choice-btn" data-choice="mito"><span class="btn-label">É mito</span></button>' +
        '</div>';
      $$('[data-choice]', stage).forEach((btn) => btn.addEventListener('click', () => chooseBussola(btn)));
    }
    const feedback = $('#bussolaFeedback');
    if (feedback) { feedback.hidden = true; feedback.dataset.tone = 'hint'; feedback.innerHTML = ''; }
    const next = $('#bussolaNext');
    if (next) { next.hidden = true; next.textContent = 'Próxima pista'; next.disabled = false; }
  }

  function chooseBussola(button) {
    if (bussolaButtonLocked) return;
    const q = BUSSOLA[bussolaIndex];
    if (!q) return;
    const choice = button.dataset.choice;
    const feedback = $('#bussolaFeedback');
    const next = $('#bussolaNext');
    if (choice === q.answer) {
      bussolaButtonLocked = true;
      button.classList.add('is-correct');
      $$('[data-choice]', $('#bussolaStage')).forEach((btn) => { btn.disabled = true; });
      state.bussolaAnswers[q.id] = q.answer;
      saveState();
      if (feedback) {
        feedback.hidden = false; feedback.dataset.tone = 'correct';
        feedback.innerHTML = '<strong>Boa pista! ' + (q.answer === 'mito' ? 'É mito.' : 'É verdade.') + '</strong>' + q.explain;
      }
      if (next) {
        next.hidden = false;
        next.textContent = answeredBussolaCount() === BUSSOLA.length ? 'Ver meu selo' : 'Próxima pista';
      }
      announce('Resposta correta. ' + q.explain);
      if (answeredBussolaCount() === BUSSOLA.length) {
        awardBadge('bussola', { silent: true });
        updateShell();
      }
    } else {
      button.classList.add('is-wrong');
      button.disabled = true;
      if (feedback) {
        feedback.hidden = false; feedback.dataset.tone = 'hint';
        feedback.innerHTML = '<strong>Ainda não. Use essa pista:</strong>' + q.hint;
      }
      announce('Ainda não. ' + q.hint);
      pulseWrong(button);
    }
  }

  function pulseWrong(element) {
    if (window.gsap && !reduceMotion && element) {
      window.gsap.fromTo(element, { x: 0 }, { x: 5, duration: 0.06, repeat: 3, yoyo: true, ease: 'power1.inOut', clearProps: 'x' });
    }
  }

  function bussolaNext() {
    if (bussolaButtonLocked) {
      if (answeredBussolaCount() === BUSSOLA.length) { renderBussola(); window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
      bussolaIndex += 1;
      renderBussolaQuestion();
    }
  }

  // ---------- Mapa do cuidado ----------
  function renderMapa() {
    selectedPower = null; selectedClue = null;
    const hint = $('#mapaHint');
    if (hint) { delete hint.dataset.sticky; hint.textContent = 'Toque em um superpoder da esquerda e depois na pista que combina.'; }
    syncMapaUI();
  }

  function matchedPair(id) { return state.mapaMatched.includes(id); }

  function syncMapaUI() {
    $$('.match-btn[data-power]').forEach((button) => {
      const id = button.dataset.power;
      const done = matchedPair(id);
      button.classList.toggle('is-matched', done);
      button.disabled = done;
      button.setAttribute('aria-pressed', String(selectedPower === id));
      const matchMsg = button.querySelector('.match-check');
      if (matchMsg) matchMsg.textContent = done ? 'Ligado ✓' : '';
    });
    $$('.match-btn[data-clue]').forEach((button) => {
      const id = button.dataset.clue;
      const done = matchedPair(id);
      button.classList.toggle('is-matched', done);
      button.disabled = done;
      button.setAttribute('aria-pressed', String(selectedClue === id));
      const matchMsg = button.querySelector('.match-check');
      if (matchMsg) matchMsg.textContent = done ? 'Ligado ✓' : '';
    });
    const matchedCount = state.mapaMatched.length;
    const counter = $('#mapaCount');
    if (counter) counter.textContent = matchedCount + ' de 4 ligações';
    const hint = $('#mapaHint');
    if (hint) {
      if (!hint.dataset.sticky) {
        hint.textContent = matchedCount === 4 ? 'Mapa completo! Você ligou todas as funções.' : matchedCount === 0 ? 'Toque em um superpoder da esquerda e depois na pista que combina.' : 'Muito bem! Continue ligando os superpoderes às pistas.';
      }
    }
    const done = $('#mapaDone');
    if (done) done.hidden = matchedCount !== 4;
    const bonus = $('#mapaBonus');
    if (bonus) bonus.hidden = matchedCount !== 4;
    if (matchedCount === 4) renderMapaBonus();
  }

  function selectMapa(kind, id) {
    const hint = $('#mapaHint');
    if (hint) { delete hint.dataset.sticky; hint.textContent = 'Agora escolha a pista que combina com o superpoder selecionado.'; }
    if (kind === 'power') selectedPower = selectedPower === id ? null : id;
    else selectedClue = selectedClue === id ? null : id;
    syncMapaUI();
    if (selectedPower && selectedClue) tryMapaMatch();
  }

  function tryMapaMatch() {
    const powerId = selectedPower;
    const clueId = selectedClue;
    const powerButton = $('.match-btn[data-power="' + powerId + '"]');
    const clueButton = $('.match-btn[data-clue="' + clueId + '"]');
    if (powerId === clueId) {
      if (!state.mapaMatched.includes(powerId)) state.mapaMatched.push(powerId);
      saveState();
      selectedPower = null; selectedClue = null;
      const p = POWERS.find((x) => x.id === powerId);
      const hint = $('#mapaHint');
      if (hint) { hint.dataset.sticky = '1'; hint.textContent = 'Ligação certa: ' + p.name + '. ' + p.examples; }
      announce('Ligação correta: ' + p.name + '. ' + p.examples);
      syncMapaUI();
      if (state.mapaMatched.length === 4) {
        awardBadge('mapa', { silent: true });
        updateShell();
        celebrate();
        announce('Selo conquistado: Cartógrafo do cuidado. Mapa completo.');
        const hintAgain = $('#mapaHint');
        if (hintAgain) { hintAgain.dataset.sticky = '1'; hintAgain.textContent = 'Mapa completo! Um mesmo alimento pode ajudar em mais de uma função — por isso a variedade importa.'; }
      }
    } else {
      if (hint) { hint.dataset.sticky = '1'; hint.textContent = 'Ainda não. Leia a pista com calma: qual palavra-chave combina com esse superpoder?'; }
      announce('Ainda não. Tente outra pista.');
      if (clueButton) pulseWrong(clueButton);
      selectedClue = null;
      syncMapaUI();
      if (hint) { hint.dataset.sticky = '1'; hint.textContent = 'Ainda não. Leia a pista com calma: qual palavra-chave combina com esse superpoder?'; }
      // não deixa a mensagem ser sobrescrita pelo syncMapaUI
      window.setTimeout(() => { const h = $('#mapaHint'); if (h && state.mapaMatched.length < 4) h.textContent = 'Você é curioso(a)! Escolha outra pista ou outro superpoder e tente de novo.'; }, 2000);
    }
  }

  function renderMapaBonus() {
    const bonus = $('#mapaBonus');
    if (!bonus || bonus.hidden) return;
    const feedback = $('#mapaBonusFeedback');
    if (state.mapaBonus) {
      $$('.bonus-option', bonus).forEach((btn) => {
        btn.disabled = true;
        btn.classList.toggle('is-correct', btn.dataset.value === '60');
      });
      if (feedback) { feedback.hidden = false; feedback.dataset.tone = 'correct'; feedback.innerHTML = '<strong>Desafio resolvido: 60%.</strong>24 de 40 estudantes = 24/40 = 0,60 = 60%.'; }
    }
  }

  function answerBonus(button) {
    if (state.mapaBonus) return;
    const feedback = $('#mapaBonusFeedback');
    if (button.dataset.value === '60') {
      state.mapaBonus = true;
      saveState();
      $$('.bonus-option').forEach((btn) => { btn.disabled = true; btn.classList.toggle('is-correct', btn === button); });
      if (feedback) { feedback.hidden = false; feedback.dataset.tone = 'correct'; feedback.innerHTML = '<strong>Isso! 60%.</strong>24 de 40 = 6 de 10 = 60%.'; }
      announce('Desafio de dados correto. 60%.');
    } else {
      button.classList.add('is-wrong');
      button.disabled = true;
      if (feedback) { feedback.hidden = false; feedback.dataset.tone = 'hint'; feedback.innerHTML = '<strong>Quase!</strong>Divida 24 por 40: 24/40 = 6/10. Agora transforme em porcentagem.'; }
      announce('Ainda não. Divida 24 por 40 e transforme em porcentagem.');
    }
  }

  // ---------- Feira da variedade (Phaser) ----------
  function renderFeira() {
    const card = $('#feiraGameCard');
    const done = $('#feiraDone');
    if (!card || !done) return;
    if (hasBadge('feira')) {
      card.hidden = true; done.hidden = false;
      fillFeiraLastBasket();
      return;
    }
    card.hidden = false; done.hidden = true;
    buildFeiraList();
    fillFeiraLastBasket();
    syncFeiraUI();
    const details = $('#feiraAcessivel');
    if (details) {
      if (feiraGameFailed) details.open = true;
    }
    ensureFeiraGame();
  }

  function buildFeiraList() {
    const list = $('#feiraList');
    if (!list) return;
    if (list.dataset.built === '1') return;
    list.innerHTML = FOODS.map((food) => {
      const group = GROUPS[food.group];
      return '<button type="button" class="food-pick-btn" data-food="' + food.id + '" aria-pressed="false">' +
        '<img src="' + food.icon + '" alt="" width="32" height="32">' +
        '<span>' + food.name + '<small>' + group.name + '</small></span>' +
      '</button>';
    }).join('');
    list.dataset.built = '1';
    $$('[data-food]', list).forEach((btn) => btn.addEventListener('click', () => toggleFeira(btn.dataset.food)));
  }

  function ensureFeiraGame() {
    if (feiraGameApi || feiraGameMounting || feiraGameFailed) return;
    const host = $('#feiraGame');
    if (!host) return;
    if (!window.FeiraGame) { feiraGameFailed = true; showFeiraFallbackMessage(); return; }
    feiraGameMounting = true;
    const mountNow = () => {
      try {
        feiraGameApi = window.FeiraGame.mount({
          parent: host,
          foods: FOODS,
          onToggle: toggleFeira,
          onReady: () => {
            feiraGameMounting = false;
            if (feiraGameApi) feiraGameApi.setSelection(state.feiraSelection);
            const loading = $('#feiraLoading'); if (loading) loading.hidden = true;
            host.dataset.ready = '1';
          },
          onError: () => { feiraGameFailed = true; feiraGameMounting = false; showFeiraFallbackMessage(); }
        });
        if (feiraGameApi) feiraGameApi.setSelection(state.feiraSelection);
      } catch (_) { feiraGameFailed = true; feiraGameMounting = false; showFeiraFallbackMessage(); }
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(mountNow, mountNow);
    else mountNow();
  }

  function showFeiraFallbackMessage() {
    const loading = $('#feiraLoading');
    if (loading) { loading.hidden = true; }
    const warn = $('#feiraGameWarning');
    if (warn) warn.hidden = false;
    const details = $('#feiraAcessivel');
    if (details) details.open = true;
  }

  function toggleFeira(id) {
    if (hasBadge('feira')) return;
    const i = state.feiraSelection.indexOf(id);
    if (i >= 0) state.feiraSelection.splice(i, 1);
    else if (state.feiraSelection.length >= 4) {
      showFeiraHint('Sua cesta já está cheia. Toque em um alimento da cesta para tirar antes de escolher outro.');
      pulseWrong($('#feiraConfirm'));
      return;
    } else state.feiraSelection.push(id);
    saveState();
    syncFeiraUI();
  }

  function syncFeiraUI() {
    buildFeiraList();
    $$('[data-food]').forEach((btn) => {
      const selected = state.feiraSelection.includes(btn.dataset.food);
      if (btn.closest('#feiraList')) btn.setAttribute('aria-pressed', String(selected));
    });
    const count = state.feiraSelection.length;
    const countEl = $('#feiraCount');
    if (countEl) countEl.textContent = count + ' de 4';
    const slots = $('#feiraSlots');
    if (slots) {
      slots.innerHTML = '';
      for (let i = 0; i < 4; i++) {
        const id = state.feiraSelection[i];
        const food = id ? FOOD_BY_ID[id] : null;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'basket-slot' + (food ? ' has-food' : '');
        if (food) {
          const group = GROUPS[food.group];
          button.setAttribute('aria-label', 'Remover ' + food.name + ' da cesta');
          button.innerHTML = '<img src="' + food.icon + '" alt="">' +
            '<span>' + food.name + '</span><span class="slot-remove">' + group.name + ' • retirar</span>';
          button.addEventListener('click', () => toggleFeira(food.id));
        } else {
          button.disabled = true;
          button.setAttribute('aria-label', 'Espaço ' + (i + 1) + ' vazio');
          button.innerHTML = '<span class="text-lg opacity-40">+</span><span>escolha um alimento</span>';
        }
        slots.appendChild(button);
      }
    }
    const confirm = $('#feiraConfirm');
    if (confirm) confirm.disabled = count !== 4;
    if (feiraGameApi) feiraGameApi.setSelection(state.feiraSelection);
    const basket = $('#feiraBasket');
    if (basket) basket.dataset.count = String(count);
  }

  function showFeiraHint(text) {
    const el = $('#feiraHint');
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    announce(text);
  }

  function confirmFeira() {
    if (state.feiraSelection.length !== 4) return;
    const groups = new Set(state.feiraSelection.map((id) => FOOD_BY_ID[id].group));
    if (groups.size < 4) {
      const missing = Object.keys(GROUPS).filter((g) => !groups.has(g)).map((g) => GROUPS[g].name.toLowerCase());
      showFeiraHint('Quase! Sua cesta tem ' + groups.size + ' territórios. Ainda falta: ' + missing.join(', ') + '. Toque em uma carta da cesta para retirar e tente outra combinação.');
      pulseWrong($('#feiraConfirm'));
      return;
    }
    state.feiraSelection = state.feiraSelection.slice(0, 4);
    awardBadge('feira', { silent: true });
    fillFeiraLastBasket();
    saveState();
    updateShell();
    if (feiraGameApi) feiraGameApi.celebrate();
    celebrate();
    announce('Selo conquistado: Cesta colorida. Você escolheu alimentos dos quatro territórios.');
    window.setTimeout(() => {
      if (currentScreen === 'feira') {
        if (feiraGameApi) { feiraGameApi.pause(); }
        $('#feiraGameCard').hidden = true;
        $('#feiraDone').hidden = false;
        $('#feiraDone').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
    }, 420);
  }

  function fillFeiraLastBasket() {
    const target = $('#feiraLastBasket');
    if (!target) return;
    if (state.feiraSelection.length === 4) {
      target.textContent = state.feiraSelection.map((id) => FOOD_BY_ID[id].name).join(' + ');
    } else {
      target.textContent = 'Arroz + Ovo + Brócolis + Água (uma das muitas combinações possíveis)';
    }
  }

  // ---------- Radar de informações ----------
  function radarAnsweredCount() { return Object.keys(state.radarAnswers).length; }

  function renderRadar() {
    const play = $('#radarPlay');
    const done = $('#radarDone');
    if (!play || !done) return;
    if (hasBadge('radar')) { play.hidden = true; done.hidden = false; return; }
    play.hidden = false; done.hidden = true;
    radarIndex = RADAR.findIndex((item) => !state.radarAnswers[item.id]);
    if (radarIndex < 0) { awardBadge('radar'); renderRadar(); return; }
    renderRadarItem();
  }

  function renderRadarItem() {
    const item = RADAR[radarIndex];
    if (!item) return;
    const stage = $('#radarStage');
    const options = $('#radarOptions');
    const feedback = $('#radarFeedback');
    const next = $('#radarNext');
    const count = $('#radarCount');
    const dots = $('#radarDots');
    if (count) count.textContent = 'Mensagem ' + (radarIndex + 1) + ' de ' + RADAR.length;
    if (dots) dots.innerHTML = RADAR.map((r, i) => '<span class="dot ' + (state.radarAnswers[r.id] ? 'is-done' : i === radarIndex ? 'is-current' : '') + '"></span>').join('');
    if (stage) {
      stage.innerHTML = '<div class="belief-card">' +
        '<p class="eyebrow mb-3">Será que essa informação é confiável?</p>' +
        '<p class="belief-statement">“' + item.headline + '”</p>' +
        '<p class="source-line">' + item.source + '</p>' +
      '</div>';
    }
    if (options) {
      options.innerHTML = RADAR_LEVELS.map((level) =>
        '<button type="button" class="level-btn" data-level="' + level.id + '"><span class="btn-label">' + level.label + '</span><small>' + level.hint + '</small></button>'
      ).join('');
      $$('[data-level]', options).forEach((btn) => btn.addEventListener('click', () => chooseRadar(btn)));
    }
    if (feedback) { feedback.hidden = true; feedback.innerHTML = ''; feedback.dataset.tone = 'hint'; }
    if (next) { next.hidden = true; next.textContent = 'Próxima mensagem'; }
  }

  function chooseRadar(button) {
    const item = RADAR[radarIndex];
    if (!item) return;
    const value = button.dataset.level;
    const feedback = $('#radarFeedback');
    const next = $('#radarNext');
    if (value === item.answer) {
      button.classList.add('is-correct');
      $$('[data-level]', $('#radarOptions')).forEach((btn) => { btn.disabled = true; });
      state.radarAnswers[item.id] = item.answer;
      saveState();
      if (feedback) { feedback.hidden = false; feedback.dataset.tone = 'correct'; feedback.innerHTML = '<strong>Boa análise!</strong>' + item.explain; }
      if (next) { next.hidden = false; next.textContent = radarAnsweredCount() === RADAR.length ? 'Ver meu selo' : 'Próxima mensagem'; }
      announce('Boa análise. ' + item.explain);
      if (radarAnsweredCount() === RADAR.length) { awardBadge('radar', { silent: true }); updateShell(); }
    } else {
      button.classList.add('is-wrong'); button.disabled = true;
      if (feedback) { feedback.hidden = false; feedback.dataset.tone = 'hint'; feedback.innerHTML = '<strong>Observe mais uma pista:</strong>' + item.hint; }
      announce('Ainda não. ' + item.hint);
      pulseWrong(button);
    }
  }

  function radarNext() {
    if (answeredRadarCount() === RADAR.length) {
      renderRadar(); window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); return;
    }
    if (radarIndex + 1 < RADAR.length) { radarIndex += 1; renderRadarItem(); }
  }
  function answeredRadarCount() { return Object.keys(state.radarAnswers).length; }

  // ---------- Meu plano de cuidado / passaporte ----------
  function renderPlano() {
    const form = $('#planoGame');
    const done = $('#planoDone');
    if (!form || !done) return;
    if (hasBadge('plano')) {
      form.hidden = true; done.hidden = false;
      renderPassport();
      return;
    }
    form.hidden = false; done.hidden = true;
    buildPlanOptions();
    syncPlanUI();
  }

  function buildPlanOptions() {
    const grid = $('#planGrid');
    if (!grid) return;
    if (grid.dataset.built === '1') return;
    grid.innerHTML = CARE.map((care) =>
      '<label class="care-option">' +
        '<input type="checkbox" name="cuidado" value="' + care.id + '" id="care-' + care.id + '">' +
        '<span class="care-box"><span>' + care.text + '</span></span>' +
      '</label>'
    ).join('');
    grid.dataset.built = '1';
    $$('input[name="cuidado"]', grid).forEach((input) => {
      input.checked = state.plan.includes(input.value);
      input.addEventListener('change', onPlanChange);
    });
  }

  function onPlanChange() {
    const inputs = $$('input[name="cuidado"]');
    let checked = inputs.filter((input) => input.checked);
    if (checked.length > 3) {
      // O input que acabou de ser marcado volta atrás; os demais ficam.
      const current = document.activeElement;
      if (current && current.matches('input[name="cuidado"]')) current.checked = false;
      checked = inputs.filter((input) => input.checked);
      announce('Você pode escolher até três cuidados. Desmarque um para trocar.');
    }
    state.plan = inputs.filter((input) => input.checked).map((input) => input.value);
    saveState();
    syncPlanUI();
  }

  function syncPlanUI() {
    const inputs = $$('input[name="cuidado"]');
    const count = state.plan.length;
    inputs.forEach((input) => {
      input.checked = state.plan.includes(input.value);
      input.disabled = count >= 3 && !input.checked;
    });
    const counter = $('#planCount');
    if (counter) counter.textContent = count + ' de 3 escolhidos';
    const submit = $('#planSubmit');
    if (submit) submit.disabled = count === 0;
    const help = $('#planHelp');
    if (help) help.textContent = count === 0 ? 'Escolha pelo menos um cuidado possível. Você pode trocar depois.' : count < 3 ? 'Você pode escolher mais ' + (3 - count) + (3 - count === 1 ? ' cuidado.' : ' cuidados.') : 'Três escolhas. Se quiser trocar, desmarque uma.';
  }

  function submitPlan() {
    if (state.plan.length === 0) return;
    awardBadge('plano', { silent: true });
    state.completedAt = new Date().toISOString();
    saveState();
    updateShell();
    renderPlano();
    updatePipForScreen();
    celebrate();
    announce('Selo conquistado: Cuidador de mim. Expedição concluída. Seu passaporte está pronto.');
    const done = $('#planoDone');
    if (done) done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function renderPassport() {
    const seals = $('#passportSeals');
    if (seals) {
      seals.innerHTML = STEPS.map((step) => '<span class="passport-seal"><span>' + step.n + '</span>' + step.badgeName + '</span>').join('');
    }
    const plan = $('#passportPlan');
    if (plan) {
      plan.innerHTML = state.plan.length ? state.plan.map((id) => '<li>' + CARE_BY_ID[id].text + '</li>').join('') : '<li>Você pode escolher um cuidado quando quiser.</li>';
    }
    const total = $('#passportTotal');
    if (total) total.textContent = badgeCount() + ' de 5 selos • ' + badgeCount() * 100 + ' XP';
    const date = $('#passportDate');
    if (date) {
      const when = state.completedAt ? new Date(state.completedAt) : new Date();
      date.textContent = isNaN(when.getTime()) ? '' : 'Concluído em ' + when.toLocaleDateString('pt-BR');
    }
  }

  // ---------- Reset e utilidades ----------
  function openResetDialog() {
    const dialog = $('#resetDialog');
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal(); else if (window.confirm('Recomeçar a expedição e apagar o progresso deste dispositivo?')) resetAll();
  }

  function resetAll() {
    state = defaultState();
    saveState();
    bussolaIndex = 0; selectedPower = null; selectedClue = null; radarIndex = 0; bussolaButtonLocked = false;
    if (feiraGameApi) { feiraGameApi.destroy(); feiraGameApi = null; }
    feiraGameMounting = false; feiraGameFailed = false;
    const planGrid = $('#planGrid'); if (planGrid) planGrid.dataset.built = '';
    const feiraList = $('#feiraList'); if (feiraList) feiraList.dataset.built = '';
    const host = $('#feiraGame'); if (host) { host.innerHTML = ''; host.removeAttribute('data-ready'); }
    const loading = $('#feiraLoading'); if (loading) loading.hidden = false;
    const warning = $('#feiraGameWarning'); if (warning) warning.hidden = true;
    const details = $('#feiraAcessivel'); if (details) details.open = false;
    switchView('student', { focus: false, scroll: false });
    setScreen('home', { focus: false, scroll: false });
    showToast('Expedição reiniciada. Um novo roteiro espera por você.');
  }

  // ---------- Eventos ----------
  function initEvents() {
    const tabList = $('.view-tabs');
    if (tabList) {
      tabList.addEventListener('keydown', (event) => {
        const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        const targetView = currentView === 'student' ? 'teacher' : 'student';
        switchView(targetView);
        const tab = targetView === 'teacher' ? $('#tab-teacher') : $('#tab-student');
        if (tab) tab.focus();
      });
    }
    $('#tab-student')?.addEventListener('click', () => switchView('student'));
    $('#tab-teacher')?.addEventListener('click', () => switchView('teacher'));
    $('#mobileViewToggle')?.addEventListener('click', () => switchView(currentView === 'teacher' ? 'student' : 'teacher'));
    $('#brandHome')?.addEventListener('click', () => {
      if (currentView === 'teacher') switchView('student', { focus: false, scroll: false });
      setScreen('home', { focus: false, scroll: false });
    });
    $$('[data-switch-view]').forEach((el) => el.addEventListener('click', (event) => {
      event.preventDefault();
      switchView(el.dataset.switchView);
    }));
    $$('.route-step').forEach((button) => button.addEventListener('click', () => setScreen(button.dataset.step)));
    $$('.bottom-step').forEach((button) => button.addEventListener('click', () => setScreen(button.dataset.bottomStep)));
    $$('[data-go]').forEach((button) => button.addEventListener('click', () => setScreen(button.dataset.go)));
    $('#homeStart')?.addEventListener('click', () => {
      if (completeAll()) setScreen('plano');
      else setScreen(firstIncomplete().id);
    });
    $('#resetBtn')?.addEventListener('click', openResetDialog);
    $$('[data-reset]').forEach((el) => el.addEventListener('click', openResetDialog));
    $('#cancelReset')?.addEventListener('click', () => $('#resetDialog')?.close('cancel'));
    $('#confirmReset')?.addEventListener('click', () => {
      const dialog = $('#resetDialog');
      if (dialog) dialog.close('confirm');
      resetAll();
    });
    $('#resetDialog')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) event.currentTarget.close('cancel');
    });

    // Podcast (player nativo + transcrição no diálogo)
    const podcastDialog = $('#podcastDialog');
    const podcastPlayer = $('#podcastPlayer');
    const podcastBtn = $('#podcastBtn');
    if (podcastDialog && podcastBtn) {
      podcastBtn.addEventListener('click', () => {
        if (typeof podcastDialog.showModal === 'function') {
          if (!podcastDialog.open) podcastDialog.showModal();
        } else {
          podcastDialog.setAttribute('open', '');
        }
        window.setTimeout(() => $('#podcastClose')?.focus(), 40);
      });
      $('#podcastClose')?.addEventListener('click', () => {
        if (typeof podcastDialog.close === 'function') podcastDialog.close('close');
        else podcastDialog.removeAttribute('open');
      });
      podcastDialog.addEventListener('click', (event) => {
        if (event.target === podcastDialog) {
          if (typeof podcastDialog.close === 'function') podcastDialog.close('cancel');
          else podcastDialog.removeAttribute('open');
        }
      });
      podcastDialog.addEventListener('close', () => {
        if (podcastPlayer) { try { podcastPlayer.pause(); } catch (_) {} }
      });
    }

    // Bússola
    $('#bussolaNext')?.addEventListener('click', bussolaNext);

    // Mapa
    $$('.match-btn[data-power]').forEach((btn) => btn.addEventListener('click', () => selectMapa('power', btn.dataset.power)));
    $$('.match-btn[data-clue]').forEach((btn) => btn.addEventListener('click', () => selectMapa('clue', btn.dataset.clue)));
    $$('.bonus-option').forEach((btn) => btn.addEventListener('click', () => answerBonus(btn)));

    // Feira
    $('#feiraConfirm')?.addEventListener('click', confirmFeira);

    // Radar
    $('#radarNext')?.addEventListener('click', radarNext);

    // Plano
    $('#planSubmit')?.addEventListener('click', submitPlan);

    // Impressão / professor
    $('#printTeacherBtn')?.addEventListener('click', printTeacher);
    $('#printPassportBtn')?.addEventListener('click', () => {
      fillFeiraLastBasket();
      renderPassport();
      document.body.classList.add('printing-passport');
      window.setTimeout(() => window.print(), 60);
    });
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-passport');
      document.body.classList.remove('printing-teacher');
    });
    window.addEventListener('beforeunload', saveState);

    // Pausa/reinicia animações em mudança de preferência
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.addEventListener) mq.addEventListener('change', () => location.reload());
  }

  function printTeacher() {
    const details = $$('.teacher-details');
    details.forEach((d) => { d.dataset.wasOpen = d.open ? '1' : ''; d.open = true; });
    document.body.classList.add('printing-teacher');
    window.setTimeout(() => {
      window.print();
      // afterprint restaura as classes; os detalhes permanecem abertos, o que é útil na leitura.
    }, 60);
  }

  function init() {
    if (!document.getElementById('screen-home')) return;
    document.documentElement.dataset.motion = reduceMotion ? 'reduce' : 'full';
    initEvents();
    initRive();
    switchView('student', { focus: false, scroll: false });
    setScreen('home', { focus: false, scroll: false, animate: false });
    updateShell();
    if (!storageAvailable) {
      const note = $('#storageNotice');
      if (note) note.hidden = false;
    }
    document.documentElement.dataset.app = 'ready';
  }

  window.AulaCapitulo1 = {
    getState: () => JSON.parse(JSON.stringify(state)),
    goTo: (screen) => setScreen(screen, { focus: false, scroll: false }),
    switchView: (view) => switchView(view, { focus: false, scroll: false }),
    reset: resetAll,
    getScreen: () => currentScreen,
    getView: () => currentView
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
