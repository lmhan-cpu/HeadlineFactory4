import { events } from '../data/events.js';

export function getEventByIndex(index = 0) {
  return events[index] ?? events[0];
}

export function hasNextEvent(index = 0) {
  return index < events.length - 1;
}

export function getEventCount() {
  return events.length;
}
