// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [chino, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["营业中", null, "Abierto"],
    ["今天休息", null, "Cerrado hoy"],
    ["出口", null, "Salida"],
    ["洗手间", null, "Baño"],
    ["药店", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna se presenta", kind: "Una presentación", lines: [
    ["你好！我叫安娜。", null, "¡Hola! Me llamo Anna."],
    ["我住在北京。", null, "Vivo en Pekín."],
    ["我三十岁，我是老师。", null, "Tengo treinta años y soy maestra."],
    ["我结婚了，有两个孩子。", null, "Estoy casada y tengo dos hijos."],
    ["我喜欢音乐。", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Anna?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["你好！对不起，我迟到了。", null, "¡Hola! Perdón, voy tarde."],
    ["雨下得很大。", null, "Está lloviendo mucho."],
    ["我在公交车上。", null, "Estoy en el autobús."],
    ["我十分钟后到咖啡馆。", null, "Llego al café en diez minutos."],
    ["我很饿！回头见！", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["请去市场。", null, "Por favor, ve al mercado."],
    ["我们需要面包、牛奶和鸡蛋。", null, "Necesitamos pan, leche y huevos."],
    ["还要两斤西红柿。", null, "Y un kilo de tomates."],
    ["不要买鱼，太贵了。", null, "No compres pescado: es demasiado caro."],
    ["谢谢！晚上见。", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Shanghái", kind: "Un mensaje", lines: [
    ["你好！我现在在上海。", null, "¡Hola! Ahora estoy en Shanghái."],
    ["我第一次来这里，很漂亮。", null, "Es mi primera vez aquí, y es muy bonito."],
    ["昨天我去了博物馆。", null, "Ayer fui al museo."],
    ["菜很好吃，也很便宜。", null, "La comida es muy buena y es barata."],
    ["明天下雨，所以我在酒店。", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["我想你！", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["你好，宝贝！你今天怎么样？", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["妈妈说你发烧了。", null, "Tu mamá dice que tienes fiebre."],
    ["多喝茶，多睡觉。", null, "Toma té y duerme mucho."],
    ["明天不要去上班。", null, "No vayas al trabajo mañana."],
    ["我为你祷告。", null, "Estoy orando por ti."],
    ["祝你早日康复！愿上帝祝福你！", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["有一天，丽丽去市场。", null, "Un día, Li Li fue al mercado."],
    ["突然，她说：\"我的钱包在哪里？\"", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["她很担心。", null, "Estaba muy preocupada."],
    ["一个男人说：\"这是你的钱包吗？\"", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"是的！谢谢！\"丽丽说。", null, "«¡Sí! ¡Gracias!», dijo Li Li."],
    ["最后她很开心。\"感谢上帝！\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Li Li?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
