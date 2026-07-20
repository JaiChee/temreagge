import { error } from '@sveltejs/kit';
import { artists } from '$lib/data/mockData';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const artist = artists.find(a => a.id === params.id);
  if (!artist) {
    throw error(404, 'Artista não encontrado');
  }
  return { artist };
};
