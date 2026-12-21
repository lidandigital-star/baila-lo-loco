/* Baila Lo Loco · דף הבית: חור ברקע שמגלה ריקוד */
(function () {
	'use strict';
	var B = window.BLL, ST = B.styles;
	var stage = document.getElementById('stage'), cover = document.getElementById('cover'), ring = document.getElementById('ring');
	var rsvg = document.getElementById('ringsvg'), redge = document.getElementById('redge'), rp = document.getElementById('rp');
	var rui = document.getElementById('rui'), sname = document.getElementById('sname');
	var copy = cover.querySelector('.cover-copy'), rows = cover.querySelectorAll('.row'), b4 = cover.querySelector('.b4');
	var cta = document.getElementById('ctaReg');
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

	var canvas = document.getElementById('dance');
	var dancer = new Dancer(canvas, { style: 'ballet', scale: 1, ground: 0.66 });
	/* וידאו: אם יש, הוא מחליף את הרקדנית המצוירת בבמה הגדולה */
	var vst = document.getElementById('vst'), vids = vst ? [].slice.call(vst.querySelectorAll('video')) : [], useVideo = vids.length > 0;
	if (useVideo) stage.classList.add('has-video');
	function vidFor(k) { for (var i = 0; i < vids.length; i++) if (vids[i].dataset.style === k) return vids[i]; return null; }
	function loadVid(v, eager) { if (v && !v.src) { if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster; v.preload = eager ? 'auto' : 'metadata'; v.src = v.dataset.src; } }
	function showVid(k) {
		vids.forEach(function (v) {
			var on = v.dataset.style === k; v.classList.toggle('on', on);
			if (on) { loadVid(v, true); if (!reduce && visible) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } }
			else if (!v.paused) v.pause();
		});
	}
	function fit() {
		var W = innerWidth, H = innerHeight, portrait = H > W * 1.1;
		dancer.scale = portrait ? 1.35 : 0.78; dancer.groundFrac = portrait ? 0.6 : 0.66;
	}
	fit(); addEventListener('resize', fit);

	/* מצב החור */
	var W = innerWidth, H = innerHeight, mx = W / 2, my = H * 0.45, hx = mx, hy = my, r0 = 100;
	/* פריסת העיגולים: מחשבים גודל ומרכז כך שהעיגולים והתוויות לא יגעו בכותרת ובתפריט, בכל גודל מסך */
	var HY = innerHeight * 0.4;
	var UY = touch ? -0.52 : -0.36, UX = touch ? 0.86 : 0.94;
	function ext(r) {
		var rs = r * (touch ? 0.45 : 0.56), c = touch ? 14 : 34, Du = r + rs + c, Dd = Du + (touch ? 4 : 6), th = touch ? 24 : 30, par = touch ? 8 : 16;
		return { up: Math.max(-UY * Du + rs * 1.35, r * 1.4) + par, down: Dd + rs + 8 + th + par, half: (touch ? 1 : 1.12) * UX * Du + rs + (touch ? 6 : 30) };
	}
	function fitR() {
		var H0 = innerHeight, W0 = innerWidth, cp = document.querySelector('.cover-copy h1'), hd = document.querySelector('.hdr');
		var T = (hd ? hd.getBoundingClientRect().bottom : 100) + 6, Bt = H0 * 0.62;
		if (cp) { var c = cp.parentElement, tf = c.style.transform; c.style.transform = 'none'; Bt = cp.getBoundingClientRect().top - (touch ? 10 : 16); c.style.transform = tf; }
		var oy = pop ? pop.getBoundingClientRect().top : 0; T -= oy; Bt -= oy; H0 -= Math.max(0, oy);
		var r = touch ? Math.min(94, H0 * 0.125) : Math.min(156, H0 * 0.175), e = ext(r);
		while (r > 34 && (e.up + e.down > Bt - T || e.half > W0 / 2)) { r -= 2; e = ext(r); }
		r0 = r; HY = T + e.up + Math.max(0, (Bt - T) - (e.up + e.down)) * 0.5;
	}
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitR);
	addEventListener('load', fitR); setTimeout(fitR, 800);
	if ('ResizeObserver' in window) { var _cp = document.querySelector('.cover-copy'), _cb = document.querySelector('.concept'); var ro = new ResizeObserver(function () { fitR(); }); if (_cp) ro.observe(_cp); if (_cb) ro.observe(_cb); }
	fitR(); addEventListener('resize', fitR);
	addEventListener('resize', function () { W = innerWidth; H = innerHeight; });
	if (!touch) {
		addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; if (b4) b4.style.setProperty('--mx', (e.clientX - W / 2) * 0.4 + 'px'), b4.style.setProperty('--my', (e.clientY - H / 2) * 0.4 + 'px'); }, { passive: true });
	}
	function prog() {
		var r = stage.getBoundingClientRect(), total = stage.offsetHeight - innerHeight;
		return Math.min(1, Math.max(0, -r.top / (total || 1)));
	}
	function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
	function eio(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

	/* טקסט טבעת סביב החור */
	var lastR = -1;
	function ringAt(x, y, r, a) {
		if (a < 0.01) { if (ring.style.display !== 'none') ring.style.display = 'none'; return; } else if (ring.style.display === 'none') ring.style.display = '';
		ring.style.transform = 'translate(' + x + 'px,' + y + 'px)'; ring.style.opacity = a;
		if (Math.abs(r - lastR) < 0.5) return; lastR = r;
		var R = r + 16, s = 1600;
		/* גודל קבוע ל־SVG, כדי שהשינוי ברדיוס לא ייחשב כתזוזת פריסה (CLS) */
		if (!rsvg.dataset.fixed) { rsvg.dataset.fixed = 1; rsvg.setAttribute('width', s); rsvg.setAttribute('height', s); rsvg.style.left = -s / 2 + 'px'; rsvg.style.top = -s / 2 + 'px'; rsvg.setAttribute('viewBox', (-s / 2) + ' ' + (-s / 2) + ' ' + s + ' ' + s); }
		redge.setAttribute('r', r); redge.setAttribute('cx', 0); redge.setAttribute('cy', 0);
		rp.setAttribute('d', 'M ' + (-R) + ' 0 a ' + R + ' ' + R + ' 0 1 1 ' + (2 * R) + ' 0 a ' + R + ' ' + R + ' 0 1 1 ' + (-2 * R) + ' 0');
	}

	/* עיגולים: הבלט במרכז, ושלושה עיגולים קטנים לשאר הסגנונות. רקדנית עם מסכה "פורצת" מהעיגול */
	var pop = document.getElementById('pop'), pc = pop && pop.getContext('2d');
	/* fy = איפה מרכז הגוף בפריים, k = גובה הפריים ביחס לרדיוס */
	var POP = { ballet: { src: 'ballet-pop.mp4', fy: 0.56, k: 2.75 }, acro: { src: 'acro-pop.mp4', fy: 0.66, k: 2.6 }, hiphop: { src: 'hiphop-pop.mp4', fy: 0.52, k: 2.45 }, salsa: { src: 'salsa-pop.mp4', fy: 0.5, k: 2.6, km: 2.3, fym: 0.52 } };
	var PLAIN = { salsa: { fy: 0.55, k: 2.3 } };
	/* סידור סימטרי סביב הבלט: היפהופ ואקרו מעליו בצדדים, סלסה מתחתיו */
	var SAT = [ { k: 'hiphop', o: [-UX, UY] }, { k: 'acro', o: [UX, UY] }, { k: 'salsa', o: [0, 1] } ];
	var popEls = {};
	function popFor(k) {
		if (!POP[k]) return null;
		if (!popEls[k]) {
			var v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.autoplay = true; v.setAttribute('autoplay', ''); v.preload = 'auto'; v.src = POP[k].src;
			/* באייפון סרטון שלא נמצא בדף לא תמיד מתנגן לבד, אז מכניסים אותו לדף בגודל זעיר */
			v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1';
			document.body.appendChild(v); popEls[k] = v;
		}
		return popEls[k];
	}
	var popOn = !!(pop && useVideo && !reduce);
	/* במצב חיסכון בסוללה באייפון הסרטונים לא מתנגנים לבד. בנגיעה הראשונה בדף מפעילים אותם */
	function kick() { Object.keys(popEls).forEach(function (k) { var v = popEls[k]; if (v.paused) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } }); }
	['touchstart', 'pointerdown', 'keydown'].forEach(function (ev) { addEventListener(ev, kick, { passive: true, once: true }); });
	document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
	if (popOn) popFor('ballet');
	function sizePop() { if (!pop) return; var d = Math.min(2, devicePixelRatio || 1); pop.width = innerWidth * d; pop.height = innerHeight * d; pc.setTransform(d, 0, 0, d, 0, 0); }
	sizePop(); addEventListener('resize', sizePop);
	/* מקור לכל סגנון, נשמר פעם אחת (כולל קנבס הגזירה ותמונת גיבוי) */
	var srcCache = {};
	function srcFor(k) {
		if (srcCache[k]) return srcCache[k];
		var pv = popFor(k), S = null;
		if (pv) S = { v: pv, pack: true, cfg: POP[k] }; else { var v = vidFor(k); if (v) S = { v: v, pack: false, cfg: PLAIN[k] || { fy: 0.55, k: 2.6 } }; }
		if (S) { S.img = new Image(); S.img.decoding = 'async'; S.img.src = '' + k + '.jpg'; srcCache[k] = S; }
		return S;
	}
	function fade(x1, y1, x2, y2, rx, ry, rw, rh) { var gr = pc.createLinearGradient(x1, y1, x2, y2); gr.addColorStop(0, 'rgba(5,4,8,1)'); gr.addColorStop(1, 'rgba(5,4,8,0)'); pc.fillStyle = gr; pc.fillRect(rx, ry, rw, rh); }
	/* מצייר עיגול אחד: הפריים בתוכו, ואם יש מסכה גם את הרקדנית מחוצה לו */
	function circle(S, cx, cy, r, rect, alpha, shadow, edge) {
		var v = S.v; if (r < 2) return;
		if (v.readyState < 2) {
			/* הסרטון עוד לא מוכן (למשל אחרי חזרה למעלה): מציגים תמונה קבועה במקום עיגול ריק */
			var im = S.img; if (!im || !im.complete || !im.naturalWidth) return;
			pc.save(); pc.globalAlpha = alpha; pc.beginPath(); pc.arc(cx, cy, r, 0, Math.PI * 2); pc.clip();
			pc.fillStyle = '#050408'; pc.fillRect(cx - r, cy - r, 2 * r, 2 * r);
			pc.drawImage(im, rect[0], rect[1], rect[2], rect[2] * im.naturalHeight / im.naturalWidth); pc.restore();
			if (edge) { pc.save(); pc.globalAlpha = alpha; pc.beginPath(); pc.arc(cx, cy, r, 0, Math.PI * 2); pc.lineWidth = 3; pc.strokeStyle = '#0B0A0F'; pc.stroke(); pc.restore(); }
			return;
		}
		var vw = v.videoWidth, vh = S.pack ? v.videoHeight / 2 : v.videoHeight, x = rect[0], y = rect[1], Dw = rect[2], Dh = rect[3];
		pc.save(); pc.globalAlpha = alpha;
		pc.beginPath(); pc.arc(cx, cy, r, 0, Math.PI * 2); pc.save(); pc.clip();
		pc.fillStyle = '#050408'; pc.fillRect(cx - r, cy - r, 2 * r, 2 * r);
		pc.drawImage(v, 0, 0, vw, vh, x, y, Dw, Dh);
		var fw = Dw * 0.22, fb = Dh * 0.2;
		fade(x, 0, x + fw, 0, x - 1, y - 1, fw + 1, Dh + 2); fade(x + Dw, 0, x + Dw - fw, 0, x + Dw - fw, y - 1, fw + 1, Dh + 2);
		fade(0, y + Dh, 0, y + Dh - fb, x - 1, y + Dh - fb, Dw + 2, fb + 1); fade(0, y, 0, y + Dh * 0.06, x - 1, y - 1, Dw + 2, Dh * 0.06 + 1);
		pc.restore();
		if (edge) { pc.lineWidth = 3; pc.strokeStyle = '#0B0A0F'; pc.stroke(); }
		if (S.pack && r < Math.max(W, H)) {
			/* גזירת הרקדנית: מחשבים רק כשהפריים בווידאו התחלף, ובקנבס נפרד לכל עיגול */
			var cap = lite ? (r >= r0 * 0.9 ? 200 : 140) : (r >= r0 * 0.9 ? 320 : 220);
			var sw = Math.min(cap, Math.max(8, Math.round(Dw))), sh = Math.round(sw * vh / vw);
			if (!S.oc) { S.oc = document.createElement('canvas'); S.ox = S.oc.getContext('2d', { willReadFrequently: true }); S.mc = document.createElement('canvas'); S.mx = S.mc.getContext('2d', { willReadFrequently: true }); S.lt = -1; }
			var oc = S.oc, ox = S.ox;
			if (oc.width !== sw || oc.height !== sh) { oc.width = S.mc.width = sw; oc.height = S.mc.height = sh; S.lt = -1; }
			if (v.currentTime !== S.lt && (!lite || Math.abs(v.currentTime - S.lt) > 0.07)) {
				S.lt = v.currentTime;
				ox.drawImage(v, 0, 0, vw, vh, 0, 0, sw, sh); S.mx.drawImage(v, 0, vh, vw, vh, 0, 0, sw, sh);
				var a = ox.getImageData(0, 0, sw, sh), m = S.mx.getImageData(0, 0, sw, sh).data, ad = a.data;
				for (var i = 3; i < ad.length; i += 4) { var mv = m[i - 3]; ad[i] = mv < 40 ? 0 : mv; }
				ox.putImageData(a, 0, 0);
			}
			if (shadow > 0) { pc.shadowColor = 'rgba(11,10,15,' + shadow.toFixed(3) + ')'; pc.shadowBlur = 20; pc.shadowOffsetY = 8; }
			pc.drawImage(oc, 0, 0, sw, sh, x, y, Dw, Dh);
		}
		pc.restore();
	}
	function label(txt, cx, cy, alpha) {
		pc.save(); pc.globalAlpha = alpha; pc.font = '700 ' + (touch ? 17 : 22) + 'px Karantina, Rubik, sans-serif';
		var tw = pc.measureText(txt).width + 22, th = touch ? 24 : 30;
		pc.fillStyle = '#FFF6EA'; pc.strokeStyle = '#0B0A0F'; pc.lineWidth = 2;
		pc.beginPath(); if (pc.roundRect) pc.roundRect(cx - tw / 2, cy, tw, th, th / 2); else pc.rect(cx - tw / 2, cy, tw, th); pc.fill(); pc.stroke();
		pc.fillStyle = '#0B0A0F'; pc.textAlign = 'center'; pc.textBaseline = 'middle'; pc.fillText(txt, cx, cy + th / 2 + 1); pc.restore();
	}
	var satHit = [];
	function drawAll(hx, hy, r, g, t) {
		pc.clearRect(0, 0, W, H); satHit = [];
		if (g >= 0.995) { pop.style.opacity = 0; return; }
		pop.style.opacity = g > 0.965 ? Math.max(0, 1 - (g - 0.965) / 0.03) : 1;
		/* עיגולי הלוויין */
		var sa = 1 - clamp(g / 0.3, 0, 1);
		if (sa > 0) {
			var rs = r0 * (touch ? 0.45 : 0.56) * (0.6 + 0.4 * sa);
			SAT.forEach(function (o, i) {
				var kk = o.k === cur ? 'ballet' : o.k; /* בלי כפילות: אם הסגנון הזה בעיגול הראשי, הבלט תופס את מקומו */
				var S = srcFor(kk); if (!S) return;
				var D = r0 + rs + (touch ? 14 : 34) + (o.o[1] > 0 ? (touch ? 4 : 6) : 0), bx = hx + o.o[0] * D * (touch ? 1 : 1.12), by = hy + o.o[1] * D;
				var cx = bx + (touch ? 0 : (mx - W / 2) * -0.03) + Math.sin(t * 0.9 + i * 2) * 5;
				var cy = by + (touch ? 0 : (my - H / 2) * -0.03) + Math.cos(t * 1.1 + i) * 7 - (1 - sa) * 40;
				var vw = S.v.videoWidth || 9, vh = (S.pack ? S.v.videoHeight / 2 : S.v.videoHeight) || 16;
				var Dh = rs * S.cfg.k, Dw = Dh * vw / vh;
				circle(S, cx, cy, rs, [cx - Dw / 2, cy - Dh * S.cfg.fy, Dw, Dh], sa, 0.35 * sa, true);
				label(ST[kk].en, cx, cy + rs + 8, sa);
				satHit.push({ k: kk, x: cx, y: cy, r: rs + 10 });
			});
		}
		/* העיגול הראשי */
		var S = srcFor(cur); if (!S) return;
		var vw = S.v.videoWidth || 9, vh = (S.pack ? S.v.videoHeight / 2 : S.v.videoHeight) || 16;
		var Dh0 = r0 * (S.cfg.km || S.cfg.k), Dw0 = Dh0 * vw / vh, x0 = hx - Dw0 / 2, y0 = hy - Dh0 * (S.cfg.fym || S.cfg.fy);
		var tv = vidFor(cur), tr = tv ? tv.getBoundingClientRect() : { left: W / 2 - H * 0.23, top: H * 0.05, width: H * 0.46, height: H * 0.82 };
		var e = g * g * (3 - 2 * g), Dh = Dh0 + (tr.height - Dh0) * e, Dw = Dh * vw / vh;
		var tl = tr.left + (tr.width - tr.height * vw / vh) / 2;
		circle(S, hx, hy, r, [x0 + (tl - x0) * e, y0 + (tr.top - y0) * e, Dw, Dh], 1, g < 0.7 ? 0.45 * (1 - g / 0.7) : 0, false);
		if (sa > 0) label(ST[cur].en, hx - r * 0.82, hy + r * 0.62, sa);
	}
	/* לחיצה על עיגול קטן: בוחרת את הסגנון ופותחת את הבמה */
	var pin = stage.querySelector('.stage-pin');
	function hitSat(e) { for (var i = 0; i < satHit.length; i++) { var h = satHit[i]; if (Math.hypot(e.clientX - h.x, e.clientY - h.y) < h.r) return h.k; } return null; }
	pin.addEventListener('pointermove', function (e) { pin.style.cursor = hitSat(e) ? 'pointer' : ''; });
	pin.addEventListener('click', function (e) {
		var k = hitSat(e); if (!k) return;
		userPicked = true; setStyle(k);
		var top = stage.getBoundingClientRect().top + scrollY + (stage.offsetHeight - innerHeight) * 0.62;
		scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
	});

	var t0 = performance.now(), visible = true, lastP = -1;
	/* מצב קל למחשבים חלשים: אם הפריימים איטיים, עוצרים את תנועות הרקע ומקטינים את עיבוד הגזירה */
	var lite = false, lastNow = 0, ema = 16, nFr = 0;
	function tick(now) {
		requestAnimationFrame(tick);
		if (!visible) { lastNow = 0; return; }
		if (lastNow && !lite) { var dt = Math.min(200, now - lastNow); ema = ema * 0.94 + dt * 0.06; if (++nFr > 90 && ema > 28) { lite = true; document.documentElement.classList.add('lite'); } }
		lastNow = now;
		var p = prog(), t = (now - t0) / 1000;
		var g = eio(clamp((p - 0.06) / 0.5, 0, 1));                      // התקדמות פתיחת החור
		var Rmax = Math.hypot(W, H) * 0.62;
		var cx = W / 2, cy = HY;
		var tx = cx + (touch || reduce ? 0 : (mx - W / 2) * 0.05), ty = cy + (touch || reduce ? 0 : (my - H / 2) * 0.05);
		tx = tx + (cx - tx) * g; ty = ty + (cy - ty) * g;
		hx += (tx - hx) * 0.16; hy += (ty - hy) * 0.16;
		var pulse = (touch && !reduce) ? Math.sin(t * 2.4) * 5 : 0;
		var r = r0 + pulse + (Rmax - r0) * g;
		/* החור במסכה נפתח רק כשמתחילים לגלול. במנוחה העיגול מצויר על הקנבס, וכך אין שינויי מסכה בכל פריים (CLS) */
		var holeOn = g > 0.002;
		if (holeOn !== cover.classList.contains('hole')) cover.classList.toggle('hole', holeOn);
		if (holeOn) { cover.style.setProperty('--hx', hx + 'px'); cover.style.setProperty('--hy', hy + 'px'); cover.style.setProperty('--hr', r + 'px'); }
		var cv = g >= 0.999 ? 'hidden' : 'visible'; if (cover.style.visibility !== cv) cover.style.visibility = cv;
		ringAt(hx, hy, r, Math.max(0, 1 - g * 3.2));
		if (popOn) {
			/* בפתיחה כל הסרטונים של העיגולים מתנגנים. אחרי הפתיחה רק הסגנון הפעיל */
			var need = {}; need[cur] = true; if (g < 0.6) { SAT.forEach(function (o) { need[o.k] = true; }); need.ballet = true; }
			['ballet', 'hiphop', 'acro', 'salsa'].forEach(function (k) {
				var pv = popFor(k), sv = vidFor(k), on = need[k] && g < 0.995;
				if (pv) { if (on && pv.paused) { var pp = pv.play(); if (pp && pp.catch) pp.catch(function () {}); } else if (!on && !pv.paused) pv.pause(); }
				if (sv && !POP[k] && need[k] && g < 0.35) { loadVid(sv, true); if (sv.paused) { var sp = sv.play(); if (sp && sp.catch) sp.catch(function () {}); } }
				else if (sv && !POP[k] && k !== cur && g >= 0.35 && !sv.paused) sv.pause();
			});
			var cpv = popFor(cur), csv = vidFor(cur);
			/* במנוחה הבמה מוסתרת, אז הסרטון הגדול לא צריך לרוץ */
			if (csv) { if (g < 0.01) { if (!csv.paused) csv.pause(); } else if (csv.paused && visible && csv.src) { var cp = csv.play(); if (cp && cp.catch) cp.catch(function () {}); } }
			if (cpv && csv && g > 0.02 && g < 0.995 && cpv.readyState > 1 && !csv.seeking && !cpv.paused && Math.abs(csv.currentTime - cpv.currentTime) > 0.15) { try { csv.currentTime = cpv.currentTime + 0.06; } catch (er) {} }
			drawAll(hx, hy, r, g, t);
		}
		copy.style.transform = 'translateY(' + (g * 80) + 'px) scale(' + (1 - g * 0.15) + ')'; copy.style.opacity = 1 - g * 1.6;
		if (!reduce && (!lite || nFr % 3 === 0)) for (var i = 0; i < rows.length; i++) {
			var dir = +rows[i].dataset.dir; rows[i].style.transform = 'translateX(' + (dir * ((t * 40) % 600) - 300 + dir * p * 900) + 'px)';
		}
		if (p !== lastP) {
			rui.classList.toggle('on', p > 0.46); rui.classList.toggle('cta', p > 0.56); lastP = p;
		}
		autoCycle(now, p > 0.46);
	}

	/* בחירת סגנון + מחזור אוטומטי */
	var chips = rui.querySelectorAll('.chip'), order = ['ballet', 'hiphop', 'acro', 'salsa'], cur = 'ballet', userPicked = false, cyc = 0, lastNow = 0;
	function setStyle(k) {
		cur = k; document.documentElement.dataset.beat = k; dancer.setStyle(k); if (useVideo) { showVid(k); vst.style.setProperty('--c', ST[k].color); }
		chips.forEach(function (c) { var on = c.dataset.style === k; c.setAttribute('aria-pressed', on ? 'true' : 'false'); if (!on) c.querySelector('.prog').style.width = '0'; });
		rui.style.setProperty('--c', ST[k].color); sname.textContent = ST[k].en;
		cta.setAttribute('data-pick-style', k);
	}
	chips.forEach(function (c) { c.addEventListener('click', function () { userPicked = true; setStyle(c.dataset.style); c.querySelector('.prog').style.width = '0'; }); });
	function autoCycle(now, active) {
		var dt = lastNow ? now - lastNow : 0; lastNow = now;
		if (!active || userPicked || reduce) return;
		cyc += dt; var dur = 9000;
		var bar = rui.querySelector('.chip[data-style="' + cur + '"] .prog'); if (bar) bar.style.width = Math.min(100, cyc / dur * 100) + '%';
		if (cyc > dur) { cyc = 0; setStyle(order[(order.indexOf(cur) + 1) % order.length]); }
	}
	setStyle('ballet');
	if (useVideo) addEventListener('load', function () { setTimeout(function () { vids.forEach(function (v) { loadVid(v, false); }); }, 1200); });

	if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
		visible = es[0].isIntersecting;
		if (useVideo) { var v = vidFor(cur); if (v) { if (visible && !reduce) { loadVid(v, true); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); } }
		else visible ? dancer.start() : dancer.stop();
	}).observe(stage); else if (!useVideo) dancer.start();
	requestAnimationFrame(tick);

	/* מחירים */
	document.getElementById('plans').innerHTML = B.plans.map(function (p) {
		return '<div class="plan' + (p.hot ? ' hot' : '') + '">' + (p.hot ? '<span class="badge">הכי פופולרי</span>' : '') + '<h3>' + p.name + '</h3><div class="pr">' + (p.price ? '₪' + p.price : 'חינם') + ' <small>' + p.unit + '</small></div><p>' + p.note + '</p><a class="btn' + (p.hot ? ' pink' : '') + '" href="#join" data-pick-plan="' + p.id + '">לבחירה <span class="ar" aria-hidden="true">←</span></a></div>';
	}).join('');
})();
