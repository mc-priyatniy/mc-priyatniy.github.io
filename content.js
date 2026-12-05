/* =====================================================
   ЭТО ЕДИНСТВЕННЫЙ ФАЙЛ, КОТОРЫЙ НУЖНО РЕДАКТИРОВАТЬ.

   Правила:
   1. Меняйте только то, что стоит МЕЖДУ кавычками "вот тут".
   2. Не удаляйте кавычки, запятые и скобки.
   3. Внутри текста используйте кавычки-ёлочки «так», а не "так".
   4. Весь текст в кавычках пишите в одну строку.

   _ru = русский текст, _en = английский текст.
   ===================================================== */

const SITE = {

  // ---------- ШАПКА И ЛЕВАЯ КОЛОНКА ----------
  name_ru: "Захар Петров",
  name_en: "Zakhar Petrov",

  // Каждая строка в кавычках = отдельный абзац
  about_ru: [
    "Дизайнер с опытом работы над b2b и b2c продуктами. Я — адвокат пользователя, но придерживаюсь системного подхода в дизайне: решаю задачу бизнеса через проектирование логичного и интуитивного пользовательского опыта.",
    "Текст считаю главным инструментом коммуникации, и редакторский опыт даёт прочную основу в UX-райтинге. Работа фотографом — +100 к насмотренности, чувству композиции и деталям. Образование социального антрополога помогает разбираться в поведении людей, развило чувство эмпатии и привило любовь к исследованиям.",
  ],
  about_en: [
    "A designer with experience across B2B and B2C products. I see myself as a user advocate, while taking a systematic approach to design: addressing business needs by creating logical and intuitive user experiences.",
    "I see writing as an essential tool for clear communication, and my editorial background provides a solid foundation in UX writing. Photography has sharpened my visual perception, sense of composition and attention to detail. My background in social anthropology helps me understand human behaviour, develop empathy and approach problems with curiosity and a research mindset.",
  ],

  photo: "photo.jpg",   // фото для аватарки и большого круга

  // ---------- РЕЗЮМЕ ----------
  // Чтобы обновить резюме, замените файл, сохранив то же имя.
  cv_ru: "cv-ru.pdf",
  cv_en: "cv-en.pdf",

  // ---------- КОНТАКТЫ ----------
  // text = что видно на сайте, link = куда ведет
  contacts: [
    { text: "e-mail",   link: "mailto:zahariy.p@gmail.com" },
    { text: "linkedin", link: "https://www.linkedin.com/in/zakhar-petrov/" },
    { text: "telegram", link: "https://t.me/mcPriyatniy" },
    { text: "behance",  link: "https://www.behance.net/zahariy_p" },
  ],

  // ---------- КЕЙСЫ ----------
  // Один кейс = всё от { до },
  // Чтобы добавить кейс, скопируйте такой кусок целиком и вставьте ниже.
  cases: [

    {
      title_ru: "Оптимизация сценария регистрации",
      title_en: "Registration flow optimisation",
      year: "2027",
      summary_ru: "Коротко: что за продукт и чего удалось добиться.",
      summary_en: "In short: what the product is and what you achieved.",
      cover: "cover-reg.png",              // картинка на главной
      role_ru: "Ваша роль в проекте",
      role_en: "Your role",
      task_ru: "Какая была проблема и задача.",
      task_en: "What the problem and the goal were.",
      solution_ru: "Что вы сделали и почему именно так.",
      solution_en: "What you did and why.",
      result_ru: "Что получилось. Лучше с цифрами.",
      result_en: "The outcome, ideally with numbers.",
      images: ["case-reg.jpg"],
    },

    {
      title_ru: "Разработка мобильного приложения и редизайн личного кабинета МФО",
      title_en: "Mobile app development and customer account redesign for a microfinance company",
      year: "2026",
      summary_ru: "Коротко: что за продукт и чего удалось добиться.",
      summary_en: "In short: what the product is and what you achieved.",
      cover: "cover-mfo.png",
      role_ru: "Ваша роль в проекте",
      role_en: "Your role",
      task_ru: "Какая была проблема и задача.",
      task_en: "What the problem and the goal were.",
      solution_ru: "Что вы сделали и почему именно так.",
      solution_en: "What you did and why.",
      result_ru: "Что получилось. Лучше с цифрами.",
      result_en: "The outcome, ideally with numbers.",
      images: ["case-mfo.jpg"],  // картинки внутри кейса
    },

    {
      title_ru: "Разработка веб приложения по распознаванию документов",
      title_en: "Web app for document recognition",
      year: "2025",
      summary_ru: "Коротко: что за продукт и чего удалось добиться.",
      summary_en: "In short: what the product is and what you achieved.",
      cover: "cover-docs.png",
      role_ru: "Ваша роль в проекте",
      role_en: "Your role",
      task_ru: "Какая была проблема и задача.",
      task_en: "What the problem and the goal were.",
      solution_ru: "Что вы сделали и почему именно так.",
      solution_en: "What you did and why.",
      result_ru: "Что получилось. Лучше с цифрами.",
      result_en: "The outcome, ideally with numbers.",
      images: ["cover-docs.png"],
    },

    {
      title_ru: "Редизайн страницы платежей для юридических лиц, Райффайзен Банк",
      title_en: "Payments page redesign for business clients — Raiffeisen Bank",
      year: "2024",
      summary_ru: "Коротко: что за продукт и чего удалось добиться.",
      summary_en: "In short: what the product is and what you achieved.",
      cover: "cover-raif.png",
      role_ru: "Ваша роль в проекте",
      role_en: "Your role",
      task_ru: "Какая была проблема и задача.",
      task_en: "What the problem and the goal were.",
      solution_ru: "Что вы сделали и почему именно так.",
      solution_en: "What you did and why.",
      result_ru: "Что получилось. Лучше с цифрами.",
      result_en: "The outcome, ideally with numbers.",
      images: ["case-raif.jpg"],
    },

  ],
};
