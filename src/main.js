import './css/styles.css';
import { subscribe, getState } from './store/gameStore.js';
import { renderApp, bindEvents } from './ui/Dashboard.js';

const root = document.querySelector('#app');
const paint = state => renderApp(root, state);
paint(getState());
bindEvents(root);
subscribe(paint);
