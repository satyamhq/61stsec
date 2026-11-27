// ============================================================
// 61st Sec — Store Locator Data
// Ships empty at launch.
// ============================================================

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  drinks: ('original' | 'red' | 'frost')[];
}

export const STORES: StoreLocation[] = [];
