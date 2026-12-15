import rockData from "../data/rocks.json";

export interface Range {
  min: number;
  max: number;
  unit: string;
  note?: string;
}

export interface Rock {
  id: string;
  name: string;
  aliases?: string[];
  class: "igneous" | "sedimentary" | "metamorphic";
  subclass?: string;
  formation: {
    process: string;
    environment: string;
    protolith?: string;
    metamorphic_grade?: string;
  };
  composition: {
    major_minerals: { mineral: string; percent_min?: number; percent_max?: number }[];
    accessory_minerals?: string[];
    chemistry_note?: string;
  };
  texture: { description: string; grain_size?: string; fabric?: string; colour?: string };
  physical: {
    density: Range;
    porosity: Range;
    water_absorption?: Range;
    mohs_hardness?: Range;
  };
  mechanical: {
    ucs: Range;
    tensile_strength: Range;
    youngs_modulus: Range;
    poissons_ratio: Range;
    friction_angle_intact?: Range;
  };
  geotechnical: {
    isrm_strength_class: string;
    weathering_behaviour?: string;
    discontinuities?: string;
    engineering_uses: string[];
    hazards: string[];
  };
  occurrences?: string[];
  references: string[];
}

export const rocks = rockData as Rock[];

export const rockClasses = ["igneous", "sedimentary", "metamorphic"] as const;

export function formatRange(range?: Range): string {
  if (!range) return "–";
  const value = range.min === range.max ? `${range.min}` : `${range.min}–${range.max}`;
  return range.unit === "-" ? value : `${value} ${range.unit}`;
}
