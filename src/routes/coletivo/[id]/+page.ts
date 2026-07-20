import { error } from '@sveltejs/kit';
import { collectives } from '$lib/data/mockData';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const collective = collectives.find(c => c.id === params.id);
  if (!collective) {
    throw error(404, 'Coletivo não encontrado');
  }
  return { collective };
};
