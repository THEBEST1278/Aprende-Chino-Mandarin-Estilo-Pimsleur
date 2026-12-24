// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [chino, significado]   (el pinyin sale de app/pinyin.js, al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['晚上好！你好吗？', '¡Buenas noches! ¿Cómo estás?'], ['我很好，谢谢你。', 'Estoy bien, gracias.'], ['大家早上好！', '¡Buenos días a todos!'], ['谢谢，明天见！', 'Gracias, ¡nos vemos mañana!']),
  S('getting-by', ['对不起，我不知道。', 'Perdón, no sé.'], ['我听不懂中文。', 'No entiendo chino.'], ['你会说中文吗？', '¿Hablas chino?'], ['请再说一遍，谢谢。', 'Dilo otra vez, por favor, gracias.']),
  S('numbers', ['我二十岁。', 'Tengo veinte años.'], ['你十岁了吗？', '¿Tienes diez años?'], ['两个人', 'Dos personas.'], ['我四十五岁。', 'Tengo cuarenta y cinco años.']),
  S('money', ['三十块钱。', 'Son treinta yuanes.'], ['这个很便宜。', 'Este es barato.'], ['我没有现金。', 'No tengo efectivo.'], ['一百块？太贵了！', '¿Cien yuanes? ¡Es demasiado caro!']),
  S('want-have-can', ['我不要茶，谢谢。', 'No quiero té, gracias.'], ['你有水吗？', '¿Tienes agua?'], ['我想喝水。', 'Me gustaría tomar agua.'], ['我需要钱。', 'Necesito dinero.']),
  S('question-words', ['你去哪里？', '¿Adónde vas?'], ['这是谁？', '¿Quién es?'], ['你为什么学中文？', '¿Por qué estás aprendiendo chino?'], ['你要哪个？', '¿Cuál quieres?']),
  S('cafe', ['我要一杯茶。', 'Me gustaría una taza de té.'], ['咖啡很好喝。', 'El café está rico.'], ['我要热水。', 'Quiero agua caliente.'], ['不要牛奶，谢谢。', 'Sin leche, gracias.']),
  S('food', ['我喜欢吃面条。', 'Me gusta comer fideos.'], ['我不吃鱼。', 'No como pescado.'], ['饺子很好吃！', '¡Los jiaozi están deliciosos!'], ['我吃饱了，谢谢。', 'Ya me llené, gracias.']),
  S('market', ['给我三个苹果。', 'Dame tres manzanas.'], ['你们卖香蕉吗？', '¿Vendes plátanos?'], ['我要那个大的。', 'Quiero ese grande.'], ['水果很便宜。', 'La fruta es barata.']),
  S('directions', ['酒店在哪里？', '¿Dónde está el hotel?'], ['往右拐，然后一直走。', 'Da vuelta a la derecha y luego sigue derecho.'], ['很远吗？', '¿Está muy lejos?'], ['银行在那里。', 'El banco está allá.']),
  S('transport', ['我坐地铁去。', 'Voy en metro.'], ['我明天去上海。', 'Mañana voy a Shanghái.'], ['两张票，谢谢。', 'Dos boletos, por favor.'], ['我坐飞机去北京。', 'Voy a Beijing en avión.']),
  S('airport', ['我从西班牙来。', 'Vengo de España.'], ['我住一个星期。', 'Me quedo una semana.'], ['我的行李在这里。', 'Mi equipaje está aquí.'], ['这是你的护照吗？', '¿Este es tu pasaporte?']),
  S('hotel', ['我住三个晚上。', 'Me quedo tres noches.'], ['房间很好。', 'La habitación es muy buena.'], ['空调坏了。', 'El aire acondicionado está descompuesto.'], ['我今天退房。', 'Hoy dejo la habitación.']),
  S('about-you', ['我是中国人。', 'Soy {chino|china}.'], ['我住在北京。', 'Vivo en Beijing.'], ['你是老师吗？', '¿Eres {>maestro|maestra}?'], ['我不是学生。', 'No soy estudiante.']),
  S('family', ['我有两个姐姐。', 'Tengo dos hermanas mayores.'], ['我妈妈是老师。', 'Mi mamá es maestra.'], ['你有哥哥吗？', '¿Tienes un hermano mayor?'], ['我没有孩子。', 'No tengo hijos.']),
  S('free-time', ['我喜欢唱歌。', 'Me gusta cantar.'], ['我不喜欢打篮球。', 'No me gusta jugar basquetbol.'], ['我们去看电影吧。', 'Vamos a ver una película.'], ['我周末很忙。', 'El fin de semana estoy {ocupado|ocupada}.']),
  S('days', ['明天星期五。', 'Mañana es viernes.'], ['昨天星期天。', 'Ayer fue domingo.'], ['星期六见！', '¡Nos vemos el sábado!'], ['下个星期我去北京。', 'La próxima semana voy a Beijing.']),
  S('telling-time', ['现在八点半。', 'Son las ocho y media.'], ['我们九点见。', 'Nos vemos a las nueve.'], ['下午两点。', 'Las dos de la tarde.'], ['我等你十分钟。', 'Te espero diez minutos.']),
  S('weather', ['今天很冷。', 'Hoy hace frío.'], ['明天下雨。', 'Mañana va a llover.'], ['夏天很热。', 'En verano hace calor.'], ['今天是晴天。', 'Hoy hace sol.']),
  S('feelings', ['我有点累。', 'Estoy un poco {cansado|cansada}.'], ['你饿了吗？', '¿Tienes hambre?'], ['我今天很高兴。', 'Hoy estoy muy {contento|contenta}.'], ['别担心，我没事。', 'No te preocupes, estoy bien.']),
  S('health', ['孩子生病了。', 'El niño está enfermo.'], ['我要去医院。', 'Necesito ir al hospital.'], ['我需要药。', 'Necesito medicina.'], ['我肚子很疼。', 'Me duele mucho el estómago.']),
  S('phone', ['我没有微信。', 'No tengo WeChat.'], ['明天给我打电话。', 'Llámame mañana.'], ['你的手机号码是多少？', '¿Cuál es tu número de celular?'], ['我给你发信息。', 'Te mando un mensaje.']),
  S('city', ['上海很漂亮。', 'Shanghái es muy bonito.'], ['公园在哪里？', '¿Dónde está el parque?'], ['我们去超市吧。', 'Vamos al supermercado.'], ['这个饭店很好。', 'Este restaurante es muy bueno.']),
  S('faith', ['我相信上帝。', 'Creo en Dios.'], ['上帝爱我们。', 'Dios nos ama.'], ['我们一起祷告吧。', 'Oremos {juntos|juntas}.'], ['教堂在那里。', 'La iglesia está allá.']),
  S('reactions', ['真的？太好了！', '¿De verdad? ¡Qué bien!'], ['我不同意。', 'No estoy de acuerdo.'], ['可能是。', 'Tal vez sí.'], ['当然可以！', '¡Claro que se puede!']),
  S('home', ['请喝茶。', 'Toma un té, por favor.'], ['厨房在哪里？', '¿Dónde está la cocina?'], ['这是我的房子。', 'Esta es mi casa.'], ['请坐这里。', 'Siéntate aquí, por favor.']),
  S('problems', ['我的护照丢了。', 'Perdí mi pasaporte.'], ['小心，很烫！', '¡Cuidado, está muy caliente!'], ['我们迷路了。', 'Nos perdimos.'], ['没有问题。', 'No hay problema.']),
  S('opinions', ['中文很有意思。', 'El chino es muy interesante.'], ['这个不太难。', 'Esto no es tan difícil.'], ['我觉得很好。', 'Me parece muy bueno.'], ['你觉得这个怎么样？', '¿Qué te parece esto?']),
  S('work', ['我在银行工作。', 'Trabajo en un banco.'], ['今天我要加班。', 'Hoy tengo que trabajar horas extra.'], ['我的老板很好。', 'Mi jefe es muy bueno.'], ['我们下午开会。', 'En la tarde tenemos una junta.']),
  S('describing', ['这个太大了。', 'Este es demasiado grande.'], ['他很高。', 'Él es muy alto.'], ['我喜欢红色。', 'Me gusta el rojo.'], ['我的手机很旧。', 'Mi celular es muy viejo.']),
  S('past', ['我买了一个手机。', 'Compré un celular.'], ['他没来。', 'Él no vino.'], ['我去过北京。', 'He ido a Beijing.'], ['你吃了吗？', '¿Ya comiste?']),
  S('future', ['明天要下雪了。', 'Mañana va a nevar.'], ['我打算去上海。', 'Pienso ir a Shanghái.'], ['我们快到了。', 'Ya casi llegamos.'], ['明年我要学中文。', 'El próximo año voy a aprender chino.']),
  S('doing-now', ['他在睡觉。', 'Él está durmiendo.'], ['我在看书。', 'Estoy leyendo.'], ['你在等谁？', '¿A quién estás esperando?'], ['妈妈在做饭。', 'Mamá está cocinando.']),
  S('comparing', ['北京比上海冷。', 'En Beijing hace más frío que en Shanghái.'], ['我最喜欢饺子。', 'Los jiaozi son lo que más me gusta.'], ['这个跟那个一样。', 'Este es igual que ese.'], ['中文跟西班牙语不一样。', 'El chino no es igual que el español.']),
  S('connectors', ['我和你一起去。', 'Voy contigo.'], ['他也是老师。', 'Él también es maestro.'], ['你要水还是茶？', '¿Quieres agua o té?'], ['我很累，但是很高兴。', 'Estoy {cansado|cansada}, pero {contento|contenta}.']),
  S('story', ['去年我去了北京。', 'El año pasado fui a Beijing.'], ['我们爬了山。', 'Subimos una montaña.'], ['然后我们吃了饭。', 'Luego comimos.'], ['我交了一个朋友。', 'Hice un amigo.']),
];

// The pinyin comes from app/pinyin.js (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
