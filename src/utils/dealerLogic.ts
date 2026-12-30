import type { DealerRecord } from '../data/brandHubStore';

export interface DealerFilterOptions {
  province?: string;
  dealerType?: string;
  query?: string;
}

export function getDealerProvinces(dealers: DealerRecord[]): string[] {
  return Array.from(new Set(dealers.map((d) => d.province))).sort((a, b) => a.localeCompare(b));
}

export function getDealerTypes(dealers: DealerRecord[]): string[] {
  return Array.from(new Set(dealers.map((d) => d.dealerType)));
}

export function filterDealers(
  dealers: DealerRecord[],
  options: DealerFilterOptions
): DealerRecord[] {
  const q = (options.query || '').trim().toLowerCase();
  return dealers.filter((d) => {
    if (options.province && options.province !== 'all' && d.province !== options.province) {
      return false;
    }
    if (options.dealerType && options.dealerType !== 'all' && d.dealerType !== options.dealerType) {
      return false;
    }
    if (!q) return true;
    return `${d.name} ${d.province} ${d.district} ${d.address} ${d.servicesOffered} ${d.dealerType}`
      .toLowerCase()
      .includes(q);
  });
}

export function buildDealerMapEmbedUrl(dealer: DealerRecord | null): string {
  if (!dealer || dealer.latitude === null || dealer.longitude === null) {
    return 'https://maps.google.com/maps?q=21.0425448%2C105.9274345&z=15&hl=vi&output=embed';
  }
  const coords = `${dealer.latitude},${dealer.longitude}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(coords)}&z=15&hl=vi&output=embed`;
}
