import * as migration_20261204_083602_initial from './20261204_083602_initial';

export const migrations = [
  {
    up: migration_20261204_083602_initial.up,
    down: migration_20261204_083602_initial.down,
    name: '20261204_083602_initial'
  },
];
