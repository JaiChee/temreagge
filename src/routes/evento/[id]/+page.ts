import { error } from '@sveltejs/kit';
import { events } from '$lib/data/mockData';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const event = events.find(e => e.id === params.id);
  if (!event) {
    throw error(404, 'Evento não encontrado');
  }
  return { event };
};
