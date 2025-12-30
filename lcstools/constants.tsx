
import React from 'react';
import { 
  Type, 
  Ruler, 
  Coins, 
  Calendar, 
  Sparkles, 
  CaseUpper, 
  Hash, 
  Scissors, 
  Languages, 
  Scale, 
  Thermometer, 
  Clock, 
  Key, 
  Dices, 
  Percent, 
  Calculator,
  Timer,
  Trophy,
  Disc,
  Binary,
  Pencil
} from 'lucide-react';
import { Tool } from './types';

export const tools: Tool[] = [
  // TEXTO
  { id: 'case-converter', name: 'Maiúsculas/Minúsculas', description: 'Alterne entre maiúsculas, minúsculas e outros formatos.', icon: 'CaseUpper', category: 'texto' },
  { id: 'binary-translator', name: 'Tradutor Binário', description: 'Converta texto para código binário e vice-versa instantaneamente.', icon: 'Binary', category: 'texto' },
  { id: 'char-counter', name: 'Contador de Caracteres', description: 'Conte letras, palavras e linhas em tempo real.', icon: 'Hash', category: 'texto' },
  { id: 'lorem-ipsum', name: 'Gerador de Texto', description: 'Gere textos de preenchimento (Lorem Ipsum) rapidamente.', icon: 'Type', category: 'texto' },
  
  // MEDIDAS
  { id: 'unit-length', name: 'Comprimento', description: 'Converta metros, km, cm, polegadas e mais.', icon: 'Ruler', category: 'medidas' },
  { id: 'unit-weight', name: 'Peso e Massa', description: 'Converta kg, g, lb, oz e toneladas.', icon: 'Scale', category: 'medidas' },
  { id: 'unit-temp', name: 'Temperatura', description: 'Celsius, Fahrenheit e Kelvin.', icon: 'Thermometer', category: 'medidas' },
  { id: 'unit-time', name: 'Tempo', description: 'Converta segundos, minutos, horas e dias.', icon: 'Clock', category: 'medidas' },
  
  // DATAS
  { id: 'date-calc', name: 'Calculadora de Datas', description: 'Calcule a diferença entre datas ou adicione dias.', icon: 'Calendar', category: 'datas' },
  
  // EXTRAS
  { id: 'drawing-pad', name: 'Desenho Online', description: 'Um quadro branco simples para rascunhos, anotações e desenhos rápidos.', icon: 'Pencil', category: 'extras' },
  { id: 'wheel-spinner', name: 'Roleta de Nomes', description: 'Gire a roleta para sortear um nome de forma divertida e visual.', icon: 'Disc', category: 'extras' },
  { id: 'raffle-picker', name: 'Sorteador de Nomes', description: 'Sorteie um ou mais nomes de uma lista personalizada.', icon: 'Trophy', category: 'extras' },
  { id: 'pomodoro', name: 'Timer Pomodoro', description: 'Gerencie seu tempo de estudo com ciclos de foco e descanso.', icon: 'Timer', category: 'extras' },
  { id: 'password-gen', name: 'Gerador de Senhas', description: 'Crie senhas seguras e aleatórias.', icon: 'Key', category: 'extras' },
  { id: 'random-number', name: 'Números Aleatórios', description: 'Sorteie números em um intervalo definido.', icon: 'Dices', category: 'extras' },
  { id: 'percentage', name: 'Porcentagem', description: 'Cálculos rápidos de aumento e desconto.', icon: 'Percent', category: 'extras' },
  { id: 'basic-calc', name: 'Calculadora Básica', description: 'Operações matemáticas simples.', icon: 'Calculator', category: 'extras' },
];

export const getIcon = (iconName: string, className?: string) => {
  const icons: Record<string, any> = {
    Type, Ruler, Coins, Calendar, Sparkles, CaseUpper, Hash, Scissors, 
    Languages, Scale, Thermometer, Clock, Key, Dices, Percent, Calculator, Timer, Trophy, Disc, Binary, Pencil
  };
  const IconComponent = icons[iconName] || Sparkles;
  return <IconComponent className={className} />;
};
