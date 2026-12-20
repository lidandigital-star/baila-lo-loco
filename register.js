/* Baila Lo Loco · הרשמה ותשלום (הדגמה: שום פרט לא נשלח ושום תשלום לא נגבה) */
(function () {
	'use strict';
	var B = window.BLL, ST = B.styles, $ = function (id) { return document.getElementById(id); };
	var q = new URLSearchParams(location.search);
	var S = { style: null, cls: null, plan: 'trial', who: 'me', step: 1 };
	var pre = q.get('class') && B.schedule.filter(function (x) { return x.id === q.get('class'); })[0];
	if (pre) { S.style = pre.style; S.cls = pre.id; } else if (ST[q.get('style')]) S.style = q.get('style');
	if (B.plans.some(function (p) { return p.id === q.get('plan'); })) S.plan = q.get('plan');
	if (!S.style) S.style = 'salsa';

	var dancer = new Dancer($('sumDancer'), { style: S.style, scale: 0.95, ground: 0.92 });
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduce) { dancer.fixed = 8; setTimeout(function () { dancer.frame(performance.now()); }, 60); } else dancer.start();

	/* שלב 1 */
	$('pickSt').innerHTML = Object.keys(ST).map(function (k) { return '<button type="button" data-k="' + k + '" style="--c:' + ST[k].color + '" aria-pressed="false">' + ST[k].he + '</button>'; }).join('');
	function renderCls() {
		document.querySelectorAll('#pickSt button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === S.style ? 'true' : 'false'); });
		var list = B.schedule.filter(function (x) { return x.style === S.style; }).sort(function (a, b) { return a.d - b.d || (a.t < b.t ? -1 : 1); });
		$('clsList').innerHTML = list.map(function (x, i) {
			var seats = [3, 5, 2, 6, 4, 1, 7][(x.id.charCodeAt(2) + i) % 7];
			return '<label class="opt" style="--c:' + ST[x.style].color + '"><input type="radio" name="cls" value="' + x.id + '"' + (x.id === S.cls ? ' checked' : '') + '><span class="dot" aria-hidden="true"></span><span><b>יום ' + B.days[x.d] + ' · ' + x.level + ' · ' + x.age + '</b><small>' + x.dur + ' דקות עם ' + x.who + ' · נשארו ' + seats + ' מקומות</small></span><span class="tm2">' + x.t + '</span></label>';
		}).join('');
		$('clsList').querySelectorAll('input').forEach(function (r) { r.addEventListener('change', function () { S.cls = r.value; $('e1').style.display = 'none'; sum(); }); });
	}
	$('pickSt').addEventListener('click', function (e) {
		var b = e.target.closest('button'); if (!b) return;
		S.style = b.dataset.k; S.cls = null; dancer.setStyle(S.style); renderCls(); sum();
	});

	/* שלב 2 */
	$('forWho').addEventListener('click', function (e) {
		var b = e.target.closest('button'); if (!b) return; S.who = b.dataset.v;
		$('forWho').querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
		$('kidF').hidden = S.who !== 'kid';
	});

	/* שלב 3 */
	$('planList').innerHTML = B.plans.map(function (p) {
		return '<label class="opt"><input type="radio" name="plan" value="' + p.id + '"' + (p.id === S.plan ? ' checked' : '') + '><span class="dot" aria-hidden="true"></span><span><b>' + p.name + (p.hot ? ' · הכי פופולרי' : '') + '</b><small>' + p.note + ' · ' + p.unit + '</small></span><span class="pr2">₪' + p.price + '</span></label>';
	}).join('');
	$('planList').querySelectorAll('input').forEach(function (r) { r.addEventListener('change', function () { S.plan = r.value; sum(); }); });

	/* סיכום */
	function plan() { return B.plans.filter(function (p) { return p.id === S.plan; })[0]; }
	function sum() {
		var c = S.cls && B.schedule.filter(function (x) { return x.id === S.cls; })[0];
		$('sStyle').textContent = ST[S.style].he;
		$('sCls').textContent = c ? 'יום ' + B.days[c.d] + ' ' + c.t : 'לא נבחר';
		$('sWho').textContent = c ? c.who : '\u00a0';
		$('sPlan').textContent = plan().name; $('sTot').textContent = plan().price ? '₪' + plan().price : 'חינם'; freeMode();
		document.querySelector('.sum').style.setProperty('--c', ST[S.style].color);
	}

	/* שיעור ניסיון חינם: בלי שלב תשלום */
	function freeMode() {
		var f = !plan().price, s4 = document.querySelector('.step[data-step="4"]');
		s4.querySelector('h2').textContent = f ? 'אישור' : 'תשלום';
		s4.querySelector('.sub').textContent = f ? 'שיעור הניסיון עלינו, אז אין מה לשלם. נשאר רק לאשר.' : 'בחרו אמצעי תשלום. באתר אמיתי, החלון הבא הוא של ספק סליקה מאובטח.';
		$('payBtns').hidden = f; s4.querySelector('.secure').hidden = f; $('freeOk').hidden = !f;
		document.querySelector('#steps li[data-s="4"]').lastChild.textContent = f ? 'אישור' : 'תשלום';
	}

	/* אימות */
	function fld(k) { return document.querySelector('.fld[data-k="' + k + '"]'); }
	function check(k, ok) { var f = fld(k); f.classList.toggle('bad', !ok); var i = f.querySelector('input,select'); i.setAttribute('aria-invalid', ok ? 'false' : 'true'); return ok; }
	function v2() {
		var ok = true, first = null;
		function t(k, cond) { var r = check(k, cond); if (!r && !first) first = fld(k).querySelector('input,select'); ok = ok && r; }
		t('name', $('fName').value.trim().split(/\s+/).length >= 2 && $('fName').value.trim().length >= 4);
		t('phone', /^0?5\d{8}$/.test($('fPhone').value.replace(/[\s-]/g, '')));
		t('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('fEmail').value.trim()));
		if (S.who === 'kid') { t('kid', $('fKid').value.trim().length >= 2); t('age', !!$('fAge').value); }
		var h = $('fHealth').checked; $('cHealth').classList.toggle('bad', !h); if (!h && !first) first = $('fHealth'); ok = ok && h;
		if (first) first.focus();
		return ok;
	}
	['fName', 'fPhone', 'fEmail', 'fKid', 'fAge'].forEach(function (id) { $(id).addEventListener('input', function () { var f = $(id).closest('.fld'); if (f.classList.contains('bad')) f.classList.remove('bad'); }); });

	/* ניווט בין שלבים */
	function go(n, quiet) {
		S.step = n;
		document.querySelectorAll('.step').forEach(function (s) { s.hidden = +s.dataset.step !== n; });
		document.querySelectorAll('#steps li').forEach(function (li) { var s = +li.dataset.s; li.className = s === n ? 'cur' : (s < n ? 'done' : ''); if (s === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
		$('bBack').hidden = n === 1 || n === 5; $('navB').hidden = n === 5;
		$('bNext').hidden = n === 4;
		if (quiet) return;
		var h = document.querySelector('.step[data-step="' + n + '"] h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
		var top = $('steps').getBoundingClientRect().top + scrollY - 110; if (scrollY > top) scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
	}
	$('bNext').addEventListener('click', function () {
		if (S.step === 1 && !S.cls) { $('e1').style.display = 'block'; return; }
		if (S.step === 2 && !v2()) return;
		go(S.step + 1);
	});
	$('bBack').addEventListener('click', function () { go(Math.max(1, S.step - 1)); });

	/* תשלום (דמו) */
	var modal = $('payModal'), method = '', lastFocus;
	$('payBtns').addEventListener('click', function (e) {
		var b = e.target.closest('button'); if (!b) return;
		if (!$('fTerms').checked) { $('cTerms').classList.add('bad'); $('fTerms').focus(); return; }
		$('cTerms').classList.remove('bad'); method = b.dataset.m; lastFocus = b;
		$('pmP').textContent = 'כאן נפתח בדרך כלל חלון התשלום של ספק הסליקה (' + method + '). זה אתר קונספט, ולכן לא יתבצע חיוב ולא יישמר שום פרט.';
		modal.classList.add('open'); $('pmOk').focus();
	});
	$('freeOk').addEventListener('click', function () {
		if (!$('fTerms').checked) { $('cTerms').classList.add('bad'); $('fTerms').focus(); return; }
		$('cTerms').classList.remove('bad'); method = ''; finish();
	});
	$('fTerms').addEventListener('change', function () { $('cTerms').classList.remove('bad'); });
	function close() { modal.classList.remove('open'); if (lastFocus) lastFocus.focus(); }
	$('pmNo').addEventListener('click', close);
	modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
	document.addEventListener('keydown', function (e) {
		if (!modal.classList.contains('open')) return;
		if (e.key === 'Escape') close();
		if (e.key === 'Tab') { var a = $('pmOk'), b = $('pmNo'); if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
	});
	$('pmOk').addEventListener('click', function () { modal.classList.remove('open'); finish(); });
	function finish() {
		var c = B.schedule.filter(function (x) { return x.id === S.cls; })[0], name = (S.who === 'kid' ? $('fKid').value : $('fName').value).trim().split(/\s+/)[0];
		$('doneTxt').textContent = name + ', נרשמת ל' + ST[c.style].he + ' ביום ' + B.days[c.d] + ' ב־' + c.t + ' עם ' + c.who + '. מסלול: ' + plan().name + (plan().price ? ', ₪' + plan().price + ' ב־' + method + ' (הדגמה).' : ', חינם. נתראה בשיעור!');
		$('orderNo').textContent = 'BLL-DEMO-' + Math.floor(1000 + Math.random() * 9000);
		go(5); confetti();
	}

	/* קונפטי */
	function confetti() {
		if (reduce) return;
		var cv = $('confetti'), cx = cv.getContext('2d'), d = Math.min(2, devicePixelRatio || 1), W = cv.width = innerWidth * d, H = cv.height = innerHeight * d;
		var cols = ['#FF2E88', '#FFE600', '#2B3BFF', '#00E0B8', '#FF6A13'], ps = [];
		for (var i = 0; i < 160; i++) ps.push({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 26 * d, vy: (-Math.random() * 22 - 8) * d, r: Math.random() * 6, s: (4 + Math.random() * 6) * d, c: cols[i % 5] });
		var t = 0;
		(function f() {
			cx.clearRect(0, 0, W, H); t++;
			ps.forEach(function (p) { p.vy += .6 * d; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += .2; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore(); });
			if (t < 160) requestAnimationFrame(f); else cx.clearRect(0, 0, W, H);
		})();
	}

	renderCls(); sum(); go(pre ? 2 : 1, true);
	if (pre) document.querySelectorAll('#steps li')[0].className = 'done';

	/* בחירה מכל מקום בעמוד: כרטיס סגנון, שיעור במערכת או מסלול */
	function toJoin() { var j = document.getElementById('join'); if (j) scrollTo({ top: j.getBoundingClientRect().top + scrollY - 80, behavior: reduce ? 'auto' : 'smooth' }); }
	document.addEventListener('click', function (e) {
		var a = e.target.closest('[data-pick-style],[data-pick-class],[data-pick-plan]'); if (!a) return;
		e.preventDefault();
		if (S.step === 5) { location.hash = ''; }
		if (a.dataset.pickClass) {
			var c = B.schedule.filter(function (x) { return x.id === a.dataset.pickClass; })[0];
			S.style = c.style; S.cls = c.id; dancer.setStyle(S.style); renderCls(); sum(); go(2, true);
			document.querySelectorAll('#steps li')[0].className = 'done';
		} else if (a.dataset.pickStyle) {
			if (S.style !== a.dataset.pickStyle) { S.style = a.dataset.pickStyle; S.cls = null; }
			dancer.setStyle(S.style); renderCls(); sum(); go(1, true);
		} else if (a.dataset.pickPlan) {
			S.plan = a.dataset.pickPlan; var r = document.querySelector('#planList input[value="' + S.plan + '"]'); if (r) r.checked = true; sum();
		}
		toJoin();
		setTimeout(function () { var h = document.querySelector('.step:not([hidden]) h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }, reduce ? 0 : 650);
	});
})();
