
export type Category = 'texto' | 'medidas' | 'moedas' | 'datas' | 'extras';

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: Category;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number; // Simulated rate against BRL
}
