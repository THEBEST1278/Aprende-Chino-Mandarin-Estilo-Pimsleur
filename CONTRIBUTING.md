# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday standard Mandarin, in simplified characters.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Chinese, note in Spanish, parts)`. Chinese inside a
  note is said by the Chinese voice. No spaces between characters; Chinese punctuation (，。？！).
- **Gender:** in the Spanish, `{m|f}` changes with the learner, `{>m|f}` with the person they talk to. In the
  Chinese only the names change.
- **Pinyin** is not typed by hand: `python tools/make_pinyin.py` writes it to `app/pinyin.js`. Fix a wrong
  reading in the `FIX` table in that tool. Tones must be right: learners copy what they see.
- **Check your work:** `node tools/check_course.js` catches duplicates, phrases without pinyin, and words
  without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
