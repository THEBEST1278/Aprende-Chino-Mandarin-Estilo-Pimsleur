// El idioma que enseña esta app: chino mandarín, explicado en español. Todo lo que el motor (app.js) necesita
// saber del chino está aquí. El narrador habla español; las voces hablan chino.
(function () {
  // El pinyin de cada texto que dice la app, hecho por tools/make_pinyin.py (app/pinyin.js): una sílaba por
  // carácter, con sus marcas de tono. Los nombres van en minúscula como todo lo demás.
  const PINYIN = () => {
    if (typeof window !== 'undefined' && window.PINYIN) return window.PINYIN;
    try { return require('./pinyin.js'); } catch (e) { return {}; }
  };
  const HAN = /[㐀-鿿]/;
  const api = {
    code: 'zh',
    // Mandarín estándar (Putonghua) de la China continental, en caracteres simplificados: la voz del
    // navegador (solo si falta una grabación) y el reconocimiento de voz.
    bcp47: 'zh-CN',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'chino',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Yunyang y Xiaoxiao de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'Li Ming', female: 'Wang Fang' },
    testPhrase: '你好！',
    // Lo que no es parte de una palabra: solo se quedan los caracteres chinos.
    notLetters: /[^㐀-鿿]/g,
    wordRe: HAN,
    // La guía de pronunciación: una sílaba de pinyin por carácter, separadas por espacios.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin puntuación. 他, 她 y 它 (él, ella, eso) suenan igual.
    speechNorm: s => s.replace(/[她它]/g, '他').replace(/[\s.,!?…'"，。！？、：；“”‘’《》（）·-]/g, ''),
    syncUrl: 'https://aprende-chino-sync.businessempire767.workers.dev',

    // Una sílaba de pinyin: su inicial (b, zh, …; ninguna si empieza con vocal), su final como se enseña
    // (yi → i, wu → u, ju → ü, you → iu …) y su tono (1–4, 0 = ligero).
    syllable(s) {
      const low = s.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüv]/g, '');
      const marks = { 'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4, 'ē': 1, 'é': 2, 'ě': 3, 'è': 4, 'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4, 'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4, 'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4, 'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4 };
      let tone = 0;
      const plain = [...low].map(c => { if (marks[c]) { tone = marks[c]; return 'aaaaeeeeiiiioooouuuuüüüü'['āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'.indexOf(c)]; } return c === 'v' ? 'ü' : c; }).join('');
      const m = plain.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/);
      let ini = m[1] || '', fin = m[2];
      const Y = { i: 'i', in: 'in', ing: 'ing', a: 'ia', e: 'ie', ao: 'iao', ou: 'iu', an: 'ian', ang: 'iang', ong: 'iong', u: 'ü', ue: 'üe', uan: 'üan', un: 'ün' };
      const W = { u: 'u', a: 'ua', o: 'uo', ai: 'uai', ei: 'ui', an: 'uan', en: 'un', ang: 'uang', eng: 'ueng' };
      if (ini === 'y') { fin = Y[fin] || fin; ini = ''; }
      else if (ini === 'w') { fin = W[fin] || fin; ini = ''; }
      else if (/^[jqx]$/.test(ini)) fin = fin.replace(/^u/, 'ü');
      return { text: s, plain, initial: ini, final: fin, tone };
    },

    // Pinyin › Sonidos: qué caracteres de `text` llevan el sonido de la tarjeta `it` (true / false por
    // carácter): el 中 de 中国 para zh, los del primer tono para el primer tono.
    part(it, text) {
      const chars = [...text], on = chars.map(() => false);
      const syl = api.romanize(text).split(/\s+/).filter(Boolean);
      let k = 0;
      chars.forEach((ch, i) => {
        if (!HAN.test(ch)) return;
        const s = syl[k++];
        if (!s) return;
        const p = api.syllable(s);
        if (it.kind === 'tone') on[i] = p.tone === it.tone;
        else if (it.kind === 'initial') on[i] = p.initial === it.th;
        else on[i] = [it.th, ...(it.also || [])].includes(p.final) && (!it.after || it.after.test(p.initial));
      });
      return on;
    },

    // La pestaña Pinyin: la escritura de los sonidos, y los cuatro tonos.
    letters: {
      tab: 'Pinyin',
      kinds: { tone: 'tono', initial: 'sonido inicial', final: 'final', special: 'sonido' },
      intro: k => `Este ${k} suena así:`,
      ask: k => `¿Cómo se dice este ${k}?`,
      which: k => '¿Cómo se escribe este sonido en pinyin? Imagínalo, o escríbelo en el aire.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} tarjetas: los cuatro tonos, luego los sonidos iniciales y los finales del pinyin, unas pocas nuevas en cada ronda`,
      spoken: false,            // la tarjeta lleva una palabra clave, no el nombre de la letra
      today: 'Cinco minutos de tonos y pinyin.',
    },

    // La guía de pronunciación, de app/pinyin.js. Un texto que no está ahí (un error, o el curso cambió sin
    // correr la herramienta) se queda sin guía.
    romanize(text) {
      // Un texto con marca de género ({大卫|安娜}): el pinyin de las dos formas, con la marca donde cambian.
      if (/\{/.test(text)) {
        const a = api.romanize(api.fillForms(text, false, false)).split(' '), b = api.romanize(api.fillForms(text, true, true)).split(' ');
        let p = 0, q = 0;
        while (p < a.length && p < b.length && a[p] === b[p]) p++;
        while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
        const mid = `{${a.slice(p, a.length - q).join(' ')}|${b.slice(p, b.length - q).join(' ')}}`;
        return [...a.slice(0, p), mid, ...a.slice(a.length - q)].join(' ');
      }
      const p = PINYIN()[text];
      if (p != null) return p;
      if (typeof console !== 'undefined' && HAN.test(text) && typeof window !== 'undefined' && window.document && window.PINYIN) console.warn('sin pinyin:', text);
      return '';
    },

    // El chino no tiene masculino ni femenino, y él y ella suenan igual (tā): las marcas solo hacen falta
    // para los nombres, pero el español sí cambia (cansado, cansada):
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
