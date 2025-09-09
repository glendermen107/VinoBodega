export type WineCellar = {
  id: number;
  name: string;
  price: number;
  capacity: number;
  material: 'Wood' | 'Stainless Steel' | 'Aluminum';
  color: 'Black' | 'Silver' | 'Brown' | 'Natural';
  image: string;
  description: string;
  features: string[];
};
