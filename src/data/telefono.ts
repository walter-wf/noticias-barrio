// src/data/telefonos.ts
export interface TelefonoUtil {
  area: string;
  dato: string;
}

export const telefonosUtiles: TelefonoUtil[] = [
  { area: "Emergencias generales", dato: "911" },
  { area: "SAME / Urgencias médicas", dato: "107" },
  { area: "Defensa Civil / Tormentas", dato: "103" },
  { area: "Atención ciudadana / Reclamos", dato: "147" },
];