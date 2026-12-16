import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createIcons, ArrowUpRight, ArrowRight, ArrowDown, ArrowUp, Menu, X, Sparkles, Heart, Sprout, HeartPulse, Lightbulb, UsersRound, Plus, Copy } from 'lucide';

const icons = { ArrowUpRight, ArrowRight, ArrowDown, ArrowUp, Menu, X, Sparkles, Heart, Sprout, HeartPulse, Lightbulb, UsersRound, Plus, Copy };
const renderIcons = () => createIcons({ icons, attrs: { 'stroke-width': 1.7 } });
renderIcons();

gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis;
if (!reduceMotion.matches && window.matchMedia('(min-width: 720px)').matches) {
  lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -85 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = !open;
  menuButton.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}" aria-hidden="true"></i>`;
  renderIcons();
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !mobileMenu.hidden) { setMenu(false); menuButton.focus(); } });
window.matchMedia('(min-width: 720px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

const navLinks = [...document.querySelectorAll('.nav-link')];
const navSections = navLinks.map((link) => document.querySelector(link.getAttribute('href')));
function updateNavigation() {
  const position = window.scrollY + window.innerHeight * .32;
  let current = navSections[0];
  for (const section of navSections) { if (section.offsetTop <= position) current = section; }
  navLinks.forEach((link) => { const active = link.getAttribute('href') === `#${current.id}`; link.classList.toggle('active', active); if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

if (!reduceMotion.matches) {
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.hero-eyebrow', { y: 13, opacity: 0, duration: .65 }, .08)
    .from('.hero h1', { y: 26, opacity: 0, duration: .95 }, .18)
    .from('.hero-role, .hero-description, .hero-actions, .hero-note', { y: 16, opacity: 0, duration: .65, stagger: .09 }, .38)
    .from('.hero-visual', { y: 23, opacity: 0, duration: 1.1 }, .2)
    .from('.orbit-badge', { scale: .75, opacity: 0, duration: .7, ease: 'back.out(1.4)' }, .65)
    .from('.scroll-cue, .hero-edition', { opacity: 0, duration: .6 }, .75);
  gsap.utils.toArray('.reveal').forEach((element) => {
    gsap.from(element, { y: 28, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 98%', once: true } });
  });
  const marquee = document.querySelector('.marquee-track');
  const marqueeGroup = document.querySelector('.marquee-group');
  if (marquee && marqueeGroup) gsap.to(marquee, { x: () => -marqueeGroup.getBoundingClientRect().width, duration: 30, ease: 'none', repeat: -1, modifiers: { x: (x) => `${parseFloat(x) % marqueeGroup.getBoundingClientRect().width}px` } });
}

const details = [...document.querySelectorAll('.journey-list details')];
details.forEach((detail) => detail.addEventListener('toggle', () => { if (detail.open) details.forEach((other) => { if (other !== detail) other.open = false; }); }));

const stories = {
  curiosity: { label: '01 / ON CURIOSITY', title: 'The quiet power of asking why.', paragraphs: [
    'There is a particular kind of possibility in a question. It asks us to pause, to notice what we might otherwise walk past, and to make a little room for something we do not yet understand.',
    'Asking why is not always about finding a grand answer. Sometimes it is simply a way of paying closer attention: to a conversation, to a habit, to the assumptions that quietly shape the way we move through the world.',
    'The most useful questions are often the simplest ones. What am I missing? What might this look like from another point of view? What would happen if I approached this with a little more openness?',
    'I think curiosity is a practice rather than a personality trait. We can choose it, even in small moments. And when we do, the familiar has a way of becoming interesting again.'
  ] },
  kindness: { label: '02 / ON HUMAN CONNECTION', title: 'Kindness is never a small thing.', paragraphs: [
    'It is easy to overlook the ordinary gestures that make a day feel different: a thoughtful question, an unhurried conversation, someone remembering a detail you thought had gone unnoticed.',
    'Kindness is not always dramatic. More often, it is a way of paying attention. It is listening without preparing a reply, making space for someone who is finding their words, and offering a little patience when it would be easier not to.',
    'I like to think of it as something we can practice, not something we have to be especially good at. We can begin exactly where we are, with what we have, and with the people already in front of us.',
    'The little things have a way of becoming the big things. Sometimes a small act of care is the part of someone’s day they carry with them the longest.'
  ] },
  growth: { label: '03 / ON GROWTH', title: 'Becoming is a beautiful thing.', paragraphs: [
    'There is no neat finish line for becoming a person. We learn, reconsider, try again, and occasionally find that something we once knew for certain looks different in a new light.',
    'Growth can feel slow from the inside. It is often quiet, uneven, and difficult to measure. But that does not make it less real. Sometimes it is the choice to ask for help; sometimes it is the patience to begin again.',
    'I am drawn to the idea that progress does not have to be impressive to matter. Reading one more page, having one honest conversation, or making one thoughtful change can be enough for today.',
    'We do not have to have it all figured out to keep moving. There is something hopeful about leaving a little room for who we might become.'
  ] }
};
const values = {
  care: { label: '01 / CARE WITH INTENTION', title: 'Make room for the human.', paragraphs: [
    'Care begins with attention: noticing the person in front of us, listening carefully, and making space for what they might need. The smallest details can communicate that someone matters.',
    'For me, intentional care means approaching people and decisions with patience and thoughtfulness. It is not a performance. It is a quiet commitment to treating people with dignity, one interaction at a time.'
  ] },
  ideas: { label: '02 / IDEAS WITH IMPACT', title: 'Stay open to possibility.', paragraphs: [
    'Good ideas often begin as questions rather than answers. Staying curious means being willing to look again, consider another perspective, and learn from what we do not yet know.',
    'I am interested in ideas that make a meaningful difference: ideas that help us understand each other, approach a challenge thoughtfully, or make something a little better than it was before.'
  ] },
  connection: { label: '03 / BETTER, TOGETHER', title: 'Good things grow together.', paragraphs: [
    'Connection is about more than simply being in the same place. It is about listening, sharing what we know, and making room for people whose experiences are different from our own.',
    'The work I find most meaningful is the kind that creates space for others. A thoughtful conversation, a shared question, or a willingness to help can be the beginning of something worth building.'
  ] }
};

const dialog = document.querySelector('#detail-dialog');
const dialogContent = document.querySelector('#dialog-content');
let lastDialogTrigger;
function openDialog(content, trigger) {
  lastDialogTrigger = trigger;
  dialogContent.replaceChildren();
  const label = document.createElement('p'); label.className = 'eyebrow'; label.innerHTML = '<span></span>'; label.append(document.createTextNode(` ${content.label}`));
  const title = document.createElement('h2'); title.textContent = content.title; title.id = 'dialog-title';
  dialogContent.append(label, title);
  content.paragraphs.forEach((paragraph) => { const p = document.createElement('p'); p.textContent = paragraph; dialogContent.append(p); });
  const signoff = document.createElement('p'); signoff.className = 'dialog-signoff'; signoff.textContent = 'A little more curious, every day.'; dialogContent.append(signoff);
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  dialog.showModal();
  if (lenis) lenis.stop();
  document.body.style.overflow = 'hidden';
}
function closeDialog() { dialog.close(); }
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('click', (event) => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDialog(); } });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; if (lenis) lenis.start(); if (lastDialogTrigger) lastDialogTrigger.focus(); });
document.querySelectorAll('[data-article]').forEach((button) => button.addEventListener('click', () => openDialog(stories[button.dataset.article], button)));
document.querySelectorAll('[data-detail]').forEach((button) => button.addEventListener('click', () => openDialog(values[button.dataset.detail], button)));

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('button[type="submit"]');
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = '<span>Sending…</span>';
  status.classList.remove('error'); status.textContent = '';
  try {
    const response = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Something went wrong. Please try again.');
    status.textContent = 'Thank you for saying hello! Your message has been received.';
    form.reset();
  } catch (error) {
    status.classList.add('error'); status.textContent = error.message || 'Your message could not be sent. Please try again.';
  } finally { button.disabled = false; button.innerHTML = original; renderIcons(); }
});

const toast = document.querySelector('#toast');
let toastTimeout;
function showToast(message) { toast.textContent = message; toast.classList.add('visible'); window.clearTimeout(toastTimeout); toastTimeout = window.setTimeout(() => toast.classList.remove('visible'), 3200); }
document.querySelector('#share-profile').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}`); showToast('Profile link copied. A little hello goes a long way!'); }
  catch { showToast('You can share this page by copying the address in your browser.'); }
});
document.querySelector('#year').textContent = String(new Date().getFullYear());
