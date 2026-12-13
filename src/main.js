import './styles/index.css';
import { initMarbleBanner } from './ui/marble-banner.js';
import { initHeroMenu } from './ui/hero-menu.js';
import { initHeaderNav } from './ui/header-nav.js';
import { initClock } from './ui/clock.js';

const $ = selector => document.querySelector(selector);

initMarbleBanner($('#marble'));
initHeroMenu($('.menu-nav'), $('.hero'));
initHeaderNav($('.nav'));
initClock($('#clock'));
