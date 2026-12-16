(() => {
  'use strict';

  const SUPABASE_URL = 'https://sepyvmkjlcjchjirlsvn.supabase.co';
  // Publishable key: safe in a public page. It can only call the two sign-up functions below.
  const SUPABASE_KEY = 'sb_publishable_NivQ-VWzg7urgXEdO6wCRw_0FOz6CC5';
  const PLAY_TEST_URL = 'https://play.google.com/apps/internaltest/4701700289443084804';
  const APP_STORE_URL = 'https://apps.apple.com/app/id6843745777';
  const SHOW_COUNT_FROM = 30;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ================= Words ================= */
  const AR = {
    'nav.roles': 'لمن التطبيق', 'nav.week': 'أسبوع', 'nav.faq': 'أسئلة', 'nav.join': 'انضم للتجربة',
    'hero.kicker': 'التجربة المبكرة على أندرويد مفتوحة · مصر',
    'hero.title': 'مصر بيت الإسكواش في العالم.<br><em>والآن لها تطبيق على قدرها.</em>',
    'hero.lede': 'جداول التمرين، وجلسات الفريق، والحضور، وتقارير التقدّم، وحجز المدربين، للاعبين والمدربين وأولياء الأمور. نفتح الباب الآن لأول المختبرين على Google Play.',
    'hero.cta': 'احصل على دخول مبكر',
    'hero.ios': 'عندك آيفون؟ التطبيق متاح بالفعل على App Store',
    'hero.counter': 'شخصًا على القائمة بالفعل',
    'hud.rally': 'الرالي', 'hud.hint': 'اضغط على الحائط الأمامي لتوجيه الضربة التالية',
    'roles.eyebrow': 'تطبيق واحد لكل من حول الملعب',
    'roles.title': 'مصمَّم لكل من حول الملعب.',
    'role.player': 'لاعب', 'role.coach': 'مدرب', 'role.parent': 'ولي أمر', 'role.club': 'نادٍ',
    'player.h': 'اعرف ما القادم، وشاهد نفسك تتحسّن.',
    'player.1': 'كل جلسات الفريق والدروس الخاصة وتمارينك الفردية في تقويم واحد',
    'player.2': 'بطاقة لاعب فيها تصنيفك وفئتك العمرية ومضربك وأسلوب لعبك',
    'player.3': 'تقارير المدرب بدرجات لكل ضربة، شهرًا بعد شهر',
    'player.4': 'اعثر على مدرب أو شريك تمرين قريب منك',
    'coach.h': 'أدِر فرقك بدون فوضى واتساب.',
    'coach.1': 'فرق وجلسات ودعوات تصل لكل اللاعبين مرة واحدة',
    'coach.2': 'الحضور في ثوانٍ، من جانب الملعب مباشرة',
    'coach.3': 'تقارير شهرية وربع سنوية تتابع كل ضربة مع الوقت',
    'coach.4': 'شارك ملاحظاتك مع باقي مدربي نفس اللاعب',
    'parent.h': 'تابع إسكواش ابنك أو بنتك بدون تخمين.',
    'parent.1': 'شاهد تقويم طفلك، وأضف الجلسات أو عدّلها',
    'parent.2': 'احجز جلسة خاصة مع مدربه مباشرة',
    'parent.3': 'اقرأ كل تقرير تقدّم يكتبه المدرب',
    'parent.4': 'حدّث بطاقة اللاعب الخاصة به، ويصله إشعار بذلك',
    'app.next': 'التالي', 'app.next7': 'الأيام السبعة القادمة', 'app.team': 'جلسات الفريق', 'app.private': 'خاصة',
    'app.progress': 'تقدّمي', 'app.today': 'اليوم · ٥:٠٠ م', 'app.squad': 'فريق تحت ١٥ · ملعب ٣', 'app.present': 'حاضرون',
    'app.attendance': 'الحضور', 'app.childweek': 'أسبوع ملك', 'app.book': 'احجز جلسة مع الكوتش نور', 'app.report': 'تقرير جديد',
    'shot.drop': 'دروب فورهاند', 'shot.length': 'طول الباكهاند', 'shot.move': 'الحركة',
    'ev.team': 'فريق · ٦ م', 'ev.gym': 'جيم · ٤ م', 'ev.private': 'خاصة · ٧ م',
    'd.sat': 'سبت', 'd.sun': 'أحد', 'd.mon': 'اثنين', 'd.tue': 'ثلاثاء', 'd.wed': 'أربعاء',
    'nav.home': 'الرئيسية', 'nav.calendar': 'التقويم', 'nav.book': 'احجز', 'nav.connections': 'العلاقات', 'nav.market': 'السوق',
    'week.eyebrow': 'من السبت إلى الجمعة', 'week.title': 'أسبوع إسكواش على Squash It.',
    'd.saturday': 'السبت', 'd.sunday': 'الأحد', 'd.monday': 'الاثنين', 'd.tuesday': 'الثلاثاء', 'd.wednesday': 'الأربعاء', 'd.thursday': 'الخميس', 'd.friday': 'الجمعة',
    'w.sat': 'الكوتش نور يفتح جلسة فريق نهاية الأسبوع. اثنا عشر لاعبًا تصلهم الدعوة مرة واحدة.',
    'w.sun': 'عمر يضيف جلسة جوستينج فردية إلى تقويمه، بجانب جلسات فريقه.',
    'w.mon': 'الحضور يُسجَّل في ثلاثين ثانية، من جانب الملعب.',
    'w.tue': 'أمّ تحجز درسًا خاصًا مع مدرب ابنتها. بدون مكالمات لا تنتهي.',
    'w.wed': 'يصل التقرير الشهري: دروب الفورهاند ارتفع من ٦ إلى ٧.',
    'w.thu': 'مدرّبان لنفس اللاعب يتشاركان تقاريرهما قبل بطولة.',
    'w.fri': 'مضرب شبه جديد يجد صاحبًا جديدًا في السوق. يوم راحة.',
    'steps.eyebrow': 'كيف تعمل التجربة', 'steps.title': 'ثلاث خطوات، ثم إلى الملعب.',
    's1.h': 'اترك حساب Google الخاص بك', 's1.p': 'لا يسمح Google Play بدخول المختبرين إلا بالبريد الإلكتروني لحساب Google الموجود على هواتفهم.',
    's2.h': 'نضيفك ونرسل لك الرابط', 's2.p': 'نضيفك إلى تجربة Squash It على Google Play ونرسل لك رابط الانضمام.',
    's3.h': 'ثبّت، العب، وأخبرنا', 's3.p': 'استخدمه مع فريقك فعلًا. أي شيء لا يبدو صحيحًا، أخبرنا؛ نحن نقرأ كل رسالة.',
    'join.eyebrow': 'دخول مبكر', 'join.title': 'كن من أوائل من في الملعب.',
    'join.p': 'المختبرون يشكّلون ما نبنيه بعد ذلك. الأمر يأخذ ثلاثين ثانية، ويمكنك ترك التجربة متى شئت.',
    'f.name': 'اسمك', 'f.name.ph': 'ملك عادل', 'f.role': 'أنا', 'f.phone': 'هاتفي',
    'f.email.android': 'بريد حساب Google', 'f.email.iphone': 'بريدك الإلكتروني',
    'f.hint.android': 'الحساب المسجَّل في Play Store على هاتفك.', 'f.hint.iphone': 'سنرسل لك الأخبار والمزايا الجديدة أولًا.',
    'f.wa': 'رقم واتساب', 'f.wa.hint': 'سنرسل لك رابط الدعوة هنا أيضًا.',
    'err.wa': 'رقم واتساب هذا لا يبدو صحيحًا.',
    'f.city': 'المدينة', 'f.optional': '(اختياري)', 'f.city.ph': 'القاهرة',
    'f.submit': 'انضم للتجربة', 'f.fine': 'نستخدم بياناتك فقط لدعوتك ولسؤالك عن تجربتك.', 'f.privacy': 'الخصوصية',
    'err.name': 'اكتب اسمك (حرفان على الأقل).', 'err.email': 'هذا البريد الإلكتروني لا يبدو صحيحًا.',
    'err.net': 'تعذّر الوصول إلينا. تأكد من الاتصال وحاول مرة أخرى.',
    'done.h': 'أنت على القائمة.',
    'done.android': 'سنضيف {email} إلى تجربة Google Play ونرسل لك رابط الانضمام. إذا أضفناك بالفعل، يفتح هذا الرابط التجربة.',
    'done.android.cta': 'افتح التجربة على Google Play',
    'done.iphone': 'لا داعي للانتظار: Squash It متاح الآن على App Store. سنراسلك على {email} بالجديد أولًا.',
    'done.iphone.cta': 'حمّله من App Store',
    'done.again': 'أضف شخصًا آخر',
    'faq.eyebrow': 'أسئلة', 'faq.title': 'قبل أن تسجّل.',
    'q1': 'هل Squash It مجاني؟', 'a1': 'الانضمام للتجربة بدون أي تكلفة. لاحقًا سيكون لـ Squash It باقات مدفوعة. سنعلن عنها قبل بدايتها، ولن يُخصم منك أي مبلغ إلا إذا اخترت باقة بنفسك.',
    'q2': 'لماذا تحتاجون بريد حساب Google؟', 'a2': 'Google Play يفتح التجربة فقط لحسابات Google الموجودة على قائمته. استخدم الحساب المسجَّل في Play Store على هاتفك الأندرويد. لا يشترط أن ينتهي بـ gmail.com.',
    'q3': 'عندي آيفون. هل أستطيع الانضمام؟', 'a3': 'لا داعي للانتظار: Squash It متاح بالفعل على App Store. سجّل هنا على أي حال إن أردت معرفة المزايا الجديدة أولًا.',
    'q4': 'هل هو للمبتدئين أيضًا؟', 'a4': 'نعم. من أول درس حتى التصنيف القومي، للاعبين والمدربين وأولياء الأمور. الحسابات لمن عمره ١٣ عامًا فأكثر.',
    'q5': 'هل أستطيع ترك التجربة؟', 'a5': 'في أي وقت، من صفحة التجربة على Google Play. حسابك على Squash It يبقى لك.',
    'foot.help': 'المساعدة', 'foot.terms': 'الشروط', 'foot.privacy': 'الخصوصية', 'foot.made': 'صُنع في القاهرة، لمجتمع الإسكواش في مصر.',
    'today': 'اليوم',
  };
  const EN_EXTRA = {
    'f.email.android': 'Google account email', 'f.email.iphone': 'Your email',
    'f.hint.android': 'The one signed in to Play Store on your phone.', 'f.hint.iphone': "We'll tell you about new features first.",
    'err.name': 'Add your name (at least 2 letters).', 'err.email': "That email doesn't look right.",
    'err.wa': "That WhatsApp number doesn't look right.",
    'err.net': "We couldn't reach the server. Check your connection and try again.",
    'done.android': "We'll add {email} to the Google Play test and email you the link to join. If we've already added you, this opens the test.",
    'done.android.cta': 'Open the test on Google Play',
    'done.iphone': "No need to wait: Squash It is on the App Store now. We'll write to {email} with news first.",
    'done.iphone.cta': 'Get it on the App Store',
    'today': 'Today',
  };
  const CITIES = {
    en: ['Cairo', 'Giza', 'Alexandria', 'New Cairo', '6th of October', 'Sheikh Zayed', 'Mansoura', 'Tanta', 'Port Said', 'Ismailia', 'Hurghada', 'El Gouna'],
    ar: ['القاهرة', 'الجيزة', 'الإسكندرية', 'القاهرة الجديدة', '٦ أكتوبر', 'الشيخ زايد', 'المنصورة', 'طنطا', 'بورسعيد', 'الإسماعيلية', 'الغردقة', 'الجونة'],
  };

  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] ??= el.innerHTML; });
  $$('[data-i18n-ph]').forEach(el => { EN[el.dataset.i18nPh] ??= el.placeholder; });
  Object.assign(EN, EN_EXTRA);

  let lang = localStorage.getItem('si-lang') || (navigator.language || '').toLowerCase().startsWith('ar') && 'ar' || 'en';
  const t = (k, vars = {}) => ((lang === 'ar' ? AR[k] : EN[k]) ?? EN[k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $('#lang').innerHTML = lang === 'ar' ? '<span lang="en">EN</span>' : '<span lang="ar">عربي</span>';
    $('#cities').innerHTML = CITIES[lang].map(c => `<option value="${c}">`).join('');
    document.title = lang === 'ar' ? 'Squash It · دخول مبكر في مصر' : 'Squash It · Early access in Egypt';
    setDates(); markToday(); updateEmailCopy(); restartNext(); moveAllInks();
    if (!$('#done').hidden) showDone(lastDone);
  }
  $('#lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('si-lang', lang);
    applyLang();
  });

  /* ================= Header ================= */
  const top = $('#top');
  const onScroll = () => top.classList.toggle('solid', scrollY > innerHeight * .55);
  addEventListener('scroll', onScroll, { passive: true });

  /* ================= Court: a live rally in perspective ================= */
  // Metres. Front wall at z = 0, back wall at z = 9.75, side walls at x = ±3.2.
  const court = $('#court');
  const ctx = court.getContext('2d');
  const W_HALF = 3.2, LEN = 9.75, OUT_FRONT = 4.57, OUT_BACK = 2.13, SERVICE = 1.78, TIN = .48, SHORT = 5.44, BOX = 1.6;
  const G = 9.8, BALL_R = .1;
  let vw = 0, vh = 0, dpr = 1, f = 0, cx = 0, hy = 0;
  const cam = { y: 1.9, z: 13.2 };
  const ball = { x: .4, y: .9, z: 8.2, vx: 0, vy: 0, vz: 0, bounced: 0, hitWall: false, trail: [] };
  const marks = [];
  let aim = null, rally = 0, last = 0, running = true;

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    vw = court.clientWidth; vh = court.clientHeight;
    court.width = vw * dpr; court.height = vh * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = vw > 900;
    // The front wall sits upper right on wide screens, centred on phones.
    f = (wide ? .36 : .74) * vw * cam.z / (W_HALF * 2);
    f = Math.min(f, vh * (wide ? .42 : .3) * cam.z / OUT_FRONT);
    cx = wide ? vw * .68 : vw * .5;
    hy = vh * (wide ? .4 : .27);
  }
  const P = (x, y, z) => { const d = cam.z - z; return [cx + x * f / d, hy - (y - cam.y) * f / d, f / d]; };
  function line(a, b, color, w = 1) {
    const p = P(...a), q = P(...b);
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  }

  function drawCourt() {
    const L = 'rgba(214,240,225,.20)', Ls = 'rgba(214,240,225,.12)', RED = 'rgba(229,72,77,.85)';
    // Front wall plane, softly lit
    const a = P(-W_HALF, OUT_FRONT, 0), b = P(W_HALF, 0, 0);
    const g = ctx.createLinearGradient(0, a[1], 0, b[1]);
    g.addColorStop(0, 'rgba(255,255,255,.035)'); g.addColorStop(1, 'rgba(255,255,255,.07)');
    ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    // Floor and wall edges
    for (const s of [-1, 1]) {
      line([s * W_HALF, 0, 0], [s * W_HALF, 0, LEN], Ls);
      line([s * W_HALF, 0, 0], [s * W_HALF, OUT_FRONT, 0], Ls);
      // Side-wall out line, sloping from the front wall to the back
      line([s * W_HALF, OUT_FRONT, 0], [s * W_HALF, OUT_BACK, LEN], L, 1.4);
      // Service box
      line([s * W_HALF, 0, SHORT + BOX], [s * (W_HALF - BOX), 0, SHORT + BOX], L);
      line([s * (W_HALF - BOX), 0, SHORT], [s * (W_HALF - BOX), 0, SHORT + BOX], L);
    }
    line([-W_HALF, 0, 0], [W_HALF, 0, 0], Ls);
    line([-W_HALF, OUT_FRONT, 0], [W_HALF, OUT_FRONT, 0], L, 1.6);
    line([-W_HALF, SERVICE, 0], [W_HALF, SERVICE, 0], L, 1.2);
    line([-W_HALF, 0, SHORT], [W_HALF, 0, SHORT], L, 1.2);
    line([0, 0, SHORT], [0, 0, LEN], L, 1.2);
    // The tin: the red line from our logo
    const t1 = P(-W_HALF, TIN, 0), t2 = P(W_HALF, 0, 0);
    ctx.fillStyle = 'rgba(229,72,77,.10)'; ctx.fillRect(t1[0], t1[1], t2[0] - t1[0], t2[1] - t1[1]);
    line([-W_HALF, TIN, 0], [W_HALF, TIN, 0], RED, 2);
    // Small engineering labels
    if (vw > 700) {
      ctx.font = '10px ui-monospace, Consolas, monospace'; ctx.fillStyle = 'rgba(214,240,225,.38)';
      const lab = (y, s) => { const p = P(W_HALF, y, 0); ctx.fillText(s, p[0] + 8, p[1] + 3); };
      lab(OUT_FRONT, 'OUT 4.57'); lab(SERVICE, 'SERVICE 1.78'); lab(TIN, 'TIN 0.48');
    }
  }

  function hitTowards(tx, ty) {
    // Velocity that reaches the front wall at (tx, ty) after a flight of t seconds.
    const speed = 13 + Math.random() * 6;
    const t = Math.max(ball.z, .5) / speed;
    ball.vz = -speed;
    ball.vx = (tx - ball.x) / t;
    ball.vy = (ty - ball.y + .5 * G * t * t) / t;
    ball.bounced = 0; ball.hitWall = false;
  }
  function randomTarget() {
    const low = Math.random() < .35; // drops and kills low, drives and lengths higher
    return [(Math.random() * 2 - 1) * 2.5, low ? TIN + .1 + Math.random() * .4 : SERVICE - .2 + Math.random() * 1.6];
  }

  function step(dt) {
    ball.vy -= G * dt;
    ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.z += ball.vz * dt;
    if (ball.z <= BALL_R && ball.vz < 0) {
      ball.z = BALL_R; ball.vz = -ball.vz * .62; ball.vx *= .85; ball.hitWall = true;
      marks.push({ x: ball.x, y: ball.y, z: 0, life: 1, tin: ball.y < TIN });
      rally = ball.y < TIN ? 0 : rally + 1;
      $('#rally').textContent = rally;
    }
    if (Math.abs(ball.x) >= W_HALF - BALL_R) { ball.x = Math.sign(ball.x) * (W_HALF - BALL_R); ball.vx = -ball.vx * .7; }
    if (ball.y <= BALL_R && ball.vy < 0) {
      ball.y = BALL_R; ball.vy = -ball.vy * .5; ball.vx *= .8; ball.vz *= .8; ball.bounced++;
      marks.push({ x: ball.x, y: 0, z: ball.z, life: .7, floor: true });
    }
    if (ball.z >= LEN - BALL_R) { ball.z = LEN - BALL_R; ball.vz = -Math.abs(ball.vz) * .5; }
    // A player meets the ball on its way back, after one bounce (or volleys at the back).
    const ready = ball.hitWall && ball.vz > 0 && (ball.bounced >= 1 && ball.y < 1.1 && ball.z > 5.6 || ball.z > 8.6);
    if (ready || (aim && ball.hitWall && ball.vz > 0 && ball.z > 3.5)) {
      const [tx, ty] = aim || randomTarget(); aim = null; hitTowards(tx, ty);
    }
    if (ball.bounced > 3) { ball.x = 0; ball.y = 1; ball.z = 8; hitTowards(...randomTarget()); }
  }

  function drawBall() {
    // Shadow on the floor
    const s = P(ball.x, 0, ball.z);
    const h = Math.max(0, 1 - ball.y / 4);
    ctx.fillStyle = `rgba(0,0,0,${.35 * h})`;
    ctx.beginPath(); ctx.ellipse(s[0], s[1], BALL_R * s[2] * 1.5, BALL_R * s[2] * .45, 0, 0, Math.PI * 2); ctx.fill();
    // Trail
    ball.trail.push(P(ball.x, ball.y, ball.z)); if (ball.trail.length > 14) ball.trail.shift();
    for (let i = 1; i < ball.trail.length; i++) {
      const p = ball.trail[i - 1], q = ball.trail[i];
      ctx.strokeStyle = `rgba(127,214,168,${(i / ball.trail.length) * .45})`;
      ctx.lineWidth = Math.min(10, Math.max(1, BALL_R * q[2] * (i / ball.trail.length)));
      ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    // The ball: black, double yellow dot
    const [x, y, k] = P(ball.x, ball.y, ball.z); const r = Math.max(2.5, BALL_R * k);
    const gr = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    gr.addColorStop(0, '#3a403c'); gr.addColorStop(1, '#0c0f0d');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.stroke();
    if (r > 4) {
      ctx.fillStyle = '#FFD43B';
      ctx.beginPath(); ctx.arc(x - r * .3, y - r * .25, r * .2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + r * .25, y + r * .3, r * .2, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawMarks(dt) {
    for (let i = marks.length - 1; i >= 0; i--) {
      const m = marks[i]; m.life -= dt * .25;
      if (m.life <= 0) { marks.splice(i, 1); continue; }
      const [x, y, k] = P(m.x, m.y, m.z);
      ctx.fillStyle = m.tin ? `rgba(229,72,77,${m.life * .7})` : `rgba(214,240,225,${m.life * .28})`;
      ctx.beginPath();
      if (m.floor) ctx.ellipse(x, y, BALL_R * k * 1.3, BALL_R * k * .4, 0, 0, Math.PI * 2);
      else ctx.arc(x, y, BALL_R * k * (1 + (1 - m.life) * 1.5), 0, Math.PI * 2);
      ctx.fill();
    }
    if (aimMark) {
      aimMark.life -= dt * 1.2;
      if (aimMark.life > 0) {
        const [x, y, k] = P(aimMark.x, aimMark.y, 0); const r = BALL_R * k * (3 - aimMark.life * 1.5);
        ctx.strokeStyle = `rgba(127,214,168,${aimMark.life})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - r - 6, y); ctx.lineTo(x - r + 3, y); ctx.moveTo(x + r - 3, y); ctx.lineTo(x + r + 6, y); ctx.stroke();
      } else aimMark = null;
    }
  }
  let aimMark = null;

  function frame(now) {
    const dt = Math.min(.033, (now - last) / 1000 || 0) * .62; last = now;
    ctx.clearRect(0, 0, vw, vh);
    drawCourt();
    if (!reduceMotion) { const n = 3; for (let i = 0; i < n; i++) step(dt / n); }
    drawMarks(dt); drawBall();
    if (running && !reduceMotion) requestAnimationFrame(frame);
  }

  court.addEventListener('pointerdown', e => {
    const r = court.getBoundingClientRect();
    const sx = e.clientX - r.left, sy = e.clientY - r.top;
    const x = (sx - cx) * cam.z / f, y = cam.y - (sy - hy) * cam.z / f;
    if (Math.abs(x) <= W_HALF - .1 && y > 0 && y < OUT_FRONT) {
      aim = [x, y]; aimMark = { x, y, life: 1 };
      if (!ball.hitWall || ball.vz > 0) { hitTowards(x, y); aim = null; }
    }
  });

  size(); addEventListener('resize', size);
  hitTowards(...randomTarget());
  new IntersectionObserver(([e]) => {
    const was = running; running = e.isIntersecting;
    if (running && !was && !reduceMotion) { last = performance.now(); requestAnimationFrame(frame); }
  }).observe(court);
  requestAnimationFrame(t0 => { last = t0; frame(t0); });

  /* ================= Segmented controls (tabs and form) ================= */
  function moveInk(group) {
    const ink = group.querySelector('.tab-ink, .seg-ink');
    const on = group.querySelector('[aria-selected="true"], [aria-pressed="true"]');
    if (!ink || !on) return;
    const gr = group.getBoundingClientRect(), or = on.getBoundingClientRect();
    ink.style.width = or.width + 'px';
    ink.style.transform = `translateX(${or.left - gr.left}px)`;
  }
  const moveAllInks = () => $$('.tabs, .seg').forEach(moveInk);
  addEventListener('resize', moveAllInks);
  document.fonts?.ready.then(moveAllInks);

  /* ================= Roles + phone ================= */
  let role = 'player';
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };

  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('button[data-role]'); if (!b) return;
    setRole(b.dataset.role, true);
  });
  $('#tabs').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const order = ['player', 'coach', 'parent'];
    const fwd = (e.key === 'ArrowRight') !== (document.dir === 'rtl');
    const next = order[(order.indexOf(role) + (fwd ? 1 : 2)) % 3];
    setRole(next, true); $(`#tabs [data-role="${next}"]`).focus();
  });

  function setRole(r, byUser) {
    role = r; if (byUser) userPicked = true;
    $$('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.role === r));
    $$('.role-panel').forEach(p => p.hidden = p.dataset.panel !== r);
    $$('.scr').forEach(s => { s.hidden = s.dataset.screen !== r; s.classList.remove('live'); });
    moveInk($('#tabs'));
    runScreen();
  }

  function setDates() {
    const d = new Date();
    const s = d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    $$('[data-date]').forEach(el => el.textContent = s);
  }

  const NEXT = {
    en: [['Tomorrow · 7:00 PM', 'Team drills', 'with Coach Nour · Court 2'], ['Thursday · 6:30 PM', 'Private lesson', 'Length and volleys'], ['Saturday · 10:00 AM', 'Match practice', 'U17 squad · Court 1']],
    ar: [['غدًا · ٧:٠٠ م', 'تدريبات الفريق', 'مع الكوتش نور · ملعب ٢'], ['الخميس · ٦:٣٠ م', 'درس خاص', 'الطول والضربات الطائرة'], ['السبت · ١٠:٠٠ ص', 'تدريب مباريات', 'فريق تحت ١٧ · ملعب ١']],
  };
  const TOASTS = {
    player: { en: 'Coach Nour added your monthly report', ar: 'الكوتش نور أضاف تقريرك الشهري' },
    coach: { en: 'Malak confirmed Saturday\'s session', ar: 'ملك أكّدت جلسة السبت' },
    parent: { en: 'Coach Nour accepted Wednesday 7 PM', ar: 'الكوتش نور وافق على الأربعاء ٧ م' },
  };
  let nextI = 0, nextTimer = 0;
  function restartNext() {
    const box = $('#next-rot'); clearInterval(nextTimer); nextI = 0;
    const render = () => {
      const [when, what, sub] = NEXT[lang][nextI % 3];
      const old = box.querySelector('.slide');
      const el = document.createElement('div'); el.className = 'slide pre';
      el.innerHTML = `<p class="next-h">${what}</p><p class="next-s">${when} · ${sub}</p>`;
      box.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('pre')));
      if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 500); }
      nextI++;
    };
    box.innerHTML = ''; render();
    if (!reduceMotion) nextTimer = setInterval(render, 3200);
  }

  function countUp(el) {
    const to = +el.dataset.count; let n = 0;
    if (reduceMotion) { el.textContent = to; return; }
    const tick = () => { el.textContent = n; if (n++ < to) later(tick, 120); };
    tick();
  }

  function toast() {
    const el = $('#toast');
    $('#toast-text').textContent = TOASTS[role][lang];
    el.classList.add('show'); later(() => el.classList.remove('show'), 2800);
  }

  function runScreen() {
    clearTimers(); $('#toast').classList.remove('show');
    const scr = $(`.scr[data-screen="${role}"]`);
    requestAnimationFrame(() => scr.classList.add('live'));
    if (role === 'player') {
      $$('[data-count]', scr).forEach(countUp);
      later(toast, 1800);
    }
    if (role === 'coach') {
      const rows = $$('#roster li'); let present = 0;
      rows.forEach(li => li.classList.remove('in')); $('#present').textContent = 0;
      [0, 1, 2, 4, 5].forEach((idx, i) => later(() => {
        rows[idx].classList.add('in'); $('#present').textContent = ++present;
      }, 700 + i * 520));
      later(toast, 4000);
    }
    if (role === 'parent') {
      const booked = $('#booked'), btn = $('#book-btn');
      booked.classList.remove('on');
      later(() => btn.classList.add('press'), 1100);
      later(() => { btn.classList.remove('press'); booked.classList.add('on'); }, 1300);
      later(toast, 2100);
    }
    if (!userPicked && !reduceMotion) later(() => {
      if (!userPicked && phoneVisible) setRole({ player: 'coach', coach: 'parent', parent: 'player' }[role]);
    }, 7600);
  }
  let userPicked = false, phoneVisible = false;

  // Tilt the phone toward the pointer
  const stage = $('#stage'), phone = $('#phone');
  if (matchMedia('(hover: hover)').matches && !reduceMotion) {
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      phone.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 12}deg)`;
    });
    stage.addEventListener('pointerleave', () => { phone.style.transform = ''; });
  }
  new IntersectionObserver(([e]) => {
    const was = phoneVisible; phoneVisible = e.isIntersecting;
    if (phoneVisible && !was) runScreen();
  }, { threshold: .35 }).observe(stage);

  /* ================= Week: today is highlighted ================= */
  function markToday() {
    const dow = new Date().getDay();
    $$('#days li').forEach((li, i) => {
      li.dataset.n = String(i + 1).padStart(2, '0');
      li.dataset.today = t('today');
      li.classList.toggle('today', +li.dataset.dow === dow);
    });
  }
  const days = $('#days');
  let drag = null;
  days.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, s: days.scrollLeft }; days.classList.add('drag'); });
  addEventListener('pointermove', e => { if (drag) days.scrollLeft = drag.s - (e.clientX - drag.x); });
  addEventListener('pointerup', () => { if (drag) { drag = null; days.classList.remove('drag'); } });
  let weekCentred = false;
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || weekCentred) return; weekCentred = true;
    const today = $('#days li.today'); if (!today) return;
    const left = today.offsetLeft - (days.clientWidth - today.clientWidth) / 2;
    days.scrollTo({ left: document.dir === 'rtl' ? -Math.abs(days.scrollWidth - days.clientWidth - left) : left, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, { threshold: .4 }).observe(days);

  /* ================= Form ================= */
  const form = $('#form');
  const val = name => form.querySelector(`.seg[data-name="${name}"] [aria-pressed="true"]`).dataset.v;
  $$('.seg', form).forEach(seg => seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', seg).forEach(x => x.setAttribute('aria-pressed', x === b));
    moveInk(seg);
    if (seg.dataset.name === 'os') updateEmailCopy();
  }));
  function updateEmailCopy() {
    const os = val('os');
    $('#email-label').innerHTML = t(`f.email.${os}`); $('#email-label').dataset.i18n = `f.email.${os}`;
    $('#email-hint').innerHTML = t(`f.hint.${os}`); $('#email-hint').dataset.i18n = `f.hint.${os}`;
  }

  const err = $('#form-error');
  const showError = (msg, field) => {
    err.textContent = msg; err.hidden = false;
    if (field) { field.setAttribute('aria-invalid', 'true'); field.focus(); }
  };
  $$('input', form).forEach(i => i.addEventListener('input', () => { i.removeAttribute('aria-invalid'); err.hidden = true; }));

  const source = new URLSearchParams(location.search).get('ref') || new URLSearchParams(location.search).get('utm_source') || 'landing';
  let lastDone = null;

  // Egyptian numbers (01x...) become +20...; other countries need their + code.
  function waNumber(raw) {
    const s = String(raw).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s().-]/g, '');
    let n = s.startsWith('+') ? s.slice(1) : s.startsWith('00') ? s.slice(2) : s;
    if (!/^\d+$/.test(n)) return null;
    if (!s.startsWith('+') && !s.startsWith('00')) {
      if (/^01[0125]\d{8}$/.test(n)) n = '2' + n;
      else if (/^1[0125]\d{8}$/.test(n)) n = '20' + n;
      else if (!/^20\d{10}$/.test(n)) return null;
    }
    if (n.startsWith('20') && !/^201[0125]\d{8}$/.test(n)) return null;
    return n.length >= 8 && n.length <= 15 ? '+' + n : null;
  }

  form.addEventListener('submit', async e => {
    e.preventDefault(); err.hidden = true;
    if (form.website.value) return; // bots fill hidden fields
    const name = form.name.value.trim(), email = form.email.value.trim(), city = form.city.value.trim();
    if (name.length < 2) return showError(t('err.name'), form.name);
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return showError(t('err.email'), form.email);
    const whatsapp = waNumber(form.whatsapp.value);
    if (!whatsapp) return showError(t('err.wa'), form.whatsapp);
    const btn = $('#submit'); btn.classList.add('busy');
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/join_early_access`, {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_email: email, p_full_name: name, p_role: val('role'), p_phone_os: val('os'), p_city: city || null, p_whatsapp: whatsapp, p_language: lang, p_source: source }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        if (/email/.test(body.message || '')) return showError(t('err.email'), form.email);
        if (/whatsapp/.test(body.message || '')) return showError(t('err.wa'), form.whatsapp);
        if (/name/.test(body.message || '')) return showError(t('err.name'), form.name);
        throw new Error(body.message || res.status);
      }
      const data = await res.json();
      showDone({ email, os: val('os') });
      if (data.new) loadCount(true);
    } catch {
      showError(t('err.net'));
    } finally { btn.classList.remove('busy'); }
  });

  function showDone(d) {
    lastDone = d;
    $('#form-body').hidden = true; $('#done').hidden = false;
    const safe = d.email.replace(/[<>&"]/g, '');
    $('#done-p').innerHTML = t(`done.${d.os}`, { email: `<b dir="ltr">${safe}</b>` });
    const cta = $('#done-cta');
    cta.textContent = t(`done.${d.os}.cta`);
    cta.href = d.os === 'iphone' ? APP_STORE_URL : PLAY_TEST_URL;
    cta.hidden = false;
  }
  $('#again').addEventListener('click', () => {
    form.reset(); lastDone = null;
    $('#done').hidden = true; $('#form-body').hidden = false;
    $$('.seg', form).forEach(seg => { $$('button', seg).forEach((b, i) => b.setAttribute('aria-pressed', i === 0)); moveInk(seg); });
    updateEmailCopy(); form.name.focus();
  });

  /* ================= People on the list ================= */
  async function loadCount(bump) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/early_access_count`, {
        method: 'POST', headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' }, body: '{}',
      });
      const n = await res.json();
      if (typeof n !== 'number' || n < SHOW_COUNT_FROM) return;
      $('#counter').hidden = false;
      const el = $('#counter-n'), from = bump ? n - 1 : Math.max(0, n - 40);
      const fmt = v => v.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en');
      if (reduceMotion) { el.textContent = fmt(n); return; }
      const t0 = performance.now();
      const tick = now => { const p = Math.min(1, (now - t0) / 1200); el.textContent = fmt(Math.round(from + (n - from) * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    } catch { /* the counter is a nice-to-have */ }
  }

  /* ================= Reveal on scroll ================= */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  applyLang(); onScroll(); loadCount(false);
})();
