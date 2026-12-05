import { DEFAULT_CREDIT_PRICE_BRL, MODES } from "./data.js";
import { calculateTrip } from "./calculator.js";

const form = document.querySelector("#trip-form");
const distanceInput = document.querySelector("#distance");
const modeInput = document.querySelector("#mode");
const passengersInput = document.querySelector("#passengers");
const passengersLabel = document.querySelector("#passengers-label");
const passengersHint = document.querySelector("#passengers-hint");
const roundTripInput = document.querySelector("#round-trip");
const creditPriceInput = document.querySelector("#credit-price");
const errorMessage = document.querySelector("#form-error");
const totalEmissions = document.querySelector("#total-emissions");
const perPerson = document.querySelector("#per-person");
const creditAmount = document.querySelector("#credit-amount");
const offsetCost = document.querySelector("#offset-cost");
const currentYear = document.querySelector("#current-year");

const numberFormatter = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 3
});

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function showError(message, input) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

function clearErrors() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  form.querySelectorAll("[aria-invalid='true']").forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
}

function readNumber(input, label, { minimum, maximum, integer = false }) {
  const value = input.valueAsNumber;

  if (!Number.isFinite(value)) {
    showError(`Informe ${label.toLowerCase()} usando um número válido.`, input);
    return null;
  }

  if (value < minimum || value > maximum) {
    showError(`${label} deve estar entre ${numberFormatter.format(minimum)} e ${numberFormatter.format(maximum)}.`, input);
    return null;
  }

  if (integer && !Number.isInteger(value)) {
    showError(`${label} deve ser um número inteiro.`, input);
    return null;
  }

  input.removeAttribute("aria-invalid");
  return value;
}

function updatePassengerField() {
  const mode = MODES.find((item) => item.id === modeInput.value);
  const isVehicle = mode?.unit === "vehicle-km";
  passengersInput.required = true;
  passengersLabel.textContent = isVehicle ? "Pessoas no carro" : "Pessoas na viagem";
  passengersHint.textContent = isVehicle
    ? "As emissões do veículo serão divididas entre as pessoas."
    : "As emissões por passageiro serão somadas para o grupo.";
}

function renderResult(result) {
  totalEmissions.textContent = numberFormatter.format(result.emissionsKgTotal);
  perPerson.textContent = `${numberFormatter.format(result.emissionsKgPerPerson)} kg CO₂e por pessoa · ${result.modeLabel} · ${numberFormatter.format(result.totalDistanceKm)} km`;
  creditAmount.textContent = `${numberFormatter.format(result.creditEquivalent)} tCO₂e`;
  offsetCost.textContent = currencyFormatter.format(result.estimatedOffsetCost);
}

function handleSubmit(event) {
  event.preventDefault();
  clearErrors();

  const distanceKm = readNumber(distanceInput, "Distância", { minimum: 0.1, maximum: 40000 });
  if (distanceKm === null) return;

  const mode = MODES.find((item) => item.id === modeInput.value);
  if (!mode) {
    showError("Selecione uma modalidade de transporte válida.", modeInput);
    return;
  }

  const passengers = readNumber(passengersInput, "Pessoas na viagem", {
    minimum: 1,
    maximum: 99,
    integer: true
  });
  if (passengers === null) return;

  const creditPricePerTonne = readNumber(creditPriceInput, "Preço do crédito", {
    minimum: 0,
    maximum: 100000
  });
  if (creditPricePerTonne === null) return;

  renderResult(calculateTrip({
    distanceKm,
    modeId: mode.id,
    passengers,
    roundTrip: roundTripInput.checked,
    creditPricePerTonne
  }));
}

modeInput.addEventListener("change", updatePassengerField);
form.addEventListener("submit", handleSubmit);
currentYear.textContent = String(new Date().getFullYear());
creditPriceInput.value = String(DEFAULT_CREDIT_PRICE_BRL);
updatePassengerField();
renderResult(calculateTrip({
  distanceKm: Number(distanceInput.value),
  modeId: modeInput.value,
  passengers: Number(passengersInput.value),
  roundTrip: roundTripInput.checked,
  creditPricePerTonne: DEFAULT_CREDIT_PRICE_BRL
}));
