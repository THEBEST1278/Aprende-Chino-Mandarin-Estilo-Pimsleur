# Checking the Chinese (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the Chinese is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Learn-Mandarin-Chinese-Pimsleur-Style); the Spanish
side is new.

## What to look for

1. **Would people in mainland China actually say it this way?** The course teaches everyday spoken Mandarin.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The pinyin and the tones** in [app/pinyin.js](../app/pinyin.js), light syllables too.
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording (see
   [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `python tools/make_pinyin.py`, `node tools/check_course.js` and
`python tools/generate_audio.py`.

Also worth a look: how each sound is compared with Spanish in [app/letters.js](../app/letters.js), the tones page
and the sound pairs in [app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the
character stories in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and the
word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `pay-bill` | 买单: or 结账? Which do people say in a café? |
| `to-drink-here` | 在这里喝: natural for "para tomar aquí"? |
| `cheaper` | 便宜一点，可以吗: what people say when bargaining? |
| `have-wifi`, `wifi-password` | 无线网: or do people just say WiFi? |
| `key` | 房卡 for a hotel key card? |
| `restaurant` | 饭店: or 餐厅 / 饭馆? |
| `bus` | 公交车: or 公共汽车? |
| `email` | 电子邮件: or 邮件 / 邮箱? |
| `thanks-host` | 谢谢你的招待: natural after a visit? |
| `the-end` | 完了 for "the end" of a story: or 讲完了? |
| `bored` | 我很无聊: natural for "estoy aburrido"? |
| `see-later` | 回头见: natural in mainland China? |
| `pinyin` | 一个 written yí gè, not yí ge: which do you prefer to see? |
| `tones` | The tone chart uses 拔 bá and 使 shǐ: are there more everyday words for those squares? |
| `psalm` | Psalm 23:1–2 as in the Chinese Union Version: please check against your Bible. |
