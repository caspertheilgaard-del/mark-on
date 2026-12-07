import * as migration_20261204_083602_initial from './20261204_083602_initial';
import * as migration_20261207_194915_s3_objektnoegle from './20261207_194915_s3_objektnoegle';

export const migrations = [
  {
    up: migration_20261204_083602_initial.up,
    down: migration_20261204_083602_initial.down,
    name: '20261204_083602_initial',
  },
  {
    up: migration_20261207_194915_s3_objektnoegle.up,
    down: migration_20261207_194915_s3_objektnoegle.down,
    name: '20261207_194915_s3_objektnoegle'
  },
];
