/* ============================================================
   Personalisation engine
   Turns a farm profile into a tailored agronomic plan.
   ============================================================ */
import { SPECIES, SPECIES_LIST, getSpecies, getVariety } from './data/species/index.js';
import {
  REGIONS,
  SOILS,
  IRRIGATIONS,
  METHODS,
  EXTRA_TASKS,
  SEASON_FACTOR,
  MONTH_SEASONS
} from './data/reference.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const round1 = value => Math.round(value * 10) / 10;

export function pick(value, lang = 'ar') {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.ar ?? '';
}

export function suitabilityLabel(score) {
  if (score >= 80) return 'excellent';
  if (score >= 65) return 'good';
  if (score >= 50) return 'fair';
  return 'poor';
}

export function stageIndexFor(species, progress) {
  const stages = species.stages;
  let index = 0;
  for (let i = 0; i < stages.length; i += 1) {
    if (progress >= stages[i].at) index = i;
  }
  return index;
}

function yearsSince(monthValue) {
  if (!monthValue) return 0;
  const parts = String(monthValue).split('-').map(Number);
  const year = parts[0];
  const month = parts[1] || 1;
  if (!Number.isFinite(year) || !Number.isFinite(month)) return 0;
  const planted = new Date(year, month - 1, 1);
  const now = new Date();
  return Math.max(0, (now - planted) / (365.25 * 24 * 3600 * 1000));
}

function waterScoreFor(species, region, irrigation) {
  const available = region.rain + irrigation.supplement;
  const ratio = available / species.idealRain;
  if (ratio < 1) return Math.round(clamp(100 - (1 - ratio) * 70, 20, 100));
  return Math.round(clamp(100 - Math.min(0.4, ratio - 1) * 25, 75, 100));
}

export function normalizeProfile(input = {}) {
  const species = getSpecies(input.treeId);
  const variety = getVariety(species, input.varietyId);
  const method = species.methods.includes(input.methodId) ? input.methodId : species.defaultMethod;
  const now = new Date();
  const defaultMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  return {
    farmName: String(input.farmName || '').trim().slice(0, 60),
    treeId: species.id,
    varietyId: variety.id,
    regionId: REGIONS[input.regionId] ? input.regionId : 'capbon',
    soilId: SOILS[input.soilId] ? input.soilId : 'loam',
    irrigationId: IRRIGATIONS[input.irrigationId] ? input.irrigationId : 'drip',
    methodId: method,
    plantingDate: /^\d{4}-\d{2}$/.test(String(input.plantingDate || '')) ? input.plantingDate : defaultMonth,
    treeCount: clamp(Math.round(Number(input.treeCount) || 20), 1, 100000),
    area: clamp(Number(input.area) || 1, 0.1, 10000),
    createdAt: input.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export function buildPlan(profileInput) {
  const profile = normalizeProfile(profileInput);
  const species = getSpecies(profile.treeId);
  const variety = getVariety(species, profile.varietyId);
  const region = REGIONS[profile.regionId];
  const soil = SOILS[profile.soilId];
  const irrigation = IRRIGATIONS[profile.irrigationId];
  const method = METHODS[profile.methodId];

  const climateScore = species.climates[region.climate] ?? 60;
  const soilScore = species.soils[soil.id] ?? 60;
  const waterScore = waterScoreFor(species, region, irrigation);
  const methodScore = species.methods.includes(method.id) ? 100 : 55;

  const suitability = Math.round(
    climateScore * 0.35 + soilScore * 0.2 + waterScore * 0.3 + methodScore * 0.15
  );
  const growthFactor = clamp(0.65 + (suitability / 100) * 0.5, 0.65, 1.15);
  const timelineYears = Math.max(2, round1(species.matureYears / growthFactor));
  const firstHarvest = Math.max(1, Math.round(species.firstHarvest / growthFactor));

  const soilFactor = 1.1 - soil.retention * 0.3;
  const water = {};
  let annualPerTree = 0;
  Object.entries(SEASON_FACTOR).forEach(([season, factor]) => {
    const liters = Math.round(
      species.waterBase * factor * soilFactor / irrigation.efficiency
    );
    water[season] = liters;
    annualPerTree += liters * 13;
  });
  annualPerTree = Math.round(annualPerTree);
  const annualTotal = Math.round(annualPerTree * profile.treeCount / 1000);

  const ageYears = yearsSince(profile.plantingDate);
  const planned = new Date(`${profile.plantingDate}-01T00:00:00`) > new Date();
  const progress = planned ? 0 : clamp(ageYears / timelineYears, 0, 1);
  const currentStage = stageIndexFor(species, progress);

  const extras = EXTRA_TASKS.filter(task => {
    try {
      return task.when({ region, soil, irrigation, species });
    } catch {
      return false;
    }
  });

  const months = species.calendar.map((month, index) => {
    const tasks = month.tasks.map((task, taskIndex) => ({
      id: `${species.id}-m${index}-t${taskIndex}`,
      month: index,
      cat: task.cat,
      text: task.text,
      extra: false
    }));
    extras
      .filter(task => task.month === index)
      .forEach(task => {
        tasks.push({
          id: `extra-${task.id}`,
          month: index,
          cat: task.cat,
          text: task.text,
          extra: true
        });
      });
    return {
      index,
      season: MONTH_SEASONS[index],
      tasks,
      tip: month.tip
    };
  });

  const tasks = months.flatMap(month => month.tasks);

  const warnings = [];
  if (waterScore < 65) warnings.push('water');
  if (region.salinity >= 0.5 && species.salinity <= 3) warnings.push('salinity');
  if (region.frost >= 0.3 && species.frost <= 2) warnings.push('frost');
  if (soil.id === 'calcareous' && species.id === 'citrus') warnings.push('lime');
  if (!species.methods.includes(method.id)) warnings.push('method');

  const density = Math.round(10000 / (species.spacing * species.spacing));

  return {
    profile,
    species,
    variety,
    region,
    soil,
    irrigation,
    method,
    scores: { climate: climateScore, soil: soilScore, water: waterScore, method: methodScore },
    suitability,
    suitabilityKey: suitabilityLabel(suitability),
    growthFactor,
    timelineYears,
    firstHarvest,
    water,
    annualPerTree,
    annualTotal,
    ageYears: round1(ageYears),
    planned,
    progress,
    currentStage,
    months,
    tasks,
    warnings,
    density
  };
}

export function emptyPlan() {
  return buildPlan({
    farmName: '',
    treeId: 'olive',
    varietyId: 'chemlali',
    regionId: 'capbon',
    soilId: 'loam',
    irrigationId: 'drip',
    methodId: 'nursery',
    treeCount: 20,
    area: 1
  });
}

export { SPECIES, SPECIES_LIST, REGIONS, SOILS, IRRIGATIONS, METHODS };
