/* Baila Lo Loco · מערכת שעות עם סינון */
(function () {
	'use strict';
	var B = window.BLL, grid = document.getElementById('weekGrid'), F = { style: 'all', age: 'all' };
	var today = (function () { try { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', weekday: 'short' }).format(new Date())); } catch (e) { return new Date().getDay(); } })();
	grid.innerHTML = B.days.map(function (name, d) {
		var items = B.schedule.filter(function (x) { return x.d === d; }).sort(function (a, b) { return a.t < b.t ? -1 : 1; });
		return '<div class="day' + (d === today ? ' now' : '') + '"><h3>' + name + (d === today ? ' · היום' : '') + '</h3>' + items.map(function (x) {
			var s = B.styles[x.style];
			return '<a class="cls" data-style="' + x.style + '" data-age="' + x.age + '" style="--c:' + s.color + '" href="#join" data-pick-class="' + x.id + '" aria-label="' + x.t + ' ' + s.he + ' ' + x.level + ' · ' + x.age + ' ' + x.who + ', יום ' + name + '. להרשמה"><b>' + x.t + '</b><span>' + s.he + '</span><small>' + x.level + ' · ' + x.age + '</small><small>' + x.who + '</small></a>';
		}).join('') + '<p class="empty" hidden>אין שיעורים בסינון הזה</p></div>';
	}).join('');
	function apply() {
		grid.querySelectorAll('.day').forEach(function (day) {
			var shown = 0;
			day.querySelectorAll('.cls').forEach(function (c) {
				var ok = (F.style === 'all' || c.dataset.style === F.style) && (F.age === 'all' || c.dataset.age === F.age);
				c.classList.toggle('hide', !ok); if (ok) shown++;
			});
			day.querySelector('.empty').hidden = shown > 0;
		});
	}
	document.querySelectorAll('.fbtn').forEach(function (b) {
		b.addEventListener('click', function () {
			F[b.dataset.f] = b.dataset.v;
			document.querySelectorAll('.fbtn[data-f="' + b.dataset.f + '"]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
			apply();
		});
	});
	apply();
})();
