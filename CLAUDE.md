# English-Trainer

English twin of `ammarbadr1/deutsch-trainer`. This repository holds the English language pack; the engine lives there.

## Rules

- **Never copy engine files here.** A bug or feature in a screen (`js/`, `css/`, `index.html`, `sw.js`) is changed in
  deutsch-trainer and reaches both apps. Only English content and settings are changed here. Read `docs/engine.md` there.
- `pack/lang.js`: settings, syllabus, topics, sounds. `pack/prompts.js`: texts for Gemini. `course-<level>.js`: lessons.
  `bank-<level>.js`: practice texts. `placement-bank.js`, `pron-bank.js`: level test, pronunciation sentences.
- `grammar-map.js`, `grammar-kit.js`, `grammar-<level>.js`: lessons of the Grammar Learning Engine (`docs/grammar-engine.md` there).
  Units without one keep their old grammar cards. All 48 units (A1–C2) have one.
- «de» in a field name (`title_de`, `q_de`) means «the language taught»: here it holds English.
- **Content**: written for English, never translated from the German course. American English; British forms only as a
  short note. Follow `docs/course-guide.md` in deutsch-trainer. Comprehension questions in English, explanations in Arabic.
- **Arabic text** in the feminine source form; the engine converts it to masculine. The checker warns when it cannot.
- `LANG.app.store` (`en`) and `LANG.app.col` (`en_`) must never change: users' saved data and shared lessons depend on them.
- **Release**: raise `LANG.app.version` on every change to the pack.

## Check, build, try

With deutsch-trainer cloned next to this folder:

    node ../deutsch-trainer/tools/check-engine.mjs .
    node ../deutsch-trainer/tools/check-course.mjs .
    node ../deutsch-trainer/tools/check-grammar.mjs .
    node ../deutsch-trainer/tools/build-app.mjs . /tmp/site     # the folder must be empty
    (cd /tmp/site && python3 -m http.server)

Every push to `main` publishes the website, once the repository is public and its Pages source is «GitHub Actions».
