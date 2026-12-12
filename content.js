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
  name_ru: "Захар П.",
  name_en: "Zakhar P.",

  // Каждая строка в кавычках = отдельный абзац
  about_ru: [
    "Дизайнер с опытом работы над b2b и b2c продуктами. Я — адвокат пользователя, но придерживаюсь системного подхода в дизайне: решаю задачи бизнеса через проектирование логичного и интуитивного пользовательского опыта.",
    "Текст считаю главным инструментом коммуникации, и редакторский опыт даёт прочную основу в UX-райтинге. Работа фотографом — +100 очков к насмотренности, чувству композиции и деталям. Образование социального антрополога помогает разбираться в поведении людей, развило чувство эмпатии и привило любовь к исследованиям.",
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
      // ---------- Страница кейса, собранная из блоков ----------
      // Блоки: text (абзац), list (маркеры), nlist (цифры), box (серая рамка), img (одна картинка),
      // imgs (несколько в ряд), metrics (карточки с цифрами).
      // **жирный** — текст между двумя парами звёздочек. Новая строка внутри абзаца — \n.
      // Если нет английской версии (_en), на английском показывается русская.
      sections: [
        {
          title_ru: "Контекст", title_en: "Context",
          blocks: [
            { type: "text", text_ru: "ВебЗайм — финтех-сервис онлайн-кредитования с мобильным приложением и личным кабинетом, в котором клиенты оформляют, погашают и продлевают займы.", text_en: "WebZaim is a fintech online lending service with a mobile app and a personal account where customers apply for, repay and extend loans." },
            { type: "text", text_ru: "У компании около 4 млн активных клиентов, 10% из которых — нерезиденты РФ: граждане Таджикистана, Узбекистана, Казахстана, Кыргызстана и Азербайджана.", text_en: "The company has about 4 million active customers, 10% of whom are non-residents of the Russian Federation: citizens of Tajikistan, Uzbekistan, Kazakhstan, Kyrgyzstan and Azerbaijan." },
            { type: "text", text_ru: "Регистрация — один из ключевых пользовательских сценариев и первая точка взаимодействия с продуктом. От того, насколько понятным и удобным будет этот процесс, зависит не только конверсия в оформление займа, но и первое впечатление о сервисе.", text_en: "Registration is one of the key user journeys and the first point of contact with the product. How clear and convenient this process is affects not only the conversion to a loan application but also the first impression of the service." }
          ]
        },
        {
          title_ru: "Проблема", title_en: "Problem",
          blocks: [
            { type: "text", text_ru: "Нерезиденты часто попадают на флоу резидентов, так как путают сценарий.", text_en: "Non-residents often end up in the resident flow because they confuse the scenarios." },
            { type: "text", text_ru: "Продакт-менеджер пришёл с таким запросом: «Из аналитики видим, что часть пользователей отваливается с шага указания паспорта, потому что является нерезидентами. То есть по ошибке начинают регистрироваться как резиденты. Необходимо этот поток увести. Мы предлагаем добавить на первом шаге баннер с текстом типа «эта воронка для людей с российским паспортом» и кнопку с переходом на регистрацию нерезидентов».", text_en: "The product manager came with this request: “Analytics shows that some users drop off at the passport step because they are non-residents. That is, they start registering as residents by mistake. We need to redirect this traffic. We suggest adding a banner on the first step with text like ‘this funnel is for people with a Russian passport’ and a button leading to non-resident registration.”" }
          ]
        },
        {
          title_ru: "Цель", title_en: "Goal",
          blocks: [
            { type: "list", items_ru: [
              "снизить отвал пользователей-нерезидентов на этапе регистрации",
              "упростить прохождение регистрации для всех типов пользователей"
            ],
            items_en: [
              "reduce drop-off of non-resident users at the registration stage",
              "simplify registration for all types of users"
            ] }
          ]
        },
        {
          title_ru: "Процесс", title_en: "Process",
          blocks: [
            { type: "text", text_ru: "В существующем сценарии мы заставляем пользователя сразу делать сложный выбор (рез/нерез), а он не всегда понимает разницу.\n\n**Риски:** ошибка ⟶ неправильный флоу ⟶ отвал на паспорте. Это подтверждается аналитикой.", text_en: "In the existing flow we make the user face a difficult choice right away (resident / non-resident), and they don’t always understand the difference.\n\n**Risks:** mistake ⟶ wrong flow ⟶ drop-off at the passport step. Analytics confirms this." },
            { type: "img", src: "reg-01.png", w: 256, caption_ru: "6 кнопок на стартовом экране, только первая — для нерезов! И выглядит она как рекламный баннер.", caption_en: "6 buttons on the start screen, and only the first one is for non-residents! And it looks like an advertising banner." },
            { type: "text", text_ru: "Часть пользователей прерывает регистрацию на этапе ввода паспортных данных, потому что по ошибке выбирает «не свой» сценарий. Пользователь начинает неподходящий флоу, не находит нужный тип документа или сталкивается с непривычными полями, после чего выходит из процесса регистрации. Баннер (который предлагает продакт) не решит проблему, он лишь пытается её подсветить, лечит симптом, а не причину.", text_en: "Some users abandon registration at the passport data step because they chose the “wrong” flow by mistake. A user starts an unsuitable flow, can’t find the right document type or runs into unfamiliar fields, and then leaves the registration process. The banner (which the product manager suggests) won’t solve the problem; it only tries to highlight it, treating the symptom rather than the cause." },
            { type: "box", title_ru: "Гипотеза", title_en: "Hypothesis",
              text_ru: "Если убрать разделение на «резидентов» и «нерезидентов» и сделать выбор гражданства на первом экране, то:", text_en: "If we remove the split into “residents” and “non-residents” and move the citizenship choice to the first screen, then:",
              items_ru: [
                "снизится количество пользователей, попадающих в неподходящий сценарий",
                "уменьшится число выходов из флоу на этапе ввода документов",
                "повысится конверсия в завершение регистрации"
              ],
            items_en: [
              "fewer users end up in an unsuitable flow",
              "fewer exits from the flow at the document entry stage",
              "higher conversion to completed registration"
            ] },
            { type: "text", text_ru: "С коллегой собрали html-прототип в Клоде и дали пройти регистрацию 8 людям, которые до этого ни разу не видели интерфейс. По легенде испытуемые были гражданами Узбекистана (без упоминания слова «нерезидент»), все документы были заранее загружены в телефон. В конце получали поминутную статистику прохождения — сколько времени затрачено на прохождение, где долго останавливался, сколько тапов, сколько ошибок, пауз и т.д.", text_en: "Together with a colleague, I built an HTML prototype in Claude and had 8 people who had never seen the interface go through registration. According to the scenario, the participants were citizens of Uzbekistan (the word “non-resident” was never mentioned), and all documents were preloaded on the phone. At the end they got minute-by-minute statistics: how long the flow took, where they paused for long, how many taps, errors, pauses, etc." },
            { type: "img", src: "reg-02.png", w: 902 },
            { type: "img", src: "reg-03.png", w: 902 },
            { type: "text", text_ru: "Разобрали, проанализировали: 7 человек из 8 не стали нажимать на кнопку для нерезов, потому что не видели её и начинали регистрацию как граждане РФ (типичная фраза «Я вообще не заметила, это как картинка, похоже на баннер, рекламу»).\n\n**Решение** простое — сразу определяем гражданство и дальше показываем только релевантные варианты регистрации.", text_en: "We went through the results and analysed them: 7 out of 8 people didn’t tap the button for non-residents because they didn’t see it and started registration as Russian citizens (a typical phrase: “I didn’t notice it at all, it looks like a picture, like a banner, an ad”).\n\n**The solution** is simple: determine citizenship right away and then show only the relevant registration options." },
            { type: "img", src: "reg-04.png", scroll: true, w: 927 },
            { type: "text", text_ru: "Это исключит вероятность ошибки (просто не даём юзеру ошибиться), уберёт лишние варианты (нерезы не могут зарегистрироваться через Т-банк или АльфаID), кнопки быстрого входа избавятся от текста «только для граждан РФ», интерфейс станет спокойнее.", text_en: "This rules out the chance of error (we simply don’t let the user make a mistake), removes extra options (non-residents can’t register via T-Bank or Alfa ID), the quick-login buttons lose the “for Russian citizens only” text, and the interface becomes calmer." },
            { type: "img", src: "reg-05.png", w: 610, caption_ru: "Верификация и согласие с документами после выбора гражданства. Код подставляется автоматически.", caption_en: "Verification and consent to documents after choosing citizenship. The code is filled in automatically." },
            { type: "text", text_ru: "Но кроме этого выявили ещё пару любопытных моментов.\n\n**Вторая проблема:** слишком много полей приходится заполнять вручную.", text_en: "But besides this, we found a couple of other interesting things.\n\n**Second problem:** too many fields have to be filled in manually." },
            { type: "img", src: "reg-06.png", w: 517 },
            { type: "text", text_ru: "Добавление фото документа (для нереза) — обязательное условие. Респонденты возмущались: «Почему не заполняются поля паспорта после загрузки фото паспорта?», «Хочется сократить, чтобы паспорт просто распознавался и не надо было вводить руками», «Боже, как долго!». Один человек хотел прекратить регистрацию, когда попал на страницу заполнения документов про ВНЖ.", text_en: "Adding a document photo (for non-residents) is mandatory. Respondents were indignant: “Why aren’t the passport fields filled in after I upload the passport photo?”, “I’d like it shorter: just recognise the passport so I don’t have to type everything in”, “God, how long this is!”. One person wanted to quit registration when they reached the page for filling in residence permit documents." },
            { type: "imgs", items: [
              { src: "reg-08.png", w: 292, caption_ru: "Гражданин РФ", caption_en: "Russian citizen" },
              { src: "reg-09.png", w: 292, caption_ru: "Нерезидент", caption_en: "Non-resident" }
            ] },
            { type: "box", title_ru: "Гипотеза", title_en: "Hypothesis",
              text_ru: "Если упростить процесс добавления и заполнения документов за счёт автоматического распознавания данных по фото, то пользователи будут тратить меньше времени и усилий на регистрацию, что снизит вероятность отказа от неё.", text_en: "If we simplify adding and filling in documents through automatic data recognition from a photo, users will spend less time and effort on registration, which will reduce the chance of abandoning it." },
            { type: "text", text_ru: "**Риски:** слишком сложный и длинный сценарий может повлечь отказ от регистрации.\n\n**Решение** — максимально его упростить.", text_en: "**Risks:** a flow that is too complex and long may cause users to abandon registration.\n\n**Solution:** simplify it as much as possible." },
            { type: "img", src: "reg-10.png",scroll: true, w: 1244, caption_ru: "Гражданин РФ", caption_en: "Russian citizen" },
            { type: "img", src: "reg-11.png", scroll: true, w: 1240, caption_ru: "Нерезидент", caption_en: "Non-resident" },
            { type: "text", text_ru: "«Заполним данные за вас» — одной фразой формулируем ценность для клиента, хотя при этом мы получаем его документы. Сами всё распознаём, надо только проверить. Поля редактируемые. Гражданам даём возможность заполнить данные вручную и пропустить добавление фото. Нерезидентам не даём (нам всё равно нужен их паспорт или ID).", text_en: "“We’ll fill in the data for you” is how we phrase the value for the customer, even though we are receiving their documents. We recognise everything ourselves, they only need to check it. The fields are editable. Citizens can fill in the data manually and skip adding a photo. Non-residents can’t (we need their passport or ID anyway)." },
            { type: "text", text_ru: "Логика драг’н’дропа:", text_en: "Drag-and-drop logic:" },
            { type: "list", items_ru: [
              "0 фотографий — «Прикрепить 3 фотографии».",
              "1—2 фотографии — отображаем загруженные файлы и кнопку «Добавить фотографию».",
              "3 фотографии — отображаем все файлы, кнопку добавления скрываем.",
              "Удалили одну — область добавления снова появляется.",
              "Текст области загрузки должен динамически отражать количество фотографий, которое пользователь ещё может добавить.",
              "Не даём продолжить, пока не загружены все 3 фото."
            ],
            items_en: [
              "0 photos: “Attach 3 photos”.",
              "1–2 photos: show the uploaded files and the “Add photo” button.",
              "3 photos: show all files, hide the add button.",
              "If one is deleted, the upload area appears again.",
              "The upload area text must dynamically reflect how many photos the user can still add.",
              "We don’t let the user continue until all 3 photos are uploaded."
            ] },
            { type: "text", text_ru: "Аналогично проходит обязательный этап добавления документа для подтверждения статуса в РФ. У резидента этот шаг отсутствует.", text_en: "The mandatory step of adding a document confirming the right to stay in Russia works the same way. Residents don’t have this step." },
            { type: "img", src: "reg-12.png", scroll: true, w: 926 },
            { type: "text", text_ru: "Дальше — добавление адреса регистрации, он общий у всех. Для нерезидентов подписываем «в РФ», потому что некоторые респонденты не до конца понимали, что писать (адрес в родной стране или адрес в РФ).\n\nАдрес можно определить автоматически, вплоть до дома, квартиру придётся вписать вручную.", text_en: "Next is the registration address, which is the same for everyone. For non-residents we add “in the RF” to the label, because some respondents weren’t sure what to enter (an address in their home country or in Russia).\n\nThe address can be detected automatically down to the building; the apartment number has to be entered manually." },
            { type: "img", src: "reg-13.png", w: 610 },
            { type: "text", text_ru: "Последний шаг (четвёртый — для резов, пятый — для нерезов) также общий.", text_en: "The last step (the fourth for residents, the fifth for non-residents) is also shared." },
                        { type: "img", src: "reg-14.png", w: 610 },
            { type: "text", text_ru: "Дальше пользователь попадает на экран с расчётом займа и переходит в сценарий оформления.", text_en: "Next, the user lands on the loan calculation screen and moves on to the application flow." }
          ]
        },
        {
          title_ru: "Результат", title_en: "Result",
          blocks: [
            { type: "nlist", items_ru: [
              "**Сократили количество шагов регистрации.** Для резидентов регистрация теперь занимает 4 шага (7 экранов вместо 8), для нерезидентов — 5 шагов (8 экранов вместо 9).",
              "**Минимизировали ручной ввод данных.** Для обеих категорий осталось всего 6 обязательных полей для заполнения вручную: номер телефона, электронная почта, пароль, номер квартиры (при наличии), ИНН и ежемесячный доход.",
              "**Убрали дублирование данных.** Исключили повторный ввод информации, которую пользователь уже предоставил на предыдущих этапах.",
              "**Сократили количество экранов с вертикальной прокруткой.** Большинство экранов теперь полностью помещается в область видимости без скролла. Это позволяет сразу увидеть весь необходимый контент и понять, какие действия требуются, без дополнительных перемещений по экрану. Снижается когнитивная нагрузка, упрощается навигация и прохождение регистрации становится более предсказуемым.",
              "**Проверили результат на новых респондентах.** 5 из 5 участников прошли без подсказок, пауз и затруднений.",
              "**Замерили результаты спустя 2 месяца после релиза.** Наибольший эффект получили в сегменте нерезидентов, где раньше было больше всего ошибок при заполнении анкеты. Сокращение полей, автозаполнение и понятные подсказки при загрузке документов снизили потери на входе и дали прирост заявок. Итоговая выручка — комплексный результат редизайна, работы скоринга и качества трафика."
            ],
            items_en: [
              "**Reduced the number of registration steps.** Registration now takes 4 steps for residents (7 screens instead of 8) and 5 steps for non-residents (8 screens instead of 9).",
              "**Minimised manual data entry.** Both categories are left with only 6 mandatory fields to fill in manually: phone number, e-mail, password, apartment number (if any), tax ID (INN) and monthly income.",
              "**Removed data duplication.** We eliminated re-entering information the user has already provided at previous steps.",
              "**Reduced the number of screens with vertical scrolling.** Most screens now fit entirely in the viewport without scrolling. This lets users see all the necessary content at once and understand what actions are required without extra movement around the screen. Cognitive load drops, navigation gets simpler and registration becomes more predictable.",
              "**Checked the result with new respondents.** 5 out of 5 participants completed it without hints, pauses or difficulties.",
              "**Measurements 2 months after release.** The biggest effect came in the non-resident segment, where most errors used to happen when filling in the form. Fewer fields, autofill and clear hints when uploading documents reduced drop-off at the entry point and increased the number of applications. The final revenue is a combined result of the redesign, the work of scoring and traffic quality."
            ] },
            { type: "metrics", items: [
              { value: "12 → 8,5", value_en: "12 → 8.5", unit_ru: "минут", unit_en: "min", label_ru: "Среднее время заполнения анкеты", label_en: "Average time to complete the form" },
              { value: "−10%", label_ru: "Снижение отвала (drop-off) на этапе регистрации", label_en: "Drop-off reduction at the registration stage" },
              { value: "+3,8 п.п.", value_en: "+3.8 p.p.", label_ru: "Конверсия из регистрации в подачу заявки", label_en: "Conversion from registration to application" },
              { value: "+5%", label_ru: "Рост выручки в сегменте нерезидентов", label_en: "Revenue growth in the non-resident segment" }
            ] }
          ]
        }
      ],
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
      title_ru: "Разработка веб-приложения по распознаванию документов",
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
      title_en: "Payments page redesign for business clients, Raiffeisen Bank",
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
