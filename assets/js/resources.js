// Resources: the downloads page, shared with the brand guide's content in guide-pages.js.
import { mountHeader, revealContent } from './shell.js';
import { PAGES } from './guide-pages.js';

mountHeader({ section: 'Resources' });
const main = document.getElementById('page');
main.innerHTML = PAGES.resources.html();
revealContent(main, '.hero > *, .res, .foot');
