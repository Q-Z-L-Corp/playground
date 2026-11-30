'use strict';

(() => {
  const games = globalThis.playgroundGames;
  const grid = document.getElementById('game-grid');
  if (grid) {
    for (const [index, game] of games.entries()) {
      const card = document.createElement('a');
      card.className = `game-card ${game.color}`;
      card.href = `play.html?game=${game.id}`;
      card.setAttribute('aria-label', `Play ${game.title}, ${game.players}`);
      const art = document.createElement('div');
      art.className = 'card-art';
      const image = document.createElement('img');
      image.src = game.artwork;
      image.alt = '';
      image.width = 560;
      image.height = 320;
      const number = document.createElement('span');
      number.className = 'game-number';
      number.textContent = `0${index + 1}`;
      const badge = document.createElement('span');
      badge.className = 'player-badge';
      badge.textContent = game.players;
      art.append(image, number, badge);
      const body = document.createElement('div');
      body.className = 'card-body';
      const category = document.createElement('p');
      category.className = 'eyebrow';
      category.textContent = game.category;
      const title = document.createElement('h3');
      title.textContent = game.title;
      const description = document.createElement('p');
      description.className = 'card-description';
      description.textContent = game.description;
      const footer = document.createElement('div');
      footer.className = 'card-footer';
      const input = document.createElement('span');
      input.textContent = game.input;
      const play = document.createElement('span');
      play.className = 'play-label';
      play.textContent = 'Let\'s play \u2197';
      footer.append(input, play);
      body.append(category, title, description, footer);
      card.append(art, body);
      grid.append(card);
    }
    return;
  }

  const stage = document.getElementById('player');
  if (!stage) return;
  const id = new URLSearchParams(location.search).get('game');
  const game = games.find(candidate => candidate.id === id);
  const message = document.getElementById('player-message');
  if (!game) {
    if (id !== null) {
      document.getElementById('game-title').textContent = 'Game not found';
      message.firstChild.textContent = 'That game is not in this collection. Visit the ';
    }
    return;
  }

  const path = `games/${game.id}/index.html`;
  document.title = `${game.title} | Paul & Grayson's Playground`;
  document.getElementById('game-title').textContent = game.title;
  document.getElementById('game-category').textContent = `${game.category} / ${game.players}`;
  document.getElementById('game-controls').textContent = game.controls;
  document.getElementById('direct-link').href = path;
  const frame = document.createElement('iframe');
  frame.title = game.title;
  frame.src = path;
  frame.setAttribute('allowfullscreen', '');
  frame.addEventListener('load', () => {
    frame.contentWindow.focus();
  });
  stage.append(frame);
  stage.hidden = false;
  document.getElementById('game-info').hidden = false;
  message.hidden = true;

  const fullscreen = document.getElementById('fullscreen-button');
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await stage.requestFullscreen();
      }
      frame.contentWindow.focus();
    } catch (error) {
      message.textContent = `Fullscreen could not open: ${error.message}. You can still play below or open the game on its own.`;
      message.hidden = false;
    }
  });
  document.addEventListener('fullscreenchange', () => {
    fullscreen.textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
  });
})();
