export type WineCellar = {
  id: number;
  name: string;
  price: number;
  capacity: number;
  material: 'Madera' | 'Acero inoxidable' | 'Aluminio';
  color: 'Negro' | 'Plata' | 'Marrón' | 'Natural';
  image: string;
  description: string;
  features: string[];
  sqMeters: number;
  location: 'Antofagasta' | 'Valparaíso' | 'Metropolitana' | 'Maule' | 'Biobío' | 'Los Lagos';
};
