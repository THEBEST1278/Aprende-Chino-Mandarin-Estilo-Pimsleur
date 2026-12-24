// Los tonos y los sonidos difíciles del mandarín, para Pinyin › Tonos, Escuchar › Oye el tono y Escuchar ›
// Sonidos difíciles.
//
// Cada sílaba tiene uno de cuatro tonos, o es ligera (el tono neutro). La misma sílaba con otro tono es
// otra palabra: mā 妈 mamá, má 麻 cáñamo, mǎ 马 caballo, mà 骂 regañar. El pinyin escribe el tono con una
// marca sobre la vocal: ā á ǎ à, y nada para el ligero.
//
//   check(palabra, pinyin)  los tonos de una palabra: null si no hay una sílaba por carácter
//   CHART                la tabla: las mismas sílabas en los cuatro tonos (y ligeras)
//   CONTRASTS            grupos de palabras que solo cambian en el tono
//   CHANGES              las reglas de los tonos que cambian al juntarse (sandhi), con ejemplos
//   SOUNDS, KINDS        pares de palabras a un sonido de distancia
//
// Palabras: [caracteres, pinyin, significado]. El pinyin va escrito a propósito (no se busca), para poder
// revisar el tono de cada palabra de un vistazo. Un hablante nativo debe revisarlas (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const HAN = /[㐀-鿿]/g;

  const TONE_NAMES = { 1: 'primer', 2: 'segundo', 3: 'tercer', 4: 'cuarto', 0: 'ligero' };
  // Cómo se mueve cada tono, en una escala de 1 (bajo) a 5 (alto), como lo explican los maestros chinos.
  const TONE_HOW = {
    1: 'alto y parejo, sostenido, como cantar una sola nota alta (5-5)',
    2: 'sube, de la mitad hasta arriba, como un “¿qué?” de sorpresa (3-5)',
    3: 'bajo: se va al fondo de tu voz. Solo, o al final, vuelve a subir un poco (2-1-4)',
    4: 'baja de golpe, de arriba a abajo, como un “¡no!” firme (5-1)',
    0: 'ligero: corto y suave, sin tono propio. Su altura sigue a la sílaba de antes',
  };

  const TONE_SHORT = { 1: 'alto', 2: 'sube', 3: 'bajo', 4: 'baja', 0: 'ligero' };

  // Los tonos de una palabra, una sílaba por carácter. `pinyin` va separado por sílabas, como en todo el
  // curso (app/pinyin.js).
  function check(word, pinyin) {
    const chars = (word || '').match(HAN) || [];
    const syl = (pinyin || '').split(/\s+/).filter(s => /[a-zü]/i.test(s));
    if (!chars.length || chars.length !== syl.length || chars.length > 4) return null;
    const syls = chars.map((ch, k) => ({ ch, ...LANG.syllable(syl[k]) }));
    const tones = syls.map(s => s.tone);
    const a = { syls, tones, tone: syls.length === 1 ? String(tones[0]) : null, pattern: tones.join('-') };
    a.said = said(word, tones);
    a.why = why(a);
    return a;
  }

  // Los tonos como se dicen: dos terceros seguidos, el primero se dice como segundo (nǐ hǎo se dice
  // ní hǎo). 一 y 不 ya están escritos como se dicen (app/pinyin.js).
  function said(word, tones) {
    const out = [...tones];
    for (let k = out.length - 2; k >= 0; k--) if (out[k] === 3 && out[k + 1] === 3) out[k] = 2;
    return out;
  }
  function why(a) {
    if (a.syls.length === 1) {
      const s = a.syls[0];
      return s.tone ? `${s.text}: la marca sobre la vocal es la del ${TONE_NAMES[s.tone]} tono, ${{ 1: 'alto y parejo', 2: 'que sube', 3: 'bajo', 4: 'que baja de golpe' }[s.tone]}` : `${s.text}: sin marca, así que es ligera`;
    }
    const changed = a.said.some((t, k) => t !== a.tones[k]);
    return changed ? 'Dos terceros tonos seguidos: el primero se dice como segundo tono.' : '';
  }

  const W = (th, rom, en) => [th, rom, en];

  // La tabla: sílabas a lo ancho, tonos hacia abajo. En cada celda, palabras con esa sílaba y ese tono.
  const CHART = {
    heads: ['ma', 'ba', 'shi', 'tang'],
    cols: [
      { key: '1', label: 'ā', sub: '1.º · alto' },
      { key: '2', label: 'á', sub: '2.º · sube' },
      { key: '3', label: 'ǎ', sub: '3.º · bajo' },
      { key: '4', label: 'à', sub: '4.º · baja' },
      { key: '0', label: 'a', sub: 'ligero' },
    ],
    rows: {
      ma: { 1: [W('妈', 'mā', 'mamá')], 2: [W('麻', 'má', 'cáñamo; dormido')], 3: [W('马', 'mǎ', 'caballo')], 4: [W('骂', 'mà', 'regañar')], 0: [W('吗', 'ma', '(hace una pregunta)')] },
      ba: { 1: [W('八', 'bā', 'ocho')], 2: [W('拔', 'bá', 'arrancar')], 3: [W('把', 'bǎ', 'agarrar; un mango')], 4: [W('爸', 'bà', 'papá')], 0: [W('吧', 'ba', '(hace una sugerencia)')] },
      shi: { 1: [W('诗', 'shī', 'un poema')], 2: [W('十', 'shí', 'diez')], 3: [W('使', 'shǐ', 'hacer, usar')], 4: [W('是', 'shì', 'ser; sí')], 0: [] },
      tang: { 1: [W('汤', 'tāng', 'sopa')], 2: [W('糖', 'táng', 'azúcar; dulces')], 3: [W('躺', 'tǎng', 'acostarse')], 4: [W('烫', 'tàng', 'hirviendo')], 0: [] },
    },
  };

  // Palabras que solo cambian en el tono. El ejercicio dice una y pregunta cuál.
  const CONTRASTS = [
    { key: 'ma', title: 'mā má mǎ mà', note: 'Las cuatro famosas: mamá, cáñamo, caballo, regañar. Y ma sin tono hace una pregunta.', words: [W('妈', 'mā', 'mamá'), W('麻', 'má', 'cáñamo; dormido'), W('马', 'mǎ', 'caballo'), W('骂', 'mà', 'regañar')] },
    { key: 'mai', title: 'mǎi o mài', note: 'Comprar es bajo, vender baja de golpe. Si los confundes en el mercado, estás vendiendo.', words: [W('买', 'mǎi', 'comprar'), W('卖', 'mài', 'vender')] },
    { key: 'tang', title: 'tāng táng tǎng tàng', note: 'Sopa, azúcar, acostarse, hirviendo.', words: [W('汤', 'tāng', 'sopa'), W('糖', 'táng', 'azúcar'), W('躺', 'tǎng', 'acostarse'), W('烫', 'tàng', 'hirviendo')] },
    { key: 'shi', title: 'shī shí shǐ shì', note: 'Un poema, diez, hacer, ser.', words: [W('诗', 'shī', 'un poema'), W('十', 'shí', 'diez'), W('使', 'shǐ', 'hacer, usar'), W('是', 'shì', 'ser; sí')] },
    { key: 'si', title: 'sì o sǐ', note: 'Cuatro baja de golpe. Muerte es bajo. Por eso el 4 es de mala suerte en China.', words: [W('四', 'sì', 'cuatro'), W('死', 'sǐ', 'morir')] },
    { key: 'shui', title: 'shuǐ o shuì', note: 'Agua es bajo, dormir baja de golpe.', words: [W('水', 'shuǐ', 'agua'), W('睡', 'shuì', 'dormir')] },
    { key: 'tang2', title: 'táng o tàng', note: 'Azúcar sube, hirviendo baja de golpe.', words: [W('糖', 'táng', 'azúcar'), W('烫', 'tàng', 'hirviendo')] },
    { key: 'wen', title: 'wén o wèn', note: 'Wén sube: escritura, como en 中文 (chino). Wèn baja: preguntar.', words: [W('文', 'wén', 'escritura; idioma'), W('问', 'wèn', 'preguntar')] },
    { key: 'tian', title: 'tiān o tián', note: 'El cielo (y el día) es alto, dulce sube.', words: [W('天', 'tiān', 'cielo; día'), W('甜', 'tián', 'dulce')] },
    { key: 'shuijiao', title: 'shuì jiào o shuǐ jiǎo', note: 'Dormir (baja, baja) o empanaditas (bajo, bajo, que se dice sube, bajo). La confusión clásica: “quiero dormir” y “quiero empanaditas”.', words: [W('睡觉', 'shuì jiào', 'dormir'), W('水饺', 'shuǐ jiǎo', 'empanaditas hervidas')] },
    { key: 'yanjing', title: 'yǎn jing o yǎn jìng', note: 'Ojos, con la última sílaba ligera, o lentes, con una que baja.', words: [W('眼睛', 'yǎn jing', 'ojos'), W('眼镜', 'yǎn jìng', 'lentes')] },
    { key: 'zhong', title: 'zhōng o zhǒng', note: 'Centro (como en 中国, China) es alto; un tipo, una clase es bajo.', words: [W('中', 'zhōng', 'centro'), W('种', 'zhǒng', 'un tipo, una clase')] },
  ];

  // Tonos que cambian al juntarse. En la página Tonos, una tarjeta cada uno.
  const CHANGES = [
    { key: 'three-three', title: 'Dos tonos bajos seguidos: el primero sube', note: 'Cuando un tercer tono va antes de otro tercer tono, se dice como segundo. El pinyin sigue escribiendo los dos como terceros: lees nǐ hǎo y dices ní hǎo. Lo oyes en las grabaciones.',
      words: [W('你好', 'nǐ hǎo', 'hola'), W('很好', 'hěn hǎo', 'muy bien'), W('水果', 'shuǐ guǒ', 'fruta'), W('可以', 'kě yǐ', 'se puede')] },
    { key: 'half-three', title: 'Un tono bajo antes de otros tonos se queda abajo', note: 'Antes de un primer, segundo o cuarto tono (o de uno ligero), el tercer tono solo baja: se queda abajo y no vuelve a subir. Solo sube al final, o cuando va solo.',
      words: [W('很忙', 'hěn máng', 'muy ocupado'), W('北京', 'běi jīng', 'Beijing'), W('好吃', 'hǎo chī', 'rico'), W('请问', 'qǐng wèn', 'disculpe, ¿le puedo preguntar?')] },
    { key: 'bu', title: '不 bù: antes de un tono que baja, sube', note: '不 (no) es bù, que baja, excepto antes de otro tono que baja: ahí es bú, que sube. En este curso el pinyin lo escribe como se dice.',
      words: [W('不好', 'bù hǎo', 'no es bueno'), W('不忙', 'bù máng', 'no estar ocupado'), W('不是', 'bú shì', 'no es'), W('不要', 'bú yào', 'no querer; no hagas')] },
    { key: 'yi', title: '一 yī: cambia con el tono que sigue', note: '一 (uno) es yī al contar o al final. Antes de un tono que baja es yí; antes de los demás es yì. Aquí está escrito como se dice.',
      words: [W('一', 'yī', 'uno'), W('第一', 'dì yī', 'primero'), W('一个', 'yí gè', 'uno (de algo)'), W('一起', 'yì qǐ', 'juntos'), W('一天', 'yì tiān', 'un día')] },
    { key: 'light', title: 'Sílabas ligeras', note: 'Muchas palabras terminan en una sílaba corta y ligera, sin tono propio: la segunda de mā ma, xiè xie, péng you. Las preguntas terminan en una ma ligera, las sugerencias en una ba ligera.',
      words: [W('妈妈', 'mā ma', 'mamá'), W('谢谢', 'xiè xie', 'gracias'), W('朋友', 'péng you', 'amigo'), W('东西', 'dōng xi', 'una cosa')] },
  ];

  // Pares a un sonido de distancia, para Escuchar › Sonidos difíciles.
  const SOUNDS = [
    { key: 'zh-z', kind: 'retroflex', title: 'zh o z', words: [W('知', 'zhī', 'saber'), W('资', 'zī', 'dinero, fondos')] },
    { key: 'sh-s', kind: 'retroflex', title: 'sh o s', words: [W('是', 'shì', 'ser'), W('四', 'sì', 'cuatro')] },
    { key: 'ch-c', kind: 'retroflex', title: 'ch o c', words: [W('吃', 'chī', 'comer'), W('次', 'cì', 'una vez')] },
    { key: 'q-ch', kind: 'jqx', title: 'q o ch', words: [W('七', 'qī', 'siete'), W('吃', 'chī', 'comer')] },
    { key: 'x-sh', kind: 'jqx', title: 'x o sh', words: [W('西', 'xī', 'oeste'), W('诗', 'shī', 'un poema')] },
    { key: 'j-zh', kind: 'jqx', title: 'j o zh', words: [W('鸡', 'jī', 'un pollo'), W('知', 'zhī', 'saber')] },
    { key: 'u-ü', kind: 'vowel', title: 'u o ü', words: [W('路', 'lù', 'un camino'), W('绿', 'lǜ', 'verde')] },
    { key: 'nu-nü', kind: 'vowel', title: 'nǚ o nǔ', words: [W('女', 'nǚ', 'mujer'), W('努', 'nǔ', 'esforzarse')] },
    { key: 'an-ang', kind: 'nasal', title: 'an o ang', words: [W('饭', 'fàn', 'arroz; una comida'), W('放', 'fàng', 'poner')] },
    { key: 'en-eng', kind: 'nasal', title: 'en o eng', words: [W('门', 'mén', 'una puerta'), W('蒙', 'méng', 'cubrir')] },
    { key: 'in-ing', kind: 'nasal', title: 'in o ing', words: [W('心', 'xīn', 'corazón'), W('星', 'xīng', 'una estrella')] },
    { key: 'b-p', kind: 'breath', title: 'b o p', words: [W('爸', 'bà', 'papá'), W('怕', 'pà', 'tener miedo')] },
    { key: 'd-t', kind: 'breath', title: 'd o t', words: [W('都', 'dōu', 'todos'), W('偷', 'tōu', 'robar')] },
    { key: 'g-k', kind: 'breath', title: 'g o k', words: [W('哥', 'gē', 'hermano mayor'), W('科', 'kē', 'una materia (de estudio)')] },
  ];
  const KINDS = { retroflex: 'zh ch sh, o z c s', jqx: 'j q x, o zh ch sh', vowel: 'u o ü', nasal: '-n o -ng', breath: 'Con soplo de aire, o sin él' };

  const api = { check, said, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, TONE_NAMES, TONE_HOW, TONE_SHORT, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
