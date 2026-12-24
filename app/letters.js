// El pinyin y los tonos, para la pestaña Pinyin. Los caracteres chinos no dicen cómo suenan; el pinyin, la
// escritura oficial con letras latinas, sí. Con sus sonidos puedes decir cualquier palabra de un
// diccionario, un letrero o un teclado (el chino se escribe en pinyin en el celular).
//
// Una sílaba es: un sonido inicial (b, zh, x … o ninguno), un final (a, ang, iao …) y un tono. No hay más:
// unas 400 sílabas, cada una hasta en cuatro tonos.
//   th      – el pinyin, grande en la pantalla
//   name    – una palabra clave con ese sonido, en caracteres, que dice la voz
//   rom     – el pinyin de la palabra clave (de app/pinyin.js)
//   kind    – 'tone', 'initial', 'final' o 'special'
//   tone    – en una tarjeta de tono: 1–4, o 0 si es ligero
//   sound   – el sonido, corto: grande en la tarjeta de Sonidos
//   say     – lo que dice el narrador sobre el sonido, comparado con el español
//   example – otra palabra con él {th, rom, en}
//   also    – otros finales que cuentan como el mismo (lo que se ilumina en las palabras)
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });
  const T = (tone, th, name, sound, say, example, more = {}) => S('tone', th, name, sound, say, example, { tone, ...more });

  window.LETTERS = {
    groups: [
      {
        key: 'tones', title: 'Pinyin 1 · Los cuatro tonos',
        items: [
          T(1, 'ā', '妈', 'alto, parejo', 'el primer tono, ā, es alto y parejo. Sostén una sola nota alta, un poco más alta de lo que pensarías', ex('三', 'tres')),
          T(2, 'á', '麻', 'sube', 'el segundo tono, á, sube, como cuando preguntas ¿qué? con sorpresa', ex('十', 'diez')),
          T(3, 'ǎ', '马', 'bajo', 'el tercer tono, ǎ, se va hasta abajo, al fondo de tu voz. Solo, sube un poquito al final. En medio de una frase se queda abajo', ex('五', 'cinco')),
          T(4, 'à', '骂', 'baja de golpe', 'el cuarto tono, à, baja rápido de arriba a abajo, como un ¡no! firme o una orden corta', ex('四', 'cuatro')),
          T(0, 'a', '吗', 'ligero, sin tono', 'una sílaba ligera no lleva marca. Es corta y suave, y su altura sigue a la sílaba de antes', ex('谢谢', 'gracias'),
            { id: 'L:tone0', note: 'el tono es parte de la palabra, igual que sus sonidos. 妈 es mamá y 马 es un caballo. Di cada sílaba con su tono desde el principio' }),
        ],
      },
      {
        key: 'simple', title: 'Pinyin 2 · Finales simples',
        items: [
          S('final', 'a', '八', 'a', 'la a es la a del español, con la boca bien abierta', ex('大', 'grande')),
          S('final', 'o', '我', 'uo', 'la o es una o redonda. Después de b, p, m y f empieza como u: bo suena casi como buo', ex('多', 'mucho'), { also: ['uo'] }),
          S('final', 'e', '喝', 'e hacia atrás', 'la e sola no es la e del español. Es un sonido corto de atrás de la boca: pon la lengua como para decir o, pero con los labios estirados, sin redondearlos', ex('饿', 'tener hambre')),
          S('final', 'i', '一', 'i', 'la i es la i del español. Pero después de z, c, s y de zh, ch, sh, r es distinta: mira los sonidos especiales', ex('你', 'tú'), { after: /^(?!z|c|s|r$|zh|ch|sh)/ }),
          S('final', 'u', '五', 'u', 'la u es la u del español, con los labios bien redondos', ex('不', 'no')),
          S('final', 'ü', '女', 'ü', 'la ü es una i dicha con los labios redondos: di i, y saca los labios como para decir u sin mover la lengua. Después de j, q, x, y no se escriben los puntos: ju, qu, xu y yu también llevan ü', ex('去', 'ir'),
            { note: 'los puntos solo se escriben después de n y l: nǚ, mujer, y nǔ son palabras distintas' }),
          S('final', 'er', '二', 'ar', 'er suena como ar dicho con la lengua doblada hacia atrás, como la r del inglés en car', ex('儿子', 'hijo')),
        ],
      },
      {
        key: 'lips', title: 'Pinyin 3 · b p m f, d t n l',
        items: [
          S('initial', 'b', '爸', 'p', 'la b no es nuestra b. Es la p del español, la de pan, suave y sin aire', ex('不', 'no')),
          S('initial', 'p', '怕', 'p + aire', 'la p lleva un soplo fuerte de aire, que en español no existe. Pon la mano frente a la boca: tienes que sentirlo', ex('朋友', 'amigo')),
          S('initial', 'm', '妈', 'm', 'la m es la m del español', ex('没有', 'no tener')),
          S('initial', 'f', '饭', 'f', 'la f es la f del español', ex('飞机', 'avión')),
          S('initial', 'd', '大', 't', 'la d es la t del español, la de tú, sin aire', ex('对', 'correcto')),
          S('initial', 't', '他', 't + aire', 'la t es una t con un soplo fuerte de aire', ex('天', 'cielo; día')),
          S('initial', 'n', '你', 'n', 'la n es la n del español', ex('男', 'hombre, varón')),
          S('initial', 'l', '来', 'l', 'la l es la l del español', ex('老', 'viejo')),
        ],
      },
      {
        key: 'back', title: 'Pinyin 4 · g k h, j q x',
        items: [
          S('initial', 'g', '哥', 'k', 'la g es la c del español en casa, sin aire', ex('贵', 'caro')),
          S('initial', 'k', '渴', 'k + aire', 'la k es una k con un soplo fuerte de aire', ex('看', 'mirar')),
          S('initial', 'h', '好', 'j suave', 'la h es la jota del español, un poco más suave. ¡Nunca es muda!', ex('喝', 'beber')),
          S('initial', 'j', '鸡', 'chi sin aire', 'la j es como una ch suave y sin aire, con la punta de la lengua abajo, detrás de los dientes de abajo, y los labios en una sonrisa', ex('家', 'casa, familia')),
          S('initial', 'q', '七', 'chi + aire', 'la q no es k. Es como la ch de chico con un soplo de aire, la punta de la lengua abajo y los labios en una sonrisa', ex('钱', 'dinero')),
          S('initial', 'x', '西', 'sh suave', 'la x es un shhh suave, sonriendo, con la punta de la lengua detrás de los dientes de abajo', ex('谢谢', 'gracias')),
        ],
      },
      {
        key: 'curl', title: 'Pinyin 5 · zh ch sh r, z c s',
        items: [
          S('initial', 'zh', '中', 'ch atrás', 'la zh es una ch sin aire, con la punta de la lengua doblada hacia arriba y hacia atrás, casi tocando el paladar', ex('这', 'este')),
          S('initial', 'ch', '吃', 'ch atrás + aire', 'la ch es igual que la zh, con la lengua doblada hacia atrás, pero con un soplo fuerte de aire', ex('茶', 'té')),
          S('initial', 'sh', '是', 'sh atrás', 'la sh es el sonido de pedir silencio, shhh, con la lengua doblada hacia atrás', ex('书', 'libro')),
          S('initial', 'r', '人', 'r que zumba', 'la r no vibra como la nuestra. Pon la lengua como para la sh y haz que zumbe con la voz, parecido a la y de yo como la dicen en Argentina', ex('热', 'caliente')),
          S('initial', 'z', '在', 'ts', 'la z es ts, las dos letras juntas, como en pizza, sin aire', ex('早', 'temprano')),
          S('initial', 'c', '菜', 'ts + aire', 'la c no es k ni s. Es ts con un soplo fuerte de aire', ex('次', 'una vez')),
          S('initial', 's', '四', 's', 'la s es la s de México y de casi toda América', ex('三', 'tres')),
        ],
      },
      {
        key: 'special', title: 'Pinyin 6 · La i que zumba',
        items: [
          S('special', 'zi ci si', '四', 'zumbido de s', 'después de z, c y s, la i no es i. Solo se alarga el zumbido de la consonante, con los labios estirados: sǐ suena como una s larga con voz', ex('字', 'un carácter'), { also: ['i'], after: /^[zcs]$/ }),
          S('special', 'zhi chi shi ri', '是', 'zumbido de r', 'después de zh, ch, sh y r, la i tampoco es i. Deja la lengua doblada hacia atrás y alarga el zumbido', ex('知道', 'saber'), { also: ['i'], after: /^(zh|ch|sh|r)$/ }),
        ],
      },
      {
        key: 'compound', title: 'Pinyin 7 · Dos vocales juntas',
        items: [
          S('final', 'ai', '爱', 'ai', 'ai es como en hay', ex('买', 'comprar')),
          S('final', 'ei', '北', 'ei', 'ei es como en rey', ex('谁', 'quién')),
          S('final', 'ao', '好', 'ao', 'ao es como au en auto', ex('早', 'temprano')),
          S('final', 'ou', '狗', 'ou', 'ou es una o que termina en u', ex('都', 'todos')),
          S('final', 'ia', '家', 'ia', 'ia es como en hacia, en una sola sílaba', ex('下', 'abajo')),
          S('final', 'ie', '谢', 'ie', 'ie es como en bien', ex('姐姐', 'hermana mayor')),
          S('final', 'iao', '小', 'iau', 'iao es como miau sin la m', ex('要', 'querer')),
          S('final', 'iu', '六', 'iou', 'iu suena iou: la o del medio no se escribe', ex('九', 'nueve')),
          S('final', 'ua', '花', 'ua', 'ua es como en agua', ex('话', 'habla, palabras')),
          S('final', 'uo', '国', 'uo', 'uo es como en antiguo', ex('说', 'hablar')),
          S('final', 'uai', '快', 'uai', 'uai es como en Uruguay', ex('块', 'yuan (al hablar)')),
          S('final', 'ui', '对', 'uei', 'ui suena uei, como en buey: la e del medio no se escribe', ex('贵', 'caro')),
          S('final', 'üe', '学', 'ü-e', 'üe es una ü que se abre en e. Después de j, q, x, y se escribe ue', ex('月', 'mes; luna')),
        ],
      },
      {
        key: 'nasal', title: 'Pinyin 8 · Finales en n y ng',
        items: [
          S('final', 'an', '饭', 'an', 'an es como en pan, con la n corta y ligera', ex('三', 'tres')),
          S('final', 'ang', '忙', 'ang', 'ang termina atrás, con la n de tengo, y sin decir la g. an y ang son palabras distintas: fàn, una comida; fàng, poner', ex('汤', 'sopa')),
          S('final', 'en', '门', 'en hacia atrás', 'en no es la en del español: la vocal es corta y apagada, entre la e y la a, con una n', ex('人', 'persona')),
          S('final', 'eng', '冷', 'eng hacia atrás', 'eng es la misma vocal apagada, con la n de tengo', ex('朋友', 'amigo')),
          S('final', 'ong', '中', 'ung', 'ong suena casi ung, con la n de tengo', ex('红', 'rojo')),
          S('final', 'in', '您', 'in', 'in es como en fin', ex('心', 'corazón')),
          S('final', 'ing', '请', 'ing', 'ing es i con la n de tengo, sin decir la g', ex('听', 'escuchar')),
          S('final', 'ian', '天', 'ien', 'ian no se dice como en Adriana: suena ien, como en bien', ex('钱', 'dinero')),
          S('final', 'iang', '想', 'iang', 'iang es ia con la n de tengo', ex('两', 'dos (de algo)')),
          S('final', 'iong', '熊', 'iung', 'iong suena casi iung', ex('用', 'usar')),
          S('final', 'uan', '晚', 'uan', 'uan es como en Juan. Después de j, q, x, y es üan: yuan suena casi yüen', ex('关', 'cerrar'), { also: ['üan'] }),
          S('final', 'un', '春', 'uen', 'un suena uen: la e del medio no se escribe. Después de j, q, x, y es ün: yun', ex('问', 'preguntar'), { also: ['ün'] }),
          S('final', 'uang', '黄', 'uang', 'uang es ua con la n de tengo', ex('床', 'cama')),
        ],
      },
    ],
  };

  // El pinyin de las palabras clave sale de app/pinyin.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
