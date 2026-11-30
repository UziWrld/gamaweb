// reviews.ts: copia opiniones reales de tu perfil de Google (sin mostrar nombres personales).
export interface Review {
  author: string;
  text: string;
  rating: number;
  date?: string;
}

export const REVIEWS: Review[] = [
  {
    author: 'Cliente verificado',
    text: 'Muy buena atención y buenos precios.',
    rating: 5,
    date: 'Reseña en Google',
  },
  {
    author: 'Vendedor local',
    text: 'Buena atención, pesaje correcto.',
    rating: 5,
    date: 'Reseña en Google',
  },
];
