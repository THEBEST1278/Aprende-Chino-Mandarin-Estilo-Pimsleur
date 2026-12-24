// De dónde vienen las palabras: se ve al tocar una palabra en el texto que se ilumina (subrayado punteado).
//   en:    lo que quiere decir la palabra entera
//   parts: sus piezas: [chino, pinyin, lo que quiere decir la pieza sola]
//   note:  opcional; la historia detrás, u otras palabras hechas igual
// Son las historias que cuentan los maestros de chino; de algunas, los expertos conocen una más antigua y
// complicada. Un hablante nativo debe revisar cada entrada (docs/REVIEW.md).
window.ETYMOLOGY = {
  '好': { en: 'bueno, bien', parts: [['女', null, 'una mujer'], ['子', null, 'un niño']], note: 'Una mujer con un niño: bueno.' },
  '你好': { en: 'hola', parts: [['你', null, 'tú'], ['好', null, 'bien']], note: 'Tú bien: el saludo más común. Con el usted cortés: 您好.' },
  '您': { en: 'usted', parts: [['你', null, 'tú'], ['心', null, 'el corazón']], note: 'Tú, con el corazón debajo: un tú dicho con respeto.' },
  '你': { en: 'tú', parts: [['人', null, 'una persona (escrita 亻 a la izquierda)'], ['尔', null, 'tú (antiguo)']] },
  '他': { en: 'él', parts: [['人', null, 'una persona (亻)'], ['也', null, 'también']], note: '她, ella, lleva 女, una mujer, en lugar de la persona. Los dos se dicen tā.' },
  '她': { en: 'ella', parts: [['女', null, 'una mujer'], ['也', null, 'también']] },
  '们': { en: '(más de una persona)', parts: [['人', null, 'una persona (亻)'], ['门', null, 'mén, por el sonido']], note: 'Después de una palabra de persona: 我们 nosotros, 你们 ustedes, 他们 ellos.' },
  '我们': { en: 'nosotros', parts: [['我', null, 'yo'], ['们', null, 'más de uno']] },
  '妈妈': { en: 'mamá', parts: [['女', null, 'una mujer'], ['马', null, 'mǎ, por el sonido']], note: 'Muchos caracteres están hechos así: una pieza para el significado y otra para el sonido. 吗 (la ma de las preguntas) lleva 口, una boca; 骂 (regañar) lleva dos bocas.' },
  '吗': { en: '(hace una pregunta)', parts: [['口', null, 'una boca'], ['马', null, 'mǎ, por el sonido']], note: 'La boca es señal de una palabra de sonido: 吗, 吧, 呢, 喝, 吃.' },
  '吃': { en: 'comer', parts: [['口', null, 'una boca'], ['乞', null, 'pedir']] },
  '喝': { en: 'beber', parts: [['口', null, 'una boca'], ['曷', null, 'hé, por el sonido']] },
  '明天': { en: 'mañana', parts: [['明', null, 'brillante; el que sigue'], ['天', null, 'un día; el cielo']], note: '明, brillante, es 日 el sol junto a 月 la luna. 今天, hoy, es este día; 昨天, ayer, el día que pasó.' },
  '今天': { en: 'hoy', parts: [['今', null, 'ahora, este'], ['天', null, 'un día']] },
  '中国': { en: 'China', parts: [['中', null, 'el centro'], ['国', null, 'un país']], note: '中 es una línea por el centro de una caja. 国 es jade, 玉, dentro de unas fronteras, 囗: un país.' },
  '中文': { en: 'chino (el idioma)', parts: [['中', null, 'centro, China'], ['文', null, 'escritura, idioma']], note: '英文 es el inglés, 法文 el francés.' },
  '中国人': { en: 'una persona china', parts: [['中国', null, 'China'], ['人', null, 'una persona']], note: 'El país + 人: 墨西哥人 un mexicano, 西班牙人 un español, 美国人 un estadounidense.' },
  '美国': { en: 'Estados Unidos', parts: [['美', null, 'bello'], ['国', null, 'un país']], note: 'El país bello. 美 suena como la segunda sílaba de América: měi.' },
  '北京': { en: 'Beijing', parts: [['北', null, 'norte'], ['京', null, 'una capital']], note: 'La capital del norte. 南京, Nankín, es la capital del sur.' },
  '上海': { en: 'Shanghái', parts: [['上', null, 'en, arriba'], ['海', null, 'el mar']], note: 'Sobre el mar.' },
  '电话': { en: 'un teléfono', parts: [['电', null, 'eléctrico'], ['话', null, 'habla, palabras']], note: 'Habla eléctrica. 电影, una película, son sombras eléctricas; 电视, la televisión, ver eléctrico; 电脑, una computadora, un cerebro eléctrico.' },
  '手机': { en: 'un celular', parts: [['手', null, 'una mano'], ['机', null, 'una máquina']], note: 'Una máquina de mano.' },
  '飞机': { en: 'un avión', parts: [['飞', null, 'volar'], ['机', null, 'una máquina']], note: 'Una máquina que vuela. 机场, un aeropuerto, es el campo de las máquinas.' },
  '火车': { en: 'un tren', parts: [['火', null, 'fuego'], ['车', null, 'un carro, un vehículo']], note: 'Un carro de fuego, de los tiempos del vapor.' },
  '出租车': { en: 'un taxi', parts: [['出租', null, 'rentar'], ['车', null, 'un vehículo']] },
  '东西': { en: 'una cosa', parts: [['东', null, 'este'], ['西', null, 'oeste']], note: 'Este y oeste, con una xi ligera: una cosa. Con xī, en el primer tono, son los puntos cardinales, como en 东边 y 西边.' },
  '大家': { en: 'todos', parts: [['大', null, 'grande'], ['家', null, 'una familia, una casa']], note: 'La gran familia.' },
  '家': { en: 'casa, familia', parts: [['宀', 'mián', 'un techo'], ['豕', 'shǐ', 'un cerdo']], note: 'Un cerdo bajo un techo: una casa, en la China antigua.' },
  '安': { en: 'paz, tranquilidad', parts: [['宀', 'mián', 'un techo'], ['女', null, 'una mujer']], note: 'Una mujer a salvo bajo un techo: paz. 平安, paz; 晚安, buenas noches (paz en la noche).' },
  '休息': { en: 'descansar', parts: [['休', null, 'descansar: 人 una persona recargada en 木 un árbol'], ['息', null, 'aliento']] },
  '男': { en: 'hombre, varón', parts: [['田', null, 'un campo'], ['力', null, 'fuerza']], note: 'Fuerza en los campos.' },
  '看': { en: 'mirar, ver, leer', parts: [['手', null, 'una mano'], ['目', null, 'un ojo']], note: 'Una mano sobre los ojos, para ver a lo lejos.' },
  '想': { en: 'pensar; tener ganas de', parts: [['相', null, 'el uno al otro'], ['心', null, 'el corazón']], note: 'El chino piensa con el corazón: 想, 您, 爱 (amor) y 意思 (significado) llevan 心 adentro.' },
  '休': { en: 'descansar', parts: [['人', null, 'una persona (亻)'], ['木', null, 'un árbol']], note: 'Una persona recargada en un árbol.' },
  '早': { en: 'temprano; la mañana', parts: [['日', null, 'el sol'], ['十', null, 'diez (aquí, una planta)']], note: 'El sol apenas arriba de las plantas: temprano en la mañana.' },
  '谢谢': { en: 'gracias', parts: [['言', null, 'palabras, habla (escrito 讠 a la izquierda)'], ['射', null, 'shè, por el sonido']], note: '讠 es la señal de las palabras de hablar: 说 hablar, 话 habla, 请 por favor, 语 un idioma.' },
  '说': { en: 'hablar, decir', parts: [['言', null, 'habla (讠)'], ['兑', null, 'duì, por el sonido']] },
  '问': { en: 'preguntar', parts: [['门', null, 'una puerta'], ['口', null, 'una boca']], note: 'Una boca en la puerta: preguntar.' },
  '水果': { en: 'fruta', parts: [['水', null, 'agua'], ['果', null, 'un fruto (un árbol con el fruto arriba)']], note: 'Fruto jugoso.' },
  '苹果': { en: 'una manzana', parts: [['苹', null, 'píng, manzana (con 艹, una planta)'], ['果', null, 'un fruto']] },
  '咖啡': { en: 'café', parts: [['咖', null, 'kā'], ['啡', null, 'fēi']], note: 'Tomada por su sonido: kāfēi. La 口 de cada una dice que están ahí por el sonido.' },
  '马马虎虎': { en: 'más o menos', parts: [['马', null, 'un caballo'], ['虎', null, 'un tigre']], note: 'Caballo caballo, tigre tigre: descuidado, más o menos. Cuentan que un pintor no pudo decidir si pintar un caballo o un tigre.' },
  '漂亮': { en: 'bonito, hermoso', parts: [['漂', null, 'flotar; blanquear'], ['亮', null, 'brillante']] },
  '学生': { en: 'un estudiante', parts: [['学', null, 'aprender'], ['生', null, 'nacer; una persona, un estudioso']], note: '学校, una escuela, es el lugar de aprender.' },
  '老师': { en: 'un maestro', parts: [['老', null, 'viejo; respetado'], ['师', null, 'un maestro de su oficio']] },
  '高兴': { en: 'contento', parts: [['高', null, 'alto'], ['兴', null, 'ánimo']], note: 'Con el ánimo en alto.' },
  '没关系': { en: 'no importa', parts: [['没', null, 'no hay'], ['关系', null, 'una relación']], note: 'No hay relación: nada de qué preocuparse.' },
  '不客气': { en: 'de nada', parts: [['不', null, 'no'], ['客气', null, 'cortés, formal']], note: 'No seas tan cortés conmigo.' },
  '上帝': { en: 'Dios', parts: [['上', null, 'arriba, en lo alto'], ['帝', null, 'un emperador, un soberano']], note: 'El soberano de lo alto.' },
  '星期': { en: 'una semana', parts: [['星', null, 'una estrella'], ['期', null, 'un periodo de tiempo']], note: 'Los días se cuentan desde ella: 星期一 lunes, 星期二 martes… 星期天 domingo.' },
};

// Familias de palabras que comparten un carácter: si lo conoces, puedes adivinar la palabra.
window.ROOTS = [
  { root: '人', en: 'una persona', note: 'El país + 人: alguien de ahí.', words: [['中国人', null, 'una persona china'], ['墨西哥人', null, 'un mexicano'], ['西班牙人', null, 'un español']] },
  { root: '天', en: 'un día; el cielo', words: [['今天', null, 'hoy'], ['明天', null, 'mañana'], ['昨天', null, 'ayer'], ['天气', null, 'el clima'], ['星期天', null, 'domingo'], ['春天', null, 'primavera']] },
  { root: '电', en: 'eléctrico', words: [['电话', null, 'un teléfono'], ['电影', null, 'una película'], ['电视', null, 'una televisión'], ['电子邮件', null, 'un correo electrónico']] },
  { root: '车', en: 'un vehículo', words: [['火车', null, 'un tren'], ['出租车', null, 'un taxi'], ['公交车', null, 'un autobús']] },
  { root: '机', en: 'una máquina', words: [['手机', null, 'un celular'], ['飞机', null, 'un avión'], ['机场', null, 'un aeropuerto']] },
  { root: '好', en: 'bueno; rico de…', note: '好 + un verbo: rico de hacer. 好吃, rico de comer; 好喝, rico de beber.', words: [['你好', null, 'hola'], ['好吃', null, 'rico (de comer)'], ['好喝', null, 'rico (de beber)'], ['好的', null, 'está bien']] },
  { root: '学', en: 'aprender', words: [['学生', null, 'un estudiante'], ['学校', null, 'una escuela'], ['学习', null, 'estudiar']] },
  { root: '中', en: 'el centro', words: [['中国', null, 'China'], ['中文', null, 'chino'], ['中国人', null, 'una persona china']] },
  { root: '星期', en: 'los días de la semana', note: 'Con números desde el lunes. Solo el domingo es distinto: 星期天, el día del cielo.', words: [['星期一', null, 'lunes: día uno'], ['星期二', null, 'martes: día dos'], ['星期三', null, 'miércoles: día tres'], ['星期六', null, 'sábado: día seis'], ['星期天', null, 'domingo']] },
];

// The pinyin comes from app/pinyin.js (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
