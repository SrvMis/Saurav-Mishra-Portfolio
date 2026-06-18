import { toPng } from 'html-to-image';
const div = document.createElement('div');
div.style.color = 'oklch(0.5 0.2 250)';
document.body.appendChild(div);
toPng(div).catch(e => console.error(e));
