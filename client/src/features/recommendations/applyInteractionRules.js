import { recommendationConfig } from '../../data/recommendationConfig.js';

function strongPreference(preference, threshold) {
  return preference && preference.desired >= threshold && preference.importance >= threshold;
}

export function applyInteractionRules(instrument, preferences, categoryFit) {
  const config = recommendationConfig.interactions;
  const interactions = [];
  const quiet = preferences.practical.volumeControl;
  const apartment = preferences.lifestyle.apartmentSuitability;

  if (strongPreference(quiet, config.highImportance)
    && strongPreference(apartment, config.highImportance)
    && instrument.practical.naturalVolume >= recommendationConfig.constraints.naturalVolumeThreshold
    && instrument.practical.volumeControl <= recommendationConfig.constraints.poorVolumeControlThreshold) {
    interactions.push({
      factor: 'quietApartmentLoudInstrument',
      label: 'Loud practice is difficult in a quiet apartment',
      adjustment: -config.apartmentLoudPenalty,
    });
  }

  if (strongPreference(preferences.goals.accompanyVocals, config.highImportance)
    && strongPreference(preferences.goals.songwriting, config.highImportance)) {
    const combinedFit = Math.min(
      instrument.musicalRoles.singingAccompaniment,
      instrument.musicalRoles.songwritingUtility,
    );
    interactions.push({
      factor: 'singingSongwritingSynergy',
      label: 'Supports singing and songwriting together',
      adjustment: config.singingSongwritingBonus * combinedFit,
    });
  }

  const genreFactors = categoryFit.factors.filter((factor) => factor.factor.startsWith('genres.'));
  if (strongPreference(preferences.goals.playInBand, config.highImportance)
    && genreFactors.length > 0) {
    const genreShare = genreFactors.reduce((sum, factor) => sum + factor.importance, 0);
    const genreFit = genreFactors.reduce((sum, factor) => sum + factor.fit * factor.importance / genreShare, 0);
    if (instrument.musicalRoles.ensemblePotential >= config.highImportance && genreFit >= config.highImportance) {
      interactions.push({
        factor: 'bandGenreSynergy',
        label: 'Strong band role in preferred music',
        adjustment: config.bandGenreBonus * Math.min(instrument.musicalRoles.ensemblePotential, genreFit),
      });
    }
  }

  const rawAdjustment = interactions.reduce((sum, interaction) => sum + interaction.adjustment, 0);
  const adjustment = Math.min(config.maxBonus, Math.max(-config.maxPenalty, rawAdjustment));
  if (rawAdjustment !== adjustment && rawAdjustment !== 0) {
    const scale = adjustment / rawAdjustment;
    return { adjustment, interactions: interactions.map((item) => ({ ...item, adjustment: item.adjustment * scale })) };
  }
  return { adjustment, interactions };
}
