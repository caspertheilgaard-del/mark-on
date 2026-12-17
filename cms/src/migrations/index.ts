import * as migration_20261204_083602_initial from './20261204_083602_initial';
import * as migration_20261207_194915_s3_objektnoegle from './20261207_194915_s3_objektnoegle';
import * as migration_20261210_063255_seo_visning_viderestillinger from './20261210_063255_seo_visning_viderestillinger';
import * as migration_20261210_065133_indholdssamlinger from './20261210_065133_indholdssamlinger';
import * as migration_20261210_073856_sidetrae_links_tekst from './20261210_073856_sidetrae_links_tekst';
import * as migration_20261210_075304_billeder_filer from './20261210_075304_billeder_filer';
import * as migration_20261210_084745_kontakt_drift from './20261210_084745_kontakt_drift';
import * as migration_20261210_085750_preview from './20261210_085750_preview';
import * as migration_20261211_064124_klassisk_produktside from './20261211_064124_klassisk_produktside';
import * as migration_20261211_102501_produkt_detaljer from './20261211_102501_produkt_detaljer';
import * as migration_20261217_083309_mapper from './20261217_083309_mapper';
import * as migration_20261217_084520_ai_maerke from './20261217_084520_ai_maerke';

export const migrations = [
  {
    up: migration_20261204_083602_initial.up,
    down: migration_20261204_083602_initial.down,
    name: '20261204_083602_initial',
  },
  {
    up: migration_20261207_194915_s3_objektnoegle.up,
    down: migration_20261207_194915_s3_objektnoegle.down,
    name: '20261207_194915_s3_objektnoegle',
  },
  {
    up: migration_20261210_063255_seo_visning_viderestillinger.up,
    down: migration_20261210_063255_seo_visning_viderestillinger.down,
    name: '20261210_063255_seo_visning_viderestillinger',
  },
  {
    up: migration_20261210_065133_indholdssamlinger.up,
    down: migration_20261210_065133_indholdssamlinger.down,
    name: '20261210_065133_indholdssamlinger',
  },
  {
    up: migration_20261210_073856_sidetrae_links_tekst.up,
    down: migration_20261210_073856_sidetrae_links_tekst.down,
    name: '20261210_073856_sidetrae_links_tekst',
  },
  {
    up: migration_20261210_075304_billeder_filer.up,
    down: migration_20261210_075304_billeder_filer.down,
    name: '20261210_075304_billeder_filer',
  },
  {
    up: migration_20261210_084745_kontakt_drift.up,
    down: migration_20261210_084745_kontakt_drift.down,
    name: '20261210_084745_kontakt_drift',
  },
  {
    up: migration_20261210_085750_preview.up,
    down: migration_20261210_085750_preview.down,
    name: '20261210_085750_preview',
  },
  {
    up: migration_20261211_064124_klassisk_produktside.up,
    down: migration_20261211_064124_klassisk_produktside.down,
    name: '20261211_064124_klassisk_produktside',
  },
  {
    up: migration_20261211_102501_produkt_detaljer.up,
    down: migration_20261211_102501_produkt_detaljer.down,
    name: '20261211_102501_produkt_detaljer',
  },
  {
    up: migration_20261217_083309_mapper.up,
    down: migration_20261217_083309_mapper.down,
    name: '20261217_083309_mapper',
  },
  {
    up: migration_20261217_084520_ai_maerke.up,
    down: migration_20261217_084520_ai_maerke.down,
    name: '20261217_084520_ai_maerke'
  },
];
