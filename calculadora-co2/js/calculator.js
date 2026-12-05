import { MODES } from "./data.js";

export function calculateTrip({
  distanceKm,
  modeId,
  passengers = 1,
  roundTrip = false,
  creditPricePerTonne
}) {
  const mode = MODES.find((item) => item.id === modeId);

  if (!mode) {
    throw new RangeError(`Modalidade de transporte desconhecida: ${modeId}`);
  }

  const totalDistanceKm = distanceKm * (roundTrip ? 2 : 1);
  const emissionsKgPerPerson = mode.unit === "vehicle-km"
    ? (totalDistanceKm * mode.factor) / passengers
    : totalDistanceKm * mode.factor;
  const emissionsKgTotal = mode.unit === "vehicle-km"
    ? totalDistanceKm * mode.factor
    : emissionsKgPerPerson * passengers;
  const emissionsTonnes = emissionsKgTotal / 1000;

  return {
    totalDistanceKm,
    emissionsKgPerPerson,
    emissionsKgTotal,
    emissionsTonnes,
    creditEquivalent: emissionsTonnes,
    estimatedOffsetCost: emissionsTonnes * creditPricePerTonne,
    factor: mode.factor,
    factorDescription: mode.description,
    modeLabel: mode.label,
    passengers
  };
}
