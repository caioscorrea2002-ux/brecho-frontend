
const AGE_RANGES = {
  1: "Recém-nascido (0–3 meses)",
  2: "Bebê (3–12 meses)",
  3: "Primeira infância (1–3 anos)",
  4: "Infantil (4–7 anos)",
  5: "Juvenil (8–14 anos)",
  6: "Adulto (15+ anos)",
};

export function getAgeRangeLabel(value) {
  return AGE_RANGES[Number(value)] ?? "Não informado";
}
