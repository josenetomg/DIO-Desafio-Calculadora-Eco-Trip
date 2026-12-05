export const MODES = Object.freeze([
  {
    id: "car-gasoline",
    label: "Carro a gasolina",
    factor: 0.1925,
    unit: "vehicle-km",
    description: "kg CO₂e por veículo-km"
  },
  {
    id: "car-diesel",
    label: "Carro a diesel",
    factor: 0.175,
    unit: "vehicle-km",
    description: "kg CO₂e por veículo-km"
  },
  {
    id: "bus",
    label: "Ônibus",
    factor: 0.105,
    unit: "passenger-km",
    description: "kg CO₂e por passageiro-km"
  },
  {
    id: "train",
    label: "Trem ou metrô",
    factor: 0.041,
    unit: "passenger-km",
    description: "kg CO₂e por passageiro-km"
  },
  {
    id: "flight",
    label: "Avião",
    factor: 0.255,
    unit: "passenger-km",
    description: "kg CO₂e por passageiro-km"
  },
  {
    id: "bicycle",
    label: "Bicicleta ou caminhada",
    factor: 0,
    unit: "passenger-km",
    description: "sem emissões diretas de deslocamento"
  }
]);

export const DEFAULT_CREDIT_PRICE_BRL = 75;
