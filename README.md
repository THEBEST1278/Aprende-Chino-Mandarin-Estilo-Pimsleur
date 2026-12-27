# Aprende chino mandarín de oído

*用耳朵学中文*

Un curso de **chino mandarín** (el estándar de la China continental, en caracteres simplificados) gratis,
explicado en español, que se aprende **escuchando y hablando, sin tener que leer al principio**. Funciona como
Pimsleur y Anki juntos. El narrador habla español; las voces hablan chino. La gramática es sencilla: los verbos
nunca cambian y no hay masculino, femenino ni plural. Lo nuevo son los **tonos**, así que el curso los entrena
desde el primer día.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la primera semana: Pinyin.** Los cuatro tonos y los sonidos, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Oye el tono y Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Pinyin,** una sílaba por carácter, con su marca de tono y en el color de su tono: 你好 es *nǐ hǎo*.
- **Pinyin › Tonos:** los cuatro tonos, la tabla (*ma, ba, shi, tang*), las palabras que solo cambian en el
  tono, y los tonos que cambian al juntarse (*nǐ hǎo* se dice *ní hǎo*).
- **Pinyin › Sonidos:** los sonidos en 8 grupos, cada uno comparado con el español: la *b* es nuestra p, la
  *q* una ch con aire, la *x* un sh suave.
- **Escuchar › Oye el tono:** di qué tono oyes, o cuál de dos palabras fue (*mǎi*, comprar; *mài*, vender).
- **Escuchar › Sonidos difíciles:** 14 pares: zh/z, q/ch, x/sh, u/ü, an/ang, b/p…
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta la separa sílaba por sílaba, y dice qué
  significa y de qué caracteres está hecha.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (chino → español, entrena el oído) y *¿Cómo se dice…?* (español → chino, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Li Ming y Wang Fang ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** un canto de los tonos, *Dos tigres*, un canto para contar y el Salmo 23.
- **Familias de palabras:** las que comparten un carácter: 电话, 电影, 电视.

### Las voces

Las voces son las voces neuronales de Microsoft, Yunyang (aquí Li Ming) y Xiaoxiao (Wang Fang), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **40 unidades (A1 y A2)**: 502 frases, 36 conversaciones, frases nuevas para escuchar, 4 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del chino
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          los tonos y los sonidos, para la pestaña Pinyin
app/pinyin.js           el pinyin de cada texto (lo hace tools/make_pinyin.py)
app/tones.js            la página Tonos, y los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        los caracteres de cada palabra, y las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('want-tea', 'quiero té', '我要茶。', '茶 es té. En China se toma sin azúcar.'),
```

Y luego:

```sh
pip install edge-tts pypinyin
python3 tools/make_pinyin.py        # el pinyin de cada texto
node tools/check_course.js          # errores: frases sin pinyin, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
