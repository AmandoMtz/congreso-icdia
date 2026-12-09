'use strict';
// Preserve old shared URLs such as /?idioma=en#contacto.
const oldRoutes = { inicio:'/', nosotros:'/about/', ejes:'/research-tracks/', convocatoria:'/call-for-papers/', detalles:'/conference/', contacto:'/contact/', registro:'/participate/' };
if (location.pathname === '/' && Object.hasOwn(oldRoutes, location.hash.slice(1))) {
  const target = oldRoutes[location.hash.slice(1)] + (document.documentElement.lang === 'en' ? '?idioma=en' : '');
  if (location.pathname + location.search + location.hash !== target) location.replace(target);
}
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('principal-nav');
function setMenu(open) {
  if (!menu || !nav) return;
  nav.classList.toggle('nav-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? menu.dataset.closeLabel : menu.dataset.openLabel);
  menu.querySelector('[data-menu-open]').hidden = open;
  menu.querySelector('[data-menu-close]').hidden = !open;
}
menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); } });
const tracks = [...document.querySelectorAll('[data-track]')];
const expandAll = document.getElementById('expand-all');
function setTrack(card, open) {
  const button = card.querySelector('.track-expand');
  card.querySelectorAll('[data-extra="true"]').forEach(li => li.hidden = !open);
  button.setAttribute('aria-expanded', String(open));
  button.querySelector('span').textContent = open ? button.dataset.less : button.dataset.more;
  button.querySelector('[data-icon-open]').hidden = !open;
  button.querySelector('[data-icon-closed]').hidden = open;
}
const allOpen = () => tracks.every(card => card.querySelector('.track-expand').getAttribute('aria-expanded') === 'true');
function syncAll() { if (expandAll) expandAll.querySelector('span').textContent = allOpen() ? expandAll.dataset.collapse : expandAll.dataset.expand; }
tracks.forEach(card => card.querySelector('.track-expand').addEventListener('click', e => { setTrack(card, e.currentTarget.getAttribute('aria-expanded') !== 'true'); syncAll(); }));
expandAll?.addEventListener('click', () => { const open = !allOpen(); tracks.forEach(card => setTrack(card, open)); syncAll(); });
const search = document.getElementById('track-search');
const clear = document.getElementById('clear-search');
const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
function filterTracks() {
  const query = normalize(search.value);
  let count = 0;
  tracks.forEach(card => { const text = [...card.querySelectorAll('h3,.track-subtitle,li')].map(el => el.textContent).join(' '); card.hidden = !normalize(text).includes(query); if (!card.hidden) count++; });
  clear.hidden = !search.value;
  document.querySelector('.no-results').hidden = count !== 0;
}
search?.addEventListener('input', filterTracks);
clear?.addEventListener('click', () => { search.value = ''; filterTracks(); search.focus(); });
const tabs = [...document.querySelectorAll('.details-tabs [role="tab"]')];
function selectTab(index, focus = false) {
  tabs.forEach((tab, i) => { const active = i === index; tab.classList.toggle('active',active); tab.setAttribute('aria-selected',String(active)); tab.tabIndex = active ? 0 : -1; document.getElementById(tab.getAttribute('aria-controls')).hidden = !active; });
  if (focus) tabs[index].focus();
}
tabs.forEach((tab,i) => { tab.addEventListener('click', () => selectTab(i)); tab.addEventListener('keydown', e => { const next = { ArrowRight:(i+1)%tabs.length, ArrowDown:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, ArrowUp:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1 }[e.key]; if (next !== undefined) { e.preventDefault(); selectTab(next,true); } }); });
const faqs = [...document.querySelectorAll('.faq-item button')];
function setFaq(button, open) { button.setAttribute('aria-expanded',String(open)); document.getElementById(button.getAttribute('aria-controls')).hidden = !open; button.querySelector('[data-icon-open]').hidden = !open; button.querySelector('[data-icon-closed]').hidden = open; }
faqs.forEach(button => button.addEventListener('click', () => { const open = button.getAttribute('aria-expanded') !== 'true'; faqs.forEach(other => setFaq(other, other === button && open)); }));
