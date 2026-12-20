/* Baila Lo Loco · משותף לכל העמודים */
(function () {
	'use strict';
	var root = document.documentElement, body = document.body;
	var cb = document.querySelector('.concept');
	function setCb() { root.style.setProperty('--cb', (cb ? cb.offsetHeight : 0) + 'px'); }
	setCb(); window.addEventListener('resize', setCb);

	var hdr = document.querySelector('.hdr');
	function onScroll() { if (hdr) hdr.classList.toggle('solid', window.scrollY > (cb ? cb.offsetHeight : 0) + 40); }
	onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

	var burger = document.querySelector('.burger');
	if (burger) burger.addEventListener('click', function () {
		var open = body.classList.toggle('menu'); burger.setAttribute('aria-expanded', open ? 'true' : 'false');
	});
	document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { body.classList.remove('menu'); }); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && body.classList.contains('menu')) { body.classList.remove('menu'); burger && burger.focus(); } });

	var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();

	/* רקדניות קטנות: מתחילות לזוז רק כשהן על המסך */
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var minis = [];
	document.querySelectorAll('canvas[data-dancer]').forEach(function (c) {
		var d = new Dancer(c, { style: c.dataset.dancer, scale: parseFloat(c.dataset.scale || '1'), bg: c.dataset.bg !== '0', trails: c.dataset.trails !== '0', ground: parseFloat(c.dataset.ground || '0.88') });
		d.beat = Math.random() * 16; minis.push(d);
		if (reduce) { d.fixed = 8; setTimeout(function () { d.frame(performance.now()); }, 60); return; }
		if ('IntersectionObserver' in window) {
			new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? d.start() : d.stop(); }); }, { rootMargin: '80px' }).observe(c);
		} else d.start();
	});
	window.BLL_minis = minis;

	/* סרטונים קטנים בכרטיסים: נטענים ומתנגנים רק כשהם על המסך */
	document.querySelectorAll('video.cv').forEach(function (v) {
		if (reduce) return;
		if (!('IntersectionObserver' in window)) { v.src = v.dataset.src; v.play && v.play().catch(function () {}); return; }
		new IntersectionObserver(function (es) {
			es.forEach(function (e) {
				if (e.isIntersecting) { if (!v.src) { v.preload = 'auto'; v.src = v.dataset.src; } var p = v.play(); if (p && p.catch) p.catch(function () {}); }
				else if (!v.paused) v.pause();
			});
		}, { rootMargin: '120px' }).observe(v);
	});
})();

/* הכותרת בפתיחה מוצגת רק כשהגופן נטען, כדי שלא תקפוץ (CLS) */
(function () {
	var de = document.documentElement, ok = function () { de.classList.add('fonts-ok'); };
	if (document.fonts && document.fonts.load) { Promise.all([document.fonts.load('700 40px Karantina', 'אב'), document.fonts.load('400 16px Rubik', 'אב')]).then(ok, ok); setTimeout(ok, 1200); } else ok();
})();

/* בלי מילה בודדת בשורה האחרונה: מחברים את שתי המילים האחרונות ברווח שלא נשבר */
(function () {
	function noWidow(el) {
		var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, last = null;
		while ((n = w.nextNode())) if (/\S/.test(n.nodeValue)) last = n;
		if (!last) return;
		var t = last.nodeValue.replace(/\s+$/, ''), i = t.lastIndexOf(' ');
		if (i > 0 && t.length - i < 18) last.nodeValue = t.slice(0, i) + '\u00A0' + t.slice(i + 1) + last.nodeValue.slice(t.length);
		else if (i < 0 && last.previousSibling == null) { /* מילה אחת בצומת: מחברים לרווח שלפניה */
			var p = last.parentNode, prev = p && p.previousSibling;
			if (prev && prev.nodeType === 3 && /\s$/.test(prev.nodeValue) && el.contains(prev)) prev.nodeValue = prev.nodeValue.replace(/\s+$/, '\u00A0');
		}
	}
	window.noWidow = noWidow;
	var SEL = 'main p, main li, main h3, .lead, .fqq, .fa p, .ftr p, .note, .cover-copy p, .tm p, .plan p, .st-card p, .how p';
	function run() { document.querySelectorAll(SEL).forEach(noWidow); }
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
