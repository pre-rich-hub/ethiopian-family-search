/**
 * Small script written into every page's <head>, so it runs before the large script files arrive. Keep it in old-style
 * JavaScript: it must also work on older iPhones that cannot run the rest of the site's scripts.
 * - Opens and closes the phone menu (class "menu-open" on <html>; styles in chrome.css), and closes the language list on a
 *   tap elsewhere.
 * - Lets scroll reveals start hidden, and shows everything if the page's scripts have not started after 3 seconds.
 */
export const bootScript = `(function(d,w){
var h=d.documentElement;h.classList.add('js');
setTimeout(function(){if(!w.efsReady)h.classList.remove('js')},3000);
function isOpen(){return h.classList.contains('menu-open')}
function menu(open){
if(open===isOpen())return;
if(open)h.classList.add('menu-open');else h.classList.remove('menu-open');
var b=d.querySelector('.burger');if(b)b.setAttribute('aria-expanded',String(open));
}
d.addEventListener('click',function(e){
var t=e.target;if(!t||!t.closest)return;
var l=d.querySelector('.lang[open]');if(l&&!l.contains(t))l.removeAttribute('open');
if(t.closest('.burger'))menu(!isOpen());
else if(t.closest('.menu a,.header a'))menu(false);
});
d.addEventListener('keydown',function(e){
if(e.key==='Escape'&&isOpen()){menu(false);var b=d.querySelector('.burger');if(b)b.focus()}
});
w.addEventListener('popstate',function(){menu(false)});
w.addEventListener('pageshow',function(e){if(e.persisted)menu(false)});
})(document,window)`;
