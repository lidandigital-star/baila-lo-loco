/* Baila Lo Loco · מנוע רקדנית דו־ממדי (front view)
   שלד: אגן → גו → כתפיים/צוואר/ראש, ירכיים → שוקיים → כפות רגליים, זרועות עליונות → אמות.
   זוויות במעלות. 0 = כלפי מטה. חיובי = החוצה מהגוף (לכל צד בנפרד). */
(function () {
	'use strict';
	var L = { thigh: 47, shin: 46, foot: 13, uarm: 30, farm: 27, hand: 7, torso: 54, neck: 9, head: 11.5, hipW: 10.5, shW: 15.5 };
	var P = ['x', 'y', 'rot', 'sx', 'pt', 'tl', 'hd', 'rs', 're', 'ls', 'le', 'rh', 'rk', 'lh', 'lk', 'rf', 'lf', 'gh', 'rq', 'lq', 'rp', 'lp'];
	var BASE = { x: 0, y: 0, rot: 0, sx: 1, pt: 0, tl: 0, hd: 0, rs: 12, re: -8, ls: 12, le: -8, rh: 4, rk: 0, lh: 4, lk: 0, rf: 0.15, lf: 0.15, gh: 0, rq: 0, lq: 0, rp: 0, lp: 0 };
	function k(t, o) { var r = { t: t }; for (var i in BASE) r[i] = BASE[i]; for (var j in o) r[j] = o[j]; return r; }
	function D(a) { return a * Math.PI / 180; }
	function dir(th) { return [Math.sin(D(th)), Math.cos(D(th))]; }

	/* ===== סגנונות ===== */
	var STYLES = {};

	/* SALSA · צעד בסיס צידי (1-2-3, 5-6-7) עם תנועת אגן קובנית: הברך של הרגל הנושאת ישרה, השנייה מתכופפת והאגן עולה בצד הנושא.
	   אחרי 8 ספירות: הכנה, סיבוב ימינה עם יד שמאל מעל הראש, ואז סטיילינג ידיים ושכמות. */
	(function () {
		var A = { rs: 16, re: -58, rp: 62, ls: 16, le: -58, lp: 62 };      // מסגרת: מרפקים ליד הגוף, אמות קדימה
		function m(o) { var r = {}; for (var a in A) r[a] = A[a]; for (var b in o) r[b] = o[b]; return r; }
		STYLES.salsa = { bpm: 180, len: 16, keys: [
			k(0, m({ rh: 5, lh: 5, rq: 12, lq: 12 })),
			k(1, m({ x: 7, lh: 17, lq: 0, rh: 3, rq: 30, pt: 9, tl: -4, hd: -4, rf: 0.45, rs: 20, ls: 12 })),     // שמאל הצידה
			k(2, m({ x: 3, lh: 12, lq: 28, rh: 6, rq: 0, pt: -9, tl: 4, hd: 2, lf: 0.45 })),                       // החלפה לימין
			k(3, m({ x: 0, lh: 5, lq: 0, rh: 5, rq: 28, pt: 9, tl: -4, rf: 0.45 })),                              // סגירה
			k(4, m({ x: 0, lh: 5, rh: 5, rq: 18, lq: 4, pt: 5, tl: -2, hd: 4 })),
			k(5, m({ x: -7, rh: 17, rq: 0, lh: 3, lq: 30, pt: -9, tl: 4, hd: 4, lf: 0.45, ls: 20, rs: 12 })),     // ימין הצידה
			k(6, m({ x: -3, rh: 12, rq: 28, lh: 6, lq: 0, pt: 9, tl: -4, hd: -2, rf: 0.45 })),
			k(7, m({ x: 0, rh: 5, rq: 0, lh: 5, lq: 28, pt: -9, tl: 4, lf: 0.45 })),
			k(8, m({ x: 0, rh: 6, lh: 6, rq: 14, lq: 14, pt: 0, tl: 0, ls: 150, le: 22, lp: 0, hd: 0 })),          // הכנה לסיבוב
			k(9, m({ sx: 0.2, rh: 3, lh: 3, rq: 6, lq: 6, rf: 0.85, lf: 0.85, y: 4, ls: 170, le: 8, lp: 0, rs: 36, re: -90, rp: 40 })),
			k(10, m({ sx: -1, rh: 3, lh: 3, rq: 6, lq: 6, rf: 0.85, lf: 0.85, y: 4, ls: 170, le: 8, lp: 0, rs: 36, re: -90, rp: 40 })),
			k(11, m({ sx: 0.2, rh: 3, lh: 3, rq: 6, lq: 6, rf: 0.85, lf: 0.85, y: 4, ls: 166, le: 10, lp: 0, rs: 36, re: -90, rp: 40 })),
			k(12, m({ sx: 1, rh: 5, lh: 5, rq: 0, lq: 26, pt: -8, tl: 4, rs: 74, re: 26, rp: 0, ls: 74, le: 26, lp: 0, hd: -6 })),   // סיום בפתיחת ידיים
			k(13, m({ x: 5, pt: 10, tl: -5, lh: 15, lq: 0, rq: 30, rs: 125, re: 38, rp: 0, ls: 38, le: -70, lp: 30, hd: -8, rf: 0.5 })),
			k(14, m({ x: 2, pt: -10, tl: 5, rh: 12, rq: 0, lq: 30, rs: 58, re: -40, rp: 20, ls: 125, le: 38, lp: 0, hd: 8, lf: 0.5 })),
			k(15, m({ x: 0, pt: 8, tl: -3, rh: 6, lh: 6, rq: 24, lq: 0, rs: 30, re: -60, ls: 30, le: -60, hd: -2 })),
			k(16, m({ rh: 5, lh: 5, rq: 12, lq: 12 }))
		] };
	})();

	/* HIP HOP · באונס בקצב, היטים לצדדים, בודי־רול, סייד־קיק, קפיצה, גרוב צידי, ספין ופריז */
	STYLES.hiphop = { bpm: 96, len: 16, keys: [
		k(0, { rh: 12, lh: 12, rq: 10, lq: 10, rs: 20, re: -30, ls: 20, le: -30, hd: 0 }),
		k(0.5, { rh: 15, lh: 15, rq: 46, lq: 46, rs: 34, re: 40, ls: 34, le: 40, hd: 8, tl: 0 }),
		k(1, { rh: 12, lh: 12, rq: 12, lq: 12, rs: 22, re: -20, ls: 22, le: -20 }),
		k(1.5, { rh: 15, lh: 15, rq: 46, lq: 46, rs: 34, re: 40, ls: 34, le: 40, hd: -8 }),
		k(2, { rh: 16, lh: 13, rq: 26, lq: 14, rs: 92, re: 0, ls: 34, le: -120, lp: 30, tl: 5, hd: -12, pt: -5 }),     // היט ימינה
		k(2.5, { rh: 16, lh: 13, rq: 46, lq: 36, rs: 92, re: 0, ls: 34, le: -120, lp: 30, tl: 5, hd: -12 }),
		k(3, { rh: 13, lh: 16, rq: 14, lq: 26, ls: 92, le: 0, rs: 34, re: -120, rp: 30, tl: -5, hd: 12, pt: 5 }),      // היט שמאלה
		k(3.5, { rh: 13, lh: 16, rq: 36, lq: 46, ls: 92, le: 0, rs: 34, re: -120, rp: 30, tl: -5, hd: 12 }),
		k(4, { rh: 12, lh: 12, rq: 10, lq: 10, tl: 0, hd: 12, rs: 20, re: 14, ls: 20, le: 14 }),                       // בודי־רול
		k(4.7, { rh: 13, lh: 13, rq: 34, lq: 34, tl: 7, hd: -6, rs: 28, re: 40, ls: 12, le: 24, pt: -7 }),
		k(5.4, { rh: 14, lh: 14, rq: 54, lq: 54, tl: -6, pt: 9, hd: 4, rs: 30, re: 58, ls: 30, le: 58 }),
		k(6, { rh: 12, lh: 12, rq: 12, lq: 12, tl: 0, pt: 0, rs: 18, re: 0, ls: 18, le: 0 }),
		k(6.5, { lh: 62, lk: -8, lq: 0, rh: 8, rq: 30, lf: 0.85, rs: 52, re: 72, ls: 64, le: -36, tl: -8 }),            // סייד־קיק
		k(7, { lh: 14, lq: 24, rh: 14, rq: 22, lf: 0.7, rs: 30, re: 40, ls: 30, le: 40 }),
		k(7.5, { rh: 15, lh: 15, rq: 48, lq: 48, rs: 34, re: 50, ls: 34, le: 50 }),
		k(8, { rh: 16, lh: 16, rq: 62, lq: 62, rs: 40, re: 40, ls: 40, le: 40 }),                                       // הכנה לקפיצה
		k(8.5, { rh: 12, lh: 12, rq: 8, lq: 8, y: 42, rs: 162, re: 6, ls: 162, le: 6, rf: 0.8, lf: 0.8, hd: -6 }),
		k(9, { rh: 17, lh: 17, rq: 60, lq: 60, rs: 60, re: 50, ls: 60, le: 50 }),
		k(10, { x: 10, rh: 9, lh: 24, rq: 30, lq: 8, pt: -9, tl: 7, rs: 40, re: 92, ls: 24, le: 36, hd: -10 }),       // גרוב צידי
		k(10.5, { x: 8, rh: 15, lh: 18, rq: 44, lq: 40, pt: 0, tl: 0, rs: 32, re: 60, ls: 32, le: 60 }),
		k(11, { x: -10, lh: 9, rh: 24, lq: 30, rq: 8, pt: 9, tl: -7, ls: 40, le: 92, rs: 24, re: 36, hd: 10 }),
		k(11.5, { x: -8, rh: 18, lh: 15, rq: 40, lq: 44, rs: 32, re: 60, ls: 32, le: 60 }),
		k(12, { x: 0, rh: 10, lh: 10, rq: 16, lq: 16, rs: 46, re: -100, rp: 40, ls: 46, le: -100, lp: 40, sx: 1 }),     // ספין
		k(12.5, { rh: 7, lh: 7, rq: 8, lq: 8, rs: 40, re: -110, rp: 40, ls: 40, le: -110, lp: 40, sx: 0.2, rf: 0.6, lf: 0.6 }),
		k(13, { rh: 7, lh: 7, rq: 8, lq: 8, rs: 40, re: -110, rp: 40, ls: 40, le: -110, lp: 40, sx: -1, rf: 0.6, lf: 0.6 }),
		k(13.5, { rh: 7, lh: 7, rq: 8, lq: 8, rs: 40, re: -110, rp: 40, ls: 40, le: -110, lp: 40, sx: 0.2 }),
		k(14, { sx: 1, rh: 26, lh: 18, rq: 70, lq: 74, rs: 158, re: 0, ls: 30, le: -96, lp: 20, tl: -8, hd: -14, pt: 4 }), // פריז
		k(15.3, { sx: 1, rh: 26, lh: 18, rq: 70, lq: 74, rs: 158, re: 0, ls: 30, le: -96, lp: 20, tl: -8, hd: -14, pt: 4 }),
		k(16, { rh: 12, lh: 12, rq: 10, lq: 10, rs: 20, re: -30, ls: 20, le: -30, hd: 0 })
	] };

	/* BALLET · פליה בעמידה שנייה, רלווה עם ידיים בחמישית, דוולופה א־לה־סגונד, פסה ופירואט, רוורנס */
	STYLES.ballet = { bpm: 66, len: 16, keys: [
		k(0, { rh: 14, lh: 14, rs: 22, re: 24, ls: 22, le: 24, rf: 0, lf: 0, hd: 0 }),           // עמידה שנייה, ידיים באן־באס
		k(1.5, { rh: 26, lh: 26, rk: -24, lk: -24, rs: 70, re: 20, ls: 70, le: 20, hd: -6 }),     // דמי־פליה, ידיים בשנייה
		k(3, { rh: 14, lh: 14, rs: 80, re: 14, ls: 80, le: 14, hd: 0 }),
		k(4.5, { rh: 7, lh: 7, rf: 0.95, lf: 0.95, rs: 158, re: 28, ls: 158, le: 28, y: 10, hd: 4 }), // רלווה, ידיים בחמישית
		k(6, { rh: 7, lh: 7, rf: 0.95, lf: 0.95, rs: 158, re: 28, ls: 158, le: 28, y: 10, hd: -4 }),
		// דוולופה: הברך עולה (פסה) ואז הרגל נפתחת הצידה
		k(7, { rh: 4, rf: 0.2, lh: 62, lk: -128, lf: 1, rs: 80, re: 16, ls: 80, le: 16, tl: -4 }),
		k(8.3, { rh: 3, rf: 0.2, lh: 98, lk: -6, lf: 1, rs: 96, re: 10, ls: 150, le: 30, tl: -10, hd: 8 }),
		k(9.3, { rh: 3, rf: 0.2, lh: 104, lk: -2, lf: 1, rs: 96, re: 10, ls: 150, le: 30, tl: -12, hd: 8 }),
		k(10.2, { rh: 12, lh: 12, rk: -16, lk: -16, rf: 0, lf: 0, rs: 50, re: 60, ls: 40, le: 40 }),  // הכנה, פליה
		// פירואט אן־דהור בפסה
		k(10.8, { rh: 2, rf: 1, lh: 64, lk: -132, lf: 1, rs: 46, re: 96, ls: 46, le: 96, y: 10, sx: 1 }),
		k(11.3, { rh: 2, rf: 1, lh: 64, lk: -132, lf: 1, rs: 46, re: 96, ls: 46, le: 96, y: 10, sx: 0.08 }),
		k(11.8, { rh: 2, rf: 1, lh: 64, lk: -132, lf: 1, rs: 46, re: 96, ls: 46, le: 96, y: 10, sx: -1 }),
		k(12.3, { rh: 2, rf: 1, lh: 64, lk: -132, lf: 1, rs: 46, re: 96, ls: 46, le: 96, y: 10, sx: 0.08 }),
		k(12.8, { rh: 2, rf: 1, lh: 64, lk: -132, lf: 1, rs: 46, re: 96, ls: 46, le: 96, y: 10, sx: 1 }),
		k(13.4, { rh: 14, lh: 14, rk: -18, lk: -18, rs: 90, re: 10, ls: 90, le: 10, hd: -6 }),       // נחיתה בפליה
		// רוורנס
		k(14.6, { rh: 6, lh: 24, lk: -10, lf: 0.8, tl: 0, rs: 64, re: 18, ls: 64, le: 18, hd: 14, rk: -14 }),
		k(16, { rh: 14, lh: 14, rs: 22, re: 24, ls: 22, le: 24, rf: 0, lf: 0, hd: 0 })
	] };

	/* ACRO · הכנה, גלגלון (cartwheel) מלא, נחיתה, גשר אחורי לעמידה, פוזת סיום */
	STYLES.acro = { bpm: 84, len: 16, keys: [
		k(0, { rs: 165, re: 4, ls: 165, le: 4, rh: 6, lh: 6, x: 34 }),
		k(1, { rs: 165, re: 4, ls: 165, le: 4, rh: 6, lh: 44, lk: -10, lf: 0.8, x: 34, tl: -6 }), // לנג' הכנה
		k(2, { rs: 170, re: 2, ls: 170, le: 2, rh: 30, rk: -22, lh: 34, lk: -4, x: 26, rot: -20, gh: 1 }),
		// גלגלון: הגוף מסתובב במישור הקדמי, ידיים על הרצפה, רגליים בפיצול באוויר
		k(3, { rs: 172, re: 0, ls: 172, le: 0, rh: 60, lh: 60, x: 10, rot: -90, gh: 1, rf: 1, lf: 1 }),
		k(4, { rs: 172, re: 0, ls: 172, le: 0, rh: 70, lh: 70, x: -6, rot: -180, gh: 1, rf: 1, lf: 1 }),
		k(5, { rs: 172, re: 0, ls: 172, le: 0, rh: 60, lh: 60, x: -22, rot: -270, gh: 1, rf: 1, lf: 1 }),
		k(6, { rs: 168, re: 2, ls: 168, le: 2, rh: 34, rk: -10, lh: 26, lk: -24, x: -32, rot: -340, gh: 1, rf: 0.6 }),
		k(7, { rs: 160, re: 6, ls: 160, le: 6, rh: 10, lh: 10, x: -34, rot: -360, rf: 0.2, lf: 0.2 }),
		// גלגלון חזרה
		k(8, { rs: 170, re: 2, ls: 170, le: 2, lh: 30, lk: -22, rh: 34, rk: -4, x: -26, rot: -340, gh: 1 }),
		k(9, { rs: 172, re: 0, ls: 172, le: 0, rh: 60, lh: 60, x: -10, rot: -270, gh: 1, rf: 1, lf: 1 }),
		k(10, { rs: 172, re: 0, ls: 172, le: 0, rh: 70, lh: 70, x: 6, rot: -180, gh: 1, rf: 1, lf: 1 }),
		k(11, { rs: 172, re: 0, ls: 172, le: 0, rh: 60, lh: 60, x: 22, rot: -90, gh: 1, rf: 1, lf: 1 }),
		k(12, { rs: 168, re: 2, ls: 168, le: 2, lh: 34, lk: -10, rh: 26, rk: -24, x: 30, rot: -20, gh: 1, lf: 0.6 }),
		k(13, { rs: 160, re: 6, ls: 160, le: 6, rh: 10, lh: 10, x: 30, rot: 0 }),
		// פוזת סיום: סטאר, ידיים ורגליים פתוחות
		k(14, { rs: 125, re: 0, ls: 125, le: 0, rh: 30, lh: 30, rf: 0.6, lf: 0.6, x: 32, y: 26, hd: -8 }),
		k(15.2, { rs: 125, re: 0, ls: 125, le: 0, rh: 28, lh: 28, rf: 0.4, lf: 0.4, x: 33, y: 0 }),
		k(16, { rs: 165, re: 4, ls: 165, le: 4, rh: 6, lh: 6, x: 34 })
	] };
	// גלגלון: רצף זוויות רציף בלי קפיצה ב-360. הלולאה חוזרת לנקודת ההתחלה בזווית 0.

	/* ===== אינטרפולציה ===== */
	function ease(t) { return t * t * (3 - 2 * t); }
	function sample(st, beat) {
		var ks = st.keys, n = ks.length, b = ((beat % st.len) + st.len) % st.len;
		var i = 0; while (i < n - 1 && ks[i + 1].t <= b) i++;
		var a = ks[i], c = ks[Math.min(i + 1, n - 1)];
		var span = c.t - a.t || 1, u = Math.min(1, Math.max(0, (b - a.t) / span));
		// Catmull-Rom לערכים, עם השכנים
		var a0 = ks[Math.max(0, i - 1)], c1 = ks[Math.min(n - 1, i + 2)];
		var o = {};
		for (var q = 0; q < P.length; q++) {
			var p = P[q], p0 = a0[p], p1 = a[p], p2 = c[p], p3 = c1[p];
			if (p === 'sx' || p === 'gh') { o[p] = p1 + (p2 - p1) * ease(u); continue; }
			var u2 = u * u, u3 = u2 * u;
			o[p] = 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3);
		}
		return o;
	}

	/* ===== קינמטיקה ===== */
	function add(a, b, s) { return [a[0] + b[0] * s, a[1] + b[1] * s]; }
	function solve(o) {
		var R = o.rot, J = {};
		J.pel = [0, 0];
		var th = R + o.tl;                        // כיוון הגו (0 = כלפי מטה, ולכן הגו הולך ל-180)
		J.chest = add(J.pel, dir(th + 180), L.torso);
		J.neck = add(J.chest, dir(th + 180 + o.hd * 0.4), L.neck);
		J.head = add(J.neck, dir(th + 180 + o.hd), L.head + 2);
		var hipLine = dir(R + o.pt + 90), shLine = dir(th + 90 - o.pt * 0.4);
		[['r', -1], ['l', 1]].forEach(function (sd) {
			var n = sd[0], s = sd[1];
			var hip = add(J.pel, hipLine, -s * L.hipW * -1);
			hip = [J.pel[0] + hipLine[0] * L.hipW * s, J.pel[1] + hipLine[1] * L.hipW * s];
			var sh = [J.chest[0] + shLine[0] * L.shW * s, J.chest[1] + shLine[1] * L.shW * s];
			var q = o[n + 'q'];                       // כיפוף ברך קדימה (לכיוון הצופה): הרגל מתקצרת בפרספקטיבה
			var tTh = R + o.pt * 0.5 + s * (o[n + 'h'] + q * 0.12);
			var knee = add(hip, dir(tTh), L.thigh * Math.cos(D(q)));
			var sTh = tTh + s * (o[n + 'k'] - q * 0.2);
			var ank = add(knee, dir(sTh), L.shin * Math.cos(D(q * 0.8)));
			var f = o[n + 'f'];
			var fTh = sTh + s * (82 * (1 - f));
			var toe = add(ank, dir(fTh), L.foot);
			var aTh = th + s * o[n + 's'];
			var elb = add(sh, dir(aTh), L.uarm);
			var fa = aTh + s * o[n + 'e'];
			var pc = Math.cos(D(o[n + 'p']));          // אמה מופנית קדימה: מתקצרת בפרספקטיבה
			var wr = add(elb, dir(fa), L.farm * pc);
			var hand = add(wr, dir(fa), L.hand * Math.max(0.5, pc));
			J[n + 'hip'] = hip; J[n + 'knee'] = knee; J[n + 'ank'] = ank; J[n + 'toe'] = toe;
			J[n + 'sh'] = sh; J[n + 'elb'] = elb; J[n + 'wr'] = wr; J[n + 'hand'] = hand;
		});
		// עיגון לרצפה: הנקודה הנמוכה ביותר (רגליים, ובאקרו גם ידיים) נוגעת ברצפה
		var pts = [J.rank, J.lank, J.rtoe, J.ltoe];
		if (o.gh > 0.5) pts.push(J.rhand, J.lhand, J.head);
		var maxY = -1e9; pts.forEach(function (p) { if (p[1] > maxY) maxY = p[1]; });
		var dy = -maxY - o.y, sx = o.sx;
		var minW = 0.3; var sxe = sx >= 0 ? Math.max(minW, sx) : Math.min(-minW, sx);
		for (var j in J) J[j] = [J[j][0] * sxe + o.x, J[j][1] + dy];
		J._sx = sx;
		return J;
	}

	/* ===== ציור ===== */
	function limb(c, a, b, w) { c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
	function draw(c, J, look, alpha, flat) {
		c.save(); c.globalAlpha = alpha; c.lineCap = 'round'; c.lineJoin = 'round';
		var back = J._sx >= 0 ? 'r' : 'l', front = back === 'r' ? 'l' : 'r';
		var colA = flat || look.body, colB = flat || look.body2;
		function leg(n, col) {
			c.strokeStyle = col; c.fillStyle = col;
			limb(c, J[n + 'hip'], J[n + 'knee'], 15); limb(c, J[n + 'knee'], J[n + 'ank'], 11.5); limb(c, J[n + 'ank'], J[n + 'toe'], 6.5);
		}
		function arm(n, col) {
			c.strokeStyle = col; limb(c, J[n + 'sh'], J[n + 'elb'], 10); limb(c, J[n + 'elb'], J[n + 'wr'], 8); limb(c, J[n + 'wr'], J[n + 'hand'], 7);
		}
		var topA = flat || look.top || colA, topB = flat || look.top2 || look.top || colB;
		function legP(n, col, pant) {
			leg(n, col);
			if (pant) {
				c.strokeStyle = pant;
				if (look.shorts) { var hp = J[n + 'hip'], kn = J[n + 'knee']; limb(c, hp, [hp[0] + (kn[0] - hp[0]) * 0.4, hp[1] + (kn[1] - hp[1]) * 0.4], 17.5); }
				else { limb(c, J[n + 'hip'], J[n + 'knee'], 17); limb(c, J[n + 'knee'], J[n + 'ank'], 13.5); }
			}
		}
		function armP(n, col, sl) {
			arm(n, col);
			if (sl) { c.strokeStyle = sl; limb(c, J[n + 'sh'], J[n + 'elb'], 12); if (look.longSleeve) limb(c, J[n + 'elb'], J[n + 'wr'], 10); }
		}
		legP(back, colB, !flat && look.pants2);
		armP(back, colB, !flat && look.sleeves && topB);
		// גו: מצולע מעוגל בין כתפיים, מותן ואגן
		c.fillStyle = topA; c.strokeStyle = topA;
		var mid = [J.chest[0] * 0.42 + J.pel[0] * 0.58, J.chest[1] * 0.42 + J.pel[1] * 0.58];
		var wx = (J.lsh[0] - J.rsh[0]) * 0.27, wy = (J.lsh[1] - J.rsh[1]) * 0.27;
		var bx = (J.lsh[0] - J.rsh[0]) * 0.42, by = (J.lsh[1] - J.rsh[1]) * 0.42;
		var bust = [J.chest[0] * 0.8 + J.pel[0] * 0.2, J.chest[1] * 0.8 + J.pel[1] * 0.2];
		c.beginPath(); c.moveTo(J.rsh[0], J.rsh[1]); c.lineTo(J.lsh[0], J.lsh[1]);
		c.quadraticCurveTo(bust[0] + bx, bust[1] + by, mid[0] + wx, mid[1] + wy);
		c.quadraticCurveTo(J.lhip[0] + wx * 0.6, J.lhip[1] + wy * 0.6 - 6, J.lhip[0], J.lhip[1]);
		c.lineTo(J.rhip[0], J.rhip[1]);
		c.quadraticCurveTo(J.rhip[0] - wx * 0.6, J.rhip[1] - wy * 0.6 - 6, mid[0] - wx, mid[1] - wy);
		c.quadraticCurveTo(bust[0] - bx, bust[1] - by, J.rsh[0], J.rsh[1]); c.closePath();
		c.lineWidth = 8; c.fill(); c.stroke();
		legP(front, colA, !flat && look.pants);
		// תלבושת לפי סגנון, מעל הירכיים
		if (look.skirt && !flat) skirt(c, J, look);
		if (look.tutu && !flat) tutu(c, J, look);
		c.strokeStyle = colA; c.fillStyle = colA;
		limb(c, J.chest, J.neck, 8);
		// ראש + שיער
		c.beginPath(); c.arc(J.head[0], J.head[1], L.head, 0, Math.PI * 2); c.fill();
		if (!flat && look.hair) {
			c.fillStyle = look.hair;
			var hv = [J.head[0] - J.neck[0], J.head[1] - J.neck[1]], hl = Math.hypot(hv[0], hv[1]) || 1;
			var bun = [J.head[0] + hv[0] / hl * 11, J.head[1] + hv[1] / hl * 11];
			if (look.hairStyle === 'bun') { c.beginPath(); c.arc(bun[0], bun[1], 6.5, 0, 7); c.fill(); }
			else if (look.hairStyle === 'pony') { c.beginPath(); c.arc(bun[0], bun[1], 5, 0, 7); c.fill(); c.strokeStyle = look.hair; limb(c, bun, [bun[0] + 10 * (look._sw || 0) + 6, bun[1] + 18], 6); }
			else if (look.hairStyle === 'cap') { c.beginPath(); c.arc(J.head[0], J.head[1] - 2, L.head + 1, Math.PI * 1.05, Math.PI * 1.95); c.fill(); c.fillRect(J.head[0] - 2, J.head[1] - 6, 18 * (J._sx >= 0 ? 1 : -1), 4); }
			else if (look.hairStyle === 'curls') { for (var i = 0; i < 6; i++) { var a = Math.PI * (1.05 + i * 0.18); c.beginPath(); c.arc(J.head[0] + Math.cos(a) * 11, J.head[1] + Math.sin(a) * 11, 5.2, 0, 7); c.fill(); } }
		}
		c.fillStyle = colA; c.strokeStyle = colA;
		armP(front, colA, !flat && look.sleeves && topA);
		c.restore();
	}
	function skirt(c, J, look) {
		var sw = look._sw || 0, sxa = Math.max(0.35, Math.abs(J._sx));
		var hx = (J.lhip[0] + J.rhip[0]) / 2, hy = (J.lhip[1] + J.rhip[1]) / 2;
		var ux = J.chest[0] - J.pel[0], uy = J.chest[1] - J.pel[1], ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
		var wx = -uy, wy = ux;                                     // כיוון רוחב האגן
		var top = [hx + ux * 12, hy + uy * 12], len = 44, half = 14 * sxa, flare = (40 + Math.abs(sw) * 18) * sxa;
		var hem = [hx - ux * len + sw * 16, hy - uy * len];
		c.fillStyle = look.accent; c.beginPath();
		c.moveTo(top[0] - wx * half, top[1] - wy * half); c.lineTo(top[0] + wx * half, top[1] + wy * half);
		c.quadraticCurveTo(hx + wx * flare * 0.7, hy + wy * flare * 0.7, hem[0] + wx * flare, hem[1] + wy * flare);
		for (var i = 1; i <= 8; i++) { var t = i / 8, f = 1 - 2 * t; c.lineTo(hem[0] + wx * flare * f, hem[1] + wy * flare * f + Math.sin(t * Math.PI * 4 + sw * 3) * 3.5); }
		c.quadraticCurveTo(hx - wx * flare * 0.7, hy - wy * flare * 0.7, top[0] - wx * half, top[1] - wy * half); c.fill();
		c.fillStyle = look.accent2; c.globalAlpha *= 0.55; c.beginPath();
		c.moveTo(hem[0] + wx * flare, hem[1] + wy * flare);
		for (var j = 1; j <= 8; j++) { var t2 = j / 8, f2 = 1 - 2 * t2; c.lineTo(hem[0] + wx * flare * f2, hem[1] + wy * flare * f2 + Math.sin(t2 * Math.PI * 4 + sw * 3) * 3.5); }
		c.lineTo(hem[0] - wx * flare * 0.9 + ux * 8, hem[1] - wy * flare * 0.9 + uy * 8); c.lineTo(hem[0] + wx * flare * 0.9 + ux * 8, hem[1] + wy * flare * 0.9 + uy * 8); c.fill();
		c.globalAlpha /= 0.55;
	}
	function tutu(c, J, look) {
		var cx = (J.lhip[0] + J.rhip[0]) / 2, cy = (J.lhip[1] + J.rhip[1]) / 2 - 2;
		var w = 46 * Math.max(0.25, Math.abs(J._sx));
		c.fillStyle = look.accent; c.beginPath(); c.ellipse(cx, cy, w, 9, Math.atan2(J.lhip[1] - J.rhip[1], J.lhip[0] - J.rhip[0]), 0, Math.PI * 2); c.fill();
		c.fillStyle = look.accent2; c.beginPath(); c.ellipse(cx, cy - 2, w * 0.82, 5, Math.atan2(J.lhip[1] - J.rhip[1], J.lhip[0] - J.rhip[0]), 0, Math.PI * 2); c.fill();
	}

	var LOOKS = {
		salsa: { body: '#F7D2B4', body2: '#DDB08E', top: '#0B0A0F', top2: '#1E1A22', accent: '#FF2E4D', accent2: '#FF8A00', hair: '#1B0B10', hairStyle: 'pony', skirt: true, trail: ['#FF2E4D', '#FF8A00', '#FFD23F'], bg: ['#2A0614', '#5A0A24'], floor: 'rgba(255,46,77,.35)' },
		hiphop: { body: '#C98E66', body2: '#A9714E', top: '#E8FF2E', top2: '#C6DA22', sleeves: true, pants: '#2E5BFF', pants2: '#2342C7', accent: '#2E5BFF', accent2: '#FF2E88', hair: '#0B0B10', hairStyle: 'cap', trail: ['#2E5BFF', '#FF2E88', '#00E5FF'], bg: ['#08080F', '#141432'], floor: 'rgba(46,91,255,.4)' },
		ballet: { body: '#F8DCCB', body2: '#E5BFAA', top: '#FF8FC8', top2: '#E870AE', accent: '#FF8FC8', accent2: '#FFFFFF', hair: '#3A1E2E', hairStyle: 'bun', tutu: true, trail: ['#B7A6FF', '#FF8FC8', '#FFFFFF'], bg: ['#140C26', '#2A1850'], floor: 'rgba(183,166,255,.35)' },
		acro: { body: '#8A5A3C', body2: '#71462C', top: '#7A2BFF', top2: '#5F1FD0', pants: '#7A2BFF', pants2: '#5F1FD0', shorts: true, accent: '#7A2BFF', accent2: '#00E0B8', hair: '#0A1A1C', hairStyle: 'curls', trail: ['#7A2BFF', '#00E0B8', '#FFE600'], bg: ['#041316', '#0B2A30'], floor: 'rgba(0,224,184,.35)' }
	};

	/* ===== רקדנית על קנבס ===== */
	function Dancer(canvas, opts) {
		opts = opts || {};
		this.c = canvas; this.ctx = canvas.getContext('2d');
		this.style = opts.style || 'salsa'; this.scale = opts.scale || 1; this.trails = opts.trails !== false;
		this.bg = opts.bg !== false; this.hist = []; this.t0 = performance.now(); this.beat = 0; this.last = 0;
		this.running = false; this.fixed = opts.fixed; this.groundFrac = opts.ground || 0.86; this._prevPt = 0;
		this.resize(); var me = this;
		this._ro = window.ResizeObserver ? new ResizeObserver(function () { me.resize(); }) : null;
		if (this._ro) this._ro.observe(canvas);
	}
	Dancer.prototype.resize = function () {
		var r = this.c.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
		this.w = Math.max(1, r.width); this.h = Math.max(1, r.height); this.c.width = this.w * d; this.c.height = this.h * d; this.d = d;
	};
	Dancer.prototype.setStyle = function (s) { if (STYLES[s]) { this.style = s; this.hist = []; } };
	Dancer.prototype.frame = function (now) {
		var st = STYLES[this.style], dt = Math.min(0.05, (now - (this.last || now)) / 1000); this.last = now;
		if (this.fixed == null) this.beat += dt * st.bpm / 60; else this.beat = this.fixed;
		var o = sample(st, this.beat), look = LOOKS[this.style];
		look._sw = Math.max(-1, Math.min(1, (o.pt - this._prevPt) * 0.9 + (look._sw || 0) * 0.85)); this._prevPt = o.pt;
		var c = this.ctx, d = this.d, W = this.w, H = this.h;
		var S = this.scale * Math.min(W / 360, H / 300) * 1.0;
		c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
		if (this.bg) {
			var g = c.createRadialGradient(W / 2, H * 0.55, 10, W / 2, H * 0.6, Math.max(W, H) * 0.75);
			g.addColorStop(0, look.bg[1]); g.addColorStop(1, look.bg[0]); c.fillStyle = g; c.fillRect(0, 0, W, H);
			// זרקור
			var sp = c.createRadialGradient(W / 2, H * this.groundFrac, 0, W / 2, H * this.groundFrac, 190 * S);
			sp.addColorStop(0, look.floor); sp.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = sp; c.fillRect(0, 0, W, H);
		}
		var J = solve(o);
		c.translate(W / 2, H * this.groundFrac); c.scale(S, S);
		// צל על הרצפה
		var lift = Math.max(0, Math.min(1, (-o.y) / 40));
		c.fillStyle = 'rgba(0,0,0,' + (0.35 - lift * 0.15) + ')'; c.beginPath(); c.ellipse(o.x, 2, 44 - lift * 10, 6, 0, 0, 7); c.fill();
		if (this.trails) {
			this.hist.push(J); if (this.hist.length > 14) this.hist.shift();
			for (var i = 0; i < this.hist.length - 1; i += 4) {
				var ci = Math.floor(i / 4) % 3, a = 0.10 + i / this.hist.length * 0.22;
				draw(c, this.hist[i], look, a, look.trail[ci]);
			}
		}
		draw(c, J, look, 1);
	};
	Dancer.prototype.start = function () {
		if (this.running) return; this.running = true; var me = this;
		(function loop(t) { if (!me.running) return; me.frame(t); me.raf = requestAnimationFrame(loop); })(performance.now());
	};
	Dancer.prototype.stop = function () { this.running = false; cancelAnimationFrame(this.raf); };
	Dancer.STYLES = STYLES; Dancer.LOOKS = LOOKS; Dancer.sample = sample;
	window.Dancer = Dancer;
})();
