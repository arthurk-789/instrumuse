import { recommendationConfig } from '../../data/recommendationConfig.js';

function activePreference(preference, config) {
  return preference && preference.desired >= config.highDesire && preference.importance >= config.highImportance;
}

export function applyConstraints(instrument, preferences) {
  const config = recommendationConfig.constraints;
  const constraints = [];
  const budget = preferences.practical.startingCost;
  const cost = instrument.practical.startingCost;

  if (budget && budget.maximum < cost.minimum) {
    constraints.push({
      factor: 'startingCost',
      label: 'Below the realistic minimum starting cost',
      conflict: true,
      severity: 'high',
      adjustment: -config.budgetBelowMinimumPenalty * budget.importance,
      details: { budget: budget.maximum, minimum: cost.minimum, typical: cost.typical },
    });
  } else if (budget && budget.maximum < cost.typical) {
    constraints.push({
      factor: 'startingCost',
      label: 'Typical beginner setup may stretch the budget',
      conflict: false,
      severity: 'medium',
      adjustment: 0,
      details: { budget: budget.maximum, minimum: cost.minimum, typical: cost.typical },
    });
  }

  const headphones = preferences.practical.headphoneSupport;
  if (headphones?.required && !instrument.practical.headphoneSupport) {
    constraints.push({
      factor: 'headphoneSupport',
      label: 'Headphone practice is not normally supported',
      conflict: true,
      severity: 'high',
      adjustment: -config.missingHeadphonesPenalty * headphones.importance,
    });
  }

  const space = preferences.practical.spaceEfficiency;
  if (activePreference(space, config) && instrument.practical.spaceEfficiency < config.spaceEfficiencyThreshold) {
    const shortfall = (config.spaceEfficiencyThreshold - instrument.practical.spaceEfficiency) / config.spaceEfficiencyThreshold;
    constraints.push({
      factor: 'spaceEfficiency',
      label: 'Needs more practice space than preferred',
      conflict: true,
      severity: 'high',
      adjustment: -config.spacePenalty * shortfall * space.importance,
    });
  }

  const quiet = preferences.practical.volumeControl;
  if (activePreference(quiet, config)
    && instrument.practical.naturalVolume > config.naturalVolumeThreshold
    && instrument.practical.volumeControl < config.poorVolumeControlThreshold) {
    const loudness = (instrument.practical.naturalVolume - config.naturalVolumeThreshold) / (1 - config.naturalVolumeThreshold);
    const lackOfControl = (config.poorVolumeControlThreshold - instrument.practical.volumeControl) / config.poorVolumeControlThreshold;
    constraints.push({
      factor: 'quietPractice',
      label: 'Hard to practice quietly',
      conflict: true,
      severity: 'high',
      adjustment: -config.noisePenalty * loudness * lackOfControl * quiet.importance,
    });
  }

  const rawAdjustment = constraints.reduce((sum, constraint) => sum + constraint.adjustment, 0);
  const adjustment = Math.max(-config.maxTotalPenalty, rawAdjustment);
  if (rawAdjustment < adjustment) {
    const scale = adjustment / rawAdjustment;
    return {
      adjustment,
      constraints: constraints.map((constraint) => ({
        ...constraint,
        adjustment: constraint.adjustment * scale,
      })),
    };
  }
  return { adjustment, constraints };
}
