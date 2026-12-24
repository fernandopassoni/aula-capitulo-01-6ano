/* Feira da variedade — tabuleiro vertical em Phaser 3.90 (MIT).
   O jogo foi desenhado para celular: 360x286, cartas em grade 2x2 e alvos de toque confortáveis.
   Os ícones Twemoji chegam como data URLs locais; a cesta e o botão de conferir ficam no DOM. */
(function () {
  'use strict';

  if (!window.Phaser) return;

  const W = 360;
  const H = 286;
  const INK = 0x173f35;
  const PAPER = 0xfffdf7;
  const GROUP_VALUES = {
    energia: 0xf3ca62,
    construcao: 0xef8d6d,
    protecao: 0x539b78,
    hidratacao: 0x7cc3dc
  };
  const GROUP_LABELS = {
    energia: 'ENERGIA',
    construcao: 'CONSTRUÇÃO',
    protecao: 'PROTEÇÃO',
    hidratacao: 'HIDRATAÇÃO'
  };
  const GROUP_ORDER = ['energia', 'construcao', 'protecao', 'hidratacao'];

  class FeiraScene extends Phaser.Scene {
    constructor(api) {
      super({ key: 'FeiraScene' });
      this.api = api;
      this.cards = {};
      this.selection = [];
      this.selectedSet = new Set();
    }

    preload() {
      this.api.foods.forEach((food) => {
        this.load.svg('food-' + food.id, food.icon, { width: 80, height: 80 });
      });
    }

    create() {
      this.cameras.main.setBackgroundColor(0xfbf7ee);
      this.input.setTopOnly(true);

      this.add.text(10, 5, 'Toque nas cartas para escolher.', {
        fontFamily: 'Nunito Sans Variable, Nunito Sans, sans-serif',
        fontSize: '13px',
        color: '#285247',
        fontStyle: 'bold'
      }).setOrigin(0, 0);

      const groupCenterX = [92, 268];
      const groupLabelY = [41, 158];
      const groupCardsY = [93, 210];

      FOOD_GROUPS.forEach((group, groupIndex) => {
        const col = groupIndex % 2;
        const row = groupIndex < 2 ? 0 : 1;
        const gx = groupCenterX[col];
        const ly = groupLabelY[row];
        const cy = groupCardsY[row];

        const labelBg = this.add.graphics();
        labelBg.fillStyle(GROUP_VALUES[group.group], 1);
        labelBg.lineStyle(1.5, INK, 1);
        labelBg.fillRoundedRect(gx - 76, ly - 12, 152, 24, 12);
        labelBg.strokeRoundedRect(gx - 76, ly - 12, 152, 24, 12);
        this.add.text(gx, ly, GROUP_LABELS[group.group], {
          fontFamily: 'Nunito Sans Variable, Nunito Sans, sans-serif',
          fontSize: '13px',
          color: '#173f35',
          fontStyle: 'bold'
        }).setOrigin(0.5);

        group.foods.forEach((food, foodIndex) => {
          const x = gx + (foodIndex === 0 ? -42 : 42);
          this.createFoodCard(food, x, cy);
        });
      });

      this.add.text(180, 272, 'Cada carta vale um território.', {
        fontFamily: 'Nunito Sans Variable, Nunito Sans, sans-serif',
        fontSize: '11.5px',
        color: '#5c6862',
        fontStyle: 'bold'
      }).setOrigin(0.5);

      this.applySelection([]);
      this.api._onSceneReady(this);
    }

    createFoodCard(food, x, y) {
      const container = this.add.container(x, y);
      const shadow = this.add.graphics();
      shadow.fillStyle(INK, 0.14);
      shadow.fillRoundedRect(-39, -40, 78, 80, 14);
      shadow.setPosition(3, 3);
      container.add(shadow);

      const bg = this.add.graphics();
      bg.fillStyle(PAPER, 1);
      bg.lineStyle(1.8, INK, 1);
      bg.fillRoundedRect(-39, -40, 78, 80, 14);
      bg.strokeRoundedRect(-39, -40, 78, 80, 14);
      bg.fillStyle(GROUP_VALUES[food.group], 0.95);
      bg.fillRoundedRect(-39, -40, 78, 8, { tl: 14, tr: 14, bl: 0, br: 0 });
      container.add(bg);

      const icon = this.add.image(0, -7, 'food-' + food.id).setDisplaySize(32, 32);
      container.add(icon);

      const label = this.add.text(0, 12, food.name, {
        fontFamily: 'Nunito Sans Variable, Nunito Sans, sans-serif',
        fontSize: '14px',
        color: '#173f35',
        fontStyle: 'bold'
      }).setOrigin(0.5, 0);
      container.add(label);

      const checkBg = this.add.graphics();
      checkBg.fillStyle(0x23674d, 1);
      checkBg.fillCircle(29, -31, 9);
      const check = this.add.text(29, -31, '✓', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '13px',
        color: '#ffffff',
        fontStyle: 'bold'
      }).setOrigin(0.5);
      check.setVisible(false);
      checkBg.setVisible(false);
      container.add(checkBg);
      container.add(check);

      const zone = this.add.zone(0, 0, 78, 80).setInteractive({ useHandCursor: true });
      container.add(zone);

      zone.on('pointerover', () => {
        if (!this.selectedSet.has(food.id)) {
          this.tweens.add({ targets: container, scale: 1.04, duration: 110, ease: 'Power2.out' });
        }
      });
      zone.on('pointerout', () => {
        this.tweens.add({ targets: container, scale: this.selectedSet.has(food.id) ? 0.97 : 1, duration: 110, ease: 'Power2.out' });
      });
      zone.on('pointerdown', () => {
        this.api.onToggle(food.id);
      });

      this.cards[food.id] = { container, check, checkBg };
    }

    applySelection(ids) {
      this.selection = ids.slice(0, 4);
      this.selectedSet = new Set(this.selection);
      Object.keys(this.cards).forEach((id) => {
        const card = this.cards[id];
        const selected = this.selectedSet.has(id);
        card.check.setVisible(selected);
        card.checkBg.setVisible(selected);
        card.container.setScale(selected ? 0.97 : 1);
      });
    }

    celebrate() {
      const selected = this.selection.map((id) => this.cards[id]).filter(Boolean);
      if (!selected.length) return;
      selected.forEach((card, index) => {
        this.tweens.add({
          targets: card.container,
          scale: { from: 0.97, to: 1.05 },
          yoyo: true,
          duration: 160,
          delay: index * 45,
          ease: 'Sine.easeInOut',
          onComplete: () => card.container.setScale(0.97)
        });
      });
      this.cameras.main.flash(240, 243, 202, 98);
    }
  }

  // Agrupa os alimentos na ordem visual das linhas do tabuleiro.
  const FOOD_GROUPS = (function () {
    const order = [];
    GROUP_ORDER.forEach((groupId) => {
      order.push({
        group: groupId,
        foods: (window.FEIRA_FOODS || []).filter((food) => food.group === groupId)
      });
    });
    return order;
  })();

  window.FeiraGame = {
    mount(options) {
      const parent = typeof options.parent === 'string' ? document.getElementById(options.parent) : options.parent;
      if (!parent) return null;

      window.FEIRA_FOODS = options.foods;
      // A ordem é definida depois de receber os dados do app.
      const groups = [];
      GROUP_ORDER.forEach((groupId) => {
        groups.push({
          group: groupId,
          foods: options.foods.filter((food) => food.group === groupId)
        });
      });
      FOOD_GROUPS.length = 0;
      groups.forEach((g) => FOOD_GROUPS.push(g));

      const api = {
        foods: options.foods,
        onToggle: options.onToggle,
        _scene: null,
        _onSceneReady(scene) {
          api._scene = scene;
          if (typeof options.onReady === 'function') options.onReady();
        }
      };

      let game;
      try {
        game = new Phaser.Game({
          type: Phaser.AUTO,
          parent,
          width: W,
          height: H,
          backgroundColor: '#fbf7ee',
          banner: false,
          render: { antialias: true, roundPixels: false, transparent: false },
          scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
          scene: new FeiraScene(api)
        });
      } catch (error) {
        if (typeof options.onError === 'function') options.onError(error);
        return null;
      }

      const external = {
        setSelection(ids) {
          if (api._scene) api._scene.applySelection(ids);
        },
        celebrate() {
          if (api._scene) api._scene.celebrate();
        },
        pause() {
          if (game.scene.isActive('FeiraScene')) game.scene.pause('FeiraScene');
        },
        resume() {
          if (game.scene.isPaused('FeiraScene')) game.scene.resume('FeiraScene');
        },
        destroy() {
          try { game.destroy(true); } catch (_) {}
        }
      };
      return external;
    }
  };
})();
