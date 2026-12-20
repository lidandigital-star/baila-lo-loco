/* Baila Lo Loco · אפקטים: סמן בקצב, כותרות נחשפות, כרטיסים בתלת־ממד */
(function () {
	var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
	var root = document.documentElement;

	/* 1. כותרות: מילה אחרי מילה מתוך מסכה */
	var heads = document.querySelectorAll('main .h2, .sec-head h2');
	var seen = [];
	heads.forEach(function (h) {
		if (seen.indexOf(h) > -1) return; seen.push(h);
		var n = 0, walk = function (el) {
			Array.prototype.slice.call(el.childNodes).forEach(function (c) {
				if (c.nodeType === 3) {
					var parts = c.textContent.split(/([ \t\n\r]+)/), frag = document.createDocumentFragment();
					parts.forEach(function (t) {
						if (!t) return;
						if (/^[ \t\n\r]+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
						var w = document.createElement('span'), i = document.createElement('span');
						w.className = 'rw'; i.className = 'ri'; i.style.setProperty('--i', n++); i.textContent = t;
						w.appendChild(i); frag.appendChild(w);
					});
					el.replaceChild(frag, c);
				} else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
			});
		};
		if (window.noWidow) window.noWidow(h);
		walk(h); h.classList.add('rv');
	});
	if (reduce || !('IntersectionObserver' in window)) heads.forEach(function (h) { h.classList.add('in'); });
	else {
		var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
		heads.forEach(function (h) { io.observe(h); });
	}

	/* 2. סמן שרוקד בקצב של הסגנון */
	if (fine && !reduce) {
		var dot = document.createElement('div'), ring = document.createElement('div');
		dot.className = 'cur-dot'; ring.className = 'cur-ring'; dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
		document.body.appendChild(ring); document.body.appendChild(dot); root.classList.add('has-cur');
		var BEAT = { ballet: { bpm: 60, c: '#FF8AD0' }, hiphop: { bpm: 96, c: '#E9FF3B' }, acro: { bpm: 78, c: '#17E3C2' }, salsa: { bpm: 112, c: '#FF2E4D' } };
		var mx = -100, my = -100, rx = -100, ry = -100, mag = null, shown = false, t0 = performance.now();
		addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; if (!shown) { shown = true; rx = mx; ry = my; root.classList.add('cur-on'); } }, { passive: true });
		document.addEventListener('pointerleave', function () { root.classList.remove('cur-on'); shown = false; });
		var sel = 'a, button, .chip, label, [role="button"], input, select, textarea';
		document.addEventListener('pointerover', function (e) { var t = e.target.closest && e.target.closest(sel); mag = t && !t.closest('.st-card') ? t : null; root.classList.toggle('cur-hot', !!t); root.classList.toggle('cur-text', !!(t && /INPUT|TEXTAREA|SELECT/.test(t.tagName))); });
		var lastMag = null;
		(function tick(now) {
			var b = BEAT[root.dataset.beat] || BEAT.ballet, ph = ((now - t0) / 60000 * b.bpm) % 1;
			var pulse = Math.pow(1 - ph, 4);
			var tx = mx, ty = my, sc = 1 + pulse * .55;
			if (mag && root.classList.contains('cur-hot') && !/INPUT|TEXTAREA|SELECT/.test(mag.tagName)) {
				var r = mag.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
				tx = cx + (mx - cx) * .25; ty = cy + (my - cy) * .25;
				if (mag !== lastMag) { if (lastMag) lastMag.style.translate = ''; lastMag = mag; }
				if (mag.classList.contains('btn') || mag.classList.contains('chip')) mag.style.translate = ((mx - cx) * .14).toFixed(1) + 'px ' + ((my - cy) * .2).toFixed(1) + 'px';
			} else if (lastMag) { lastMag.style.translate = ''; lastMag = null; }
			rx += (tx - rx) * .2; ry += (ty - ry) * .2;
			dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%) scale(' + (1 + pulse * .8).toFixed(3) + ')';
			ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
			root.style.setProperty('--beat-c', b.c);
			requestAnimationFrame(tick);
		})(t0);
	}

	/* 3. כרטיסי סגנון בתלת־ממד עם ברק אור */
	var cards = document.querySelectorAll('.st-card');
	cards.forEach(function (c) { var g = document.createElement('span'); g.className = 'glare'; g.setAttribute('aria-hidden', 'true'); c.appendChild(g); });
	if (reduce) return;
	if (fine) {
		cards.forEach(function (c) {
			c.addEventListener('pointermove', function (e) {
				var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
				c.style.setProperty('--rx', ((.5 - y) * 14).toFixed(2) + 'deg'); c.style.setProperty('--ry', ((x - .5) * 16).toFixed(2) + 'deg');
				c.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
				c.classList.add('tilt');
			});
			c.addEventListener('pointerleave', function () { c.classList.remove('tilt'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
		});
	} else {
		/* נייד: ברק אור עובר על הכרטיס כשהוא נכנס למסך, והטיה לפי הטלפון איפה שהדפדפן מאפשר בלי לבקש הרשאה */
		if ('IntersectionObserver' in window) {
			var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('shine'); io2.unobserve(e.target); } }); }, { threshold: .45 });
			cards.forEach(function (c) { io2.observe(c); });
		}
		if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
			var base = null;
			addEventListener('deviceorientation', function (e) {
				if (e.beta == null) return; if (!base) base = { b: e.beta, g: e.gamma };
				var bx = Math.max(-1, Math.min(1, (e.beta - base.b) / 25)), gy = Math.max(-1, Math.min(1, (e.gamma - base.g) / 25));
				cards.forEach(function (c) { c.style.setProperty('--rx', (-bx * 6).toFixed(2) + 'deg'); c.style.setProperty('--ry', (gy * 8).toFixed(2) + 'deg'); c.style.setProperty('--gx', (50 + gy * 40).toFixed(1) + '%'); c.style.setProperty('--gy', (50 + bx * 40).toFixed(1) + '%'); c.classList.add('tilt'); });
			}, { passive: true });
		}
	}
})();

/* 4. אקורדיון שאלות: פתיחה וסגירה חלקה (התוכן תמיד ב־HTML) */
(function () {
	var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	document.querySelectorAll('.fq').forEach(function (d) {
		var sum = d.querySelector('summary'), body = d.querySelector('.fa'), anim = null;
		sum.addEventListener('click', function (e) {
			if (reduce || !body.animate) return;
			e.preventDefault();
			if (anim) anim.cancel();
			var opening = !d.open;
			if (opening) d.open = true;
			var h = body.scrollHeight;
			anim = body.animate(opening ? [{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }] : [{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: opening ? 420 : 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
			if (!opening) d.classList.add('closing');
			anim.onfinish = function () { if (!opening) { d.open = false; d.classList.remove('closing'); } anim = null; };
		});
	});
})();
