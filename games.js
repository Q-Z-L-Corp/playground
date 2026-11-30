'use strict';

globalThis.playgroundGames = Object.freeze([
  {
    id: 'apex-circuit',
    title: 'Apex Circuit',
    category: 'Racing',
    players: '1 player',
    input: 'Keyboard + touch',
    color: 'peach',
    artwork: 'assets/apex-circuit.svg',
    description: 'Chase the pack. Find your racing line. Three laps, three rivals, one checkered flag.',
    controls: 'Click Start the race. W / Up accelerates, A / D or Left / Right steers, S / Down brakes, and Shift boosts. P pauses and R restarts. On-screen driving controls appear on smaller screens.'
  },
  {
    id: 'turbo-duel',
    title: 'Turbo Duel',
    category: 'Local multiplayer',
    players: '2 players',
    input: 'Shared keyboard',
    color: 'lavender',
    artwork: 'assets/turbo-duel.svg',
    description: 'Grab a friend and share a keyboard. Hit the boost pads and race to three laps.',
    controls: 'Press Space to start. Player 1: W / S for gas and brake, A / D to steer, Left Shift for nitro. Player 2: Up / Down for gas and brake, Left / Right to steer, Enter for nitro. First to three laps wins. Space starts a rematch. A keyboard is required for both players.'
  },
  {
    id: 'meridian-duel',
    title: 'Meridian: The Oath Duel',
    category: 'Boss battle',
    players: '1 player',
    input: 'Keyboard + buttons',
    color: 'blue',
    artwork: 'assets/meridian-duel.svg',
    description: 'Protect the observatory. Read your rival, time your guard, and keep your oath.',
    controls: 'Click Begin Duel. A / D or Left / Right moves, J strikes, hold K to guard, Space dodges, and Esc pauses. Guard against Lunge and Sweep, then counterattack. Dodge Heavy attacks. On-screen buttons are also available.'
  },
  {
    id: 'greenhold',
    title: 'Greenhold',
    category: 'Build & defend',
    players: '1 player',
    input: 'Mouse + touch',
    color: 'sage',
    artwork: 'assets/greenhold.svg',
    description: 'Build a castle from the ground up. Recruit your guards and hold off the raiders.',
    controls: 'Choose a building tool and click or tap the meadow to place it. Gather supplies, build the castle goals, and recruit four soldiers. When your castle is ready, start a raid; your guards fight automatically. Keys 1 through 9 switch tools. Undo removes your last build.'
  }
]);
