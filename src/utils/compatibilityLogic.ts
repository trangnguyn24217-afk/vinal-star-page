import type { VehicleFitmentRecord } from '../data/platformData';

export interface CompatibilityFilter {
  make?: string;
  model?: string;
  yearRange?: string;
  version?: string;
}

export function getUniqueMakes(records: VehicleFitmentRecord[]): string[] {
  return Array.from(new Set(records.map((r) => r.make))).sort((a, b) => a.localeCompare(b));
}

export function getModelsByMake(records: VehicleFitmentRecord[], make: string): string[] {
  if (!make) return [];
  return Array.from(
    new Set(records.filter((r) => r.make === make).map((r) => r.model))
  ).sort((a, b) => a.localeCompare(b));
}

export function getYearsByModel(
  records: VehicleFitmentRecord[],
  make: string,
  model: string
): string[] {
  if (!make || !model) return [];
  return Array.from(
    new Set(
      records
        .filter((r) => r.make === make && r.model === model)
        .map((r) => r.yearRange)
    )
  );
}

export function getVersionsByYear(
  records: VehicleFitmentRecord[],
  make: string,
  model: string,
  yearRange: string
): string[] {
  if (!make || !model || !yearRange) return [];
  return Array.from(
    new Set(
      records
        .filter((r) => r.make === make && r.model === model && r.yearRange === yearRange)
        .map((r) => r.version)
    )
  );
}

export function findVehicleCompatibility(
  records: VehicleFitmentRecord[],
  filter: CompatibilityFilter
): VehicleFitmentRecord[] {
  return records.filter((r) => {
    if (filter.make && r.make !== filter.make) return false;
    if (filter.model && r.model !== filter.model) return false;
    if (filter.yearRange && r.yearRange !== filter.yearRange) return false;
    if (filter.version && r.version !== filter.version) return false;
    return true;
  });
}

export function searchVehiclesByKeyword(
  records: VehicleFitmentRecord[],
  keyword: string
): VehicleFitmentRecord[] {
  const q = keyword.trim().toLowerCase();
  if (!q) return records;
  return records.filter((r) =>
    `${r.make} ${r.model} ${r.yearRange} ${r.version} ${r.cabinFilterDimensionMm}`
      .toLowerCase()
      .includes(q)
  );
}
