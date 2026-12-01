import Alpine from 'alpinejs';
import { initSliders } from './modules/slider.js';
import { contactForm } from './modules/contact-form.js';

window.Alpine = Alpine;
Alpine.data('contactForm', contactForm);
Alpine.start();

initSliders();
