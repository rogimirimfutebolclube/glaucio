
export type Category = 'Sub-11' | 'Sub-13' | 'Sub-15' | 'Sub-17' | 'Núcleo' | 'N/A';

export interface Guardian {
  fullName: string;
  rg: string;
  cpf: string;
  address: string;
  whatsapp: string;
}

export interface Athlete {
  id: string;
  fullName: string;
  birthDate: string;
  category: Category;
  address: string;
  whatsapp: string;
  instagram: string;
  school: string;
  grade: string;
  schoolHours: string;
  guardian: Guardian;
}

export interface Schedule {
  day: string;
  time: string;
}
