import { events } from '../events.js';

export const eventRegistry = events.map((event, index) => ({
  id: event.id,
  index,
  title: event.title,
}));
