export type Area = {
  slug: string;
  name: string;
  city: string;
  description: string;
};

export type Voucher = {
  id: string;
  areaSlug: string;
  name: string;
  price: number;
  quota: string;
  startHour: number; // jam mulai berlaku (0-23)
  durationHours: number;
  popular?: boolean;
};