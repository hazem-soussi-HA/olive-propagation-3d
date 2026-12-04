import olive from './olive.js';
import almond from './almond.js';
import fig from './fig.js';
import pomegranate from './pomegranate.js';
import citrus from './citrus.js';
import datepalm from './datepalm.js';

export const SPECIES = { olive, almond, fig, pomegranate, citrus, datepalm };
export const SPECIES_LIST = [olive, almond, fig, pomegranate, citrus, datepalm];

export function getSpecies(id) {
  return SPECIES[id] || olive;
}

export function getVariety(species, id) {
  return species.varieties.find(variety => variety.id === id) || species.varieties[0];
}
