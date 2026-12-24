// Canciones para la pestaña Canción. Solo palabras de uso libre: cantos escritos para esta app, una
// canción infantil tradicional, y dos versículos de un Salmo en una traducción de 1919.
//   sections: líneas de th (chino), en (significado), gloss: pares [español, chino] en el orden del
//             español, para que el significado se ilumine palabra por palabra. El pinyin: app/pinyin.js.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
window.SONGS = [
  {
    id: 'tones',
    title: '妈麻马骂',
    titleEn: 'El canto de los tonos',
    artist: 'Un canto de tonos · escrito para esta app',
    source: '',
    video: '',
    about: 'Las mismas sílabas en los cuatro tonos, y luego frases cortas que las usan. Exagera los tonos: alto, que sube, bajo, que baja. Dibújalos en el aire con la mano mientras los dices.',
    sections: [
      { name: 'Canto', lines: [
        { th: '妈，麻，马，骂', en: 'mamá, cáñamo, caballo, regañar', gloss: [['mamá', '妈'], ['cáñamo', '麻'], ['caballo', '马'], ['regañar', '骂']] },
        { th: '妈妈骑马', en: 'mamá monta a caballo', gloss: [['mamá', '妈妈'], ['monta', '骑'], ['a caballo', '马']] },
        { th: '马慢，妈妈骂马', en: 'el caballo es lento, mamá regaña al caballo', gloss: [['el caballo', '马'], ['lento', '慢'], ['mamá', '妈妈'], ['regaña', '骂'], ['al caballo', '马']] },
        { th: '汤，糖，躺，烫', en: 'sopa, azúcar, acostarse, hirviendo', gloss: [['sopa', '汤'], ['azúcar', '糖'], ['acostarse', '躺'], ['hirviendo', '烫']] },
        { th: '汤很烫，不要躺', en: 'la sopa está hirviendo, no te acuestes', gloss: [['la sopa', '汤'], ['hirviendo', '很烫'], ['no', '不要'], ['te acuestes', '躺']] },
        { th: '诗，十，使，是', en: 'poema, diez, hacer, es', gloss: [['poema', '诗'], ['diez', '十'], ['hacer', '使'], ['es', '是']] },
        { th: '四是四，十是十', en: 'cuatro es cuatro, diez es diez', gloss: [['cuatro', '四'], ['es', '是'], ['cuatro', '四'], ['diez', '十'], ['es', '是'], ['diez', '十']] },
      ] },
    ],
    words: [
      { id: 'song-qi', en: 'montar', th: '骑' },
      { id: 'song-man', en: 'lento', th: '慢' },
      { id: 'song-tang', en: 'sopa', th: '汤' },
      { id: 'song-tang2', en: 'azúcar; dulces', th: '糖' },
    ],
    more: [
      { id: 'song-tang3', en: 'acostarse', th: '躺' },
      { id: 'song-tang4', en: 'hirviendo, muy caliente', th: '烫' },
      { id: 'song-shi', en: 'un poema', th: '诗' },
    ],
  },
  {
    id: 'liangzhi',
    title: '两只老虎',
    titleEn: 'Dos tigres',
    artist: 'Canción infantil · tradicional, con la melodía de Martinillo (Frère Jacques)',
    source: '',
    video: '',
    about: 'Todos los niños de China se la saben. Cántala con la melodía de Martinillo. Dos tigres corren rápido: uno no tiene orejas, el otro no tiene cola. ¡Qué raro!',
    sections: [
      { name: 'Canción', lines: [
        { th: '两只老虎，两只老虎', en: 'dos tigres, dos tigres', gloss: [['dos', '两只'], ['tigres', '老虎']] },
        { th: '跑得快，跑得快', en: 'corren rápido, corren rápido', gloss: [['corren', '跑'], ['rápido', '快']] },
        { th: '一只没有耳朵', en: 'uno no tiene orejas', gloss: [['uno', '一只'], ['no tiene', '没有'], ['orejas', '耳朵']] },
        { th: '一只没有尾巴', en: 'uno no tiene cola', gloss: [['uno', '一只'], ['no tiene', '没有'], ['cola', '尾巴']] },
        { th: '真奇怪！真奇怪！', en: '¡qué raro! ¡qué raro!', gloss: [['qué', '真'], ['raro', '奇怪']] },
      ] },
    ],
    words: [
      { id: 'song-laohu', en: 'un tigre', th: '老虎' },
      { id: 'song-pao', en: 'correr', th: '跑' },
      { id: 'song-kuai', en: 'rápido', th: '快' },
      { id: 'song-erduo', en: 'una oreja', th: '耳朵' },
    ],
    more: [
      { id: 'song-weiba', en: 'una cola', th: '尾巴' },
      { id: 'song-qiguai', en: 'raro', th: '奇怪' },
      { id: 'song-zhen', en: 'de verdad', th: '真' },
    ],
  },
  {
    id: 'count',
    title: '一二三四五',
    titleEn: 'Uno, dos, tres, cuatro, cinco',
    artist: 'Un canto para contar · escrito para esta app',
    source: '',
    video: '',
    about: 'Cuenta de ida y de vuelta con una palmada en cada número. Fíjate en los tonos: yī es alto, èr baja, sān es alto, sì baja, wǔ es bajo.',
    sections: [
      { name: 'Canto', lines: [
        { th: '一，二，三，四，五', en: 'uno, dos, tres, cuatro, cinco', gloss: [['uno', '一'], ['dos', '二'], ['tres', '三'], ['cuatro', '四'], ['cinco', '五']] },
        { th: '六，七，八，九，十', en: 'seis, siete, ocho, nueve, diez', gloss: [['seis', '六'], ['siete', '七'], ['ocho', '八'], ['nueve', '九'], ['diez', '十']] },
        { th: '十，九，八，七，六', en: 'diez, nueve, ocho, siete, seis', gloss: [['diez', '十'], ['nueve', '九'], ['ocho', '八'], ['siete', '七'], ['seis', '六']] },
        { th: '五，四，三，二，一', en: 'cinco, cuatro, tres, dos, uno', gloss: [['cinco', '五'], ['cuatro', '四'], ['tres', '三'], ['dos', '二'], ['uno', '一']] },
        { th: '我们一起数一数', en: 'vamos a contar juntos', gloss: [['vamos', '我们'], ['contar', '数一数'], ['juntos', '一起']] },
      ] },
    ],
    words: [
      { id: 'song-shu', en: 'contar', th: '数' },
    ],
  },
  {
    id: 'psalm',
    title: '耶和华是我的牧者',
    titleEn: 'El Señor es mi pastor',
    artist: 'Salmo 23:1–2 · Versión china Unión (1919)',
    source: '',
    video: '',
    about: 'Los dos primeros versículos del Salmo 23, en la Versión Unión (和合本), la Biblia que leen casi todas las iglesias chinas. Dilo despacio, línea por línea.',
    sections: [
      { name: 'Versículo 1', lines: [
        { th: '耶和华是我的牧者', en: 'el Señor es mi pastor', gloss: [['el Señor', '耶和华'], ['es', '是'], ['mi', '我的'], ['pastor', '牧者']] },
        { th: '我必不致缺乏', en: 'nada me va a faltar', gloss: [['me', '我'], ['va', '必'], ['nada', '不致'], ['faltar', '缺乏']] },
      ] },
      { name: 'Versículo 2', lines: [
        { th: '他使我躺卧在青草地上', en: 'él me hace descansar en verdes pastos', gloss: [['él', '他'], ['hace', '使'], ['me', '我'], ['descansar', '躺卧'], ['en', '在'], ['verdes', '青'], ['pastos', '草地']] },
        { th: '领我在可安歇的水边', en: 'me guía junto a aguas tranquilas', gloss: [['guía', '领'], ['me', '我'], ['tranquilas', '可安歇的'], ['aguas', '水边']] },
      ] },
    ],
    words: [
      { id: 'song-yehehua', en: 'el Señor (Jehová)', th: '耶和华' },
      { id: 'song-muzhe', en: 'un pastor', th: '牧者' },
      { id: 'song-quefa', en: 'faltar, estar escaso', th: '缺乏' },
      { id: 'song-shui', en: 'agua', th: '水' },
    ],
    more: [
      { id: 'song-caodi', en: 'pasto, una pradera', th: '草地' },
      { id: 'song-anxie', en: 'descansar', th: '安歇' },
    ],
  },
];

// The pinyin comes from app/pinyin.js (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
