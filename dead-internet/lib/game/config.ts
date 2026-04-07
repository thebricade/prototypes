export const GAME_CONFIG = {
  totalCards: 12,
  angelCards: 6,
  devilCards: 6,
  minValue: 1,
  maxValue: 30,

  // How many cards are available to play after role + target are revealed
  get playableCards() {
    return this.totalCards - 2;
  },
} as const;
