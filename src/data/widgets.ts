import type { PollOption } from '../types/news';

export const INITIAL_POLL = {
  question: 'Qual é o maior mistério sem importância de Monteiro nesta semana?',
  options: [
    { id: 'p1', label: 'A pomba tentando fazer Pix no Centro', votes: 148 },
    { id: 'p2', label: 'O cachorro fiscalizando mototáxi na Vila Popular', votes: 213 },
    { id: 'p3', label: 'O ventilador sanfoneiro do Alto da Bela Vista', votes: 97 },
    { id: 'p4', label: 'Por que todo mundo lê O Papoco sabendo que é mentira', votes: 312 },
  ] as PollOption[],
};

export const CLASSIFIEDS = [
  {
    id: 'cl1',
    title: 'Vende-se cadeira de fio com 1 fio solto',
    bairro: 'Vila Santa Maria',
    price: 'R$ 15 ou 2 tapiocas',
  },
  {
    id: 'cl2',
    title: 'Troco galo que canta às 14h por relógio quebrado',
    bairro: 'Lourdinha',
    price: 'A combinar na calçada',
  },
  {
    id: 'cl3',
    title: 'Aluga-se sombra de algaroba (horário comercial)',
    bairro: 'Jardim Boa Vista',
    price: 'R$ 3,50/hora (sem vento)',
  },
];
