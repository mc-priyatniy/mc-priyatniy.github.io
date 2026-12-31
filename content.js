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
  // Заголовок над блоком «обо мне». Каждая строка в кавычках = отдельная строка, вторая — коричневая.
  tagline_ru: ["Продуктовый дизайнер в финтехе.", "Превращаю сложные сценарии в понятные."],
  tagline_en: ["Product designer in fintech.", "I turn complex flows into clear ones."],
  about_ru: [
    "Дизайнер с опытом работы над b2b и b2c продуктами. Я — адвокат пользователя, но придерживаюсь системного подхода в дизайне: решаю задачи бизнеса через проектирование логичного и интуитивного пользовательского опыта.",
    "Текст считаю главным инструментом коммуникации, и редакторский опыт даёт прочную основу в UX-райтинге. Работа фотографом — +100 очков к насмотренности, чувству композиции и деталям. Образование социального антрополога{cap} помогает разбираться в поведении людей, развило чувство эмпатии и привило любовь к исследованиям.",
  ],
  about_en: [
    "A designer with experience across B2B and B2C products. I see myself as a user advocate, while taking a systematic approach to design: addressing business needs by creating logical and intuitive user experiences.",
    "I see writing as an essential tool for clear communication, and my editorial background provides a solid foundation in UX writing. Photography has sharpened my visual perception, sense of composition and attention to detail. My background in social anthropology{cap} helps me understand human behaviour, develop empathy and approach problems with curiosity and a research mindset.",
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
      year: "2027", read_ru: "6 мин", read_en: "6 min", topmetrics: true,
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
            { type: "text", text_ru: "У компании около 4 млн активных клиентов,  из которых — нерезиденты РФ: граждане Таджикистана, Узбекистана, Казахстана, Кыргызстана и Азербайджана.", text_en: "The company has about 4 million active customers,  of whom are non-residents of the Russian Federation: citizens of Tajikistan, Uzbekistan, Kazakhstan, Kyrgyzstan and Azerbaijan." },
            { type: "text", text_ru: "Регистрация — ключевой сценарий и первая точка взаимодействия с продуктом. От того, насколько понятным и удобным он будет, зависит не только конверсия в оформление, но и первое впечатление о сервисе.", text_en: "Registration is one of the key user journeys and the first point of contact with the product. How clear and convenient this process is affects not only the conversion to a loan application but also the first impression of the service." }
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
            { type: "img", src: "reg-01.png", w: 256, mw: 75, caption_ru: "6 кнопок на стартовом экране, только первая — для нерезов! И выглядит она как рекламный баннер.", caption_en: "6 buttons on the start screen, and only the first one is for non-residents! And it looks like an advertising banner." },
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
            { type: "text", text_ru: "«Заполним данные за вас» — одной фразой формулируем ценность для клиента, хотя при этом мы получаем его документы. Сами всё распознаём, надо только проверить, поля редактируемые. Гражданам РФ даём возможность заполнить данные вручную и пропустить добавление фото. Нерезидентам не даём (нам всё равно нужен их паспорт или ID).", text_en: "“We’ll fill in the data for you” is how we phrase the value for the customer, even though we are receiving their documents. We recognise everything ourselves, they only need to check it. The fields are editable. Residents can fill in the data manually and skip adding a photo. Non-residents can’t (we need their passport or ID anyway)." },
            { type: "text", text_ru: "Логика драг’н’дропа:", text_en: "Drag-and-drop logic:" },
            { type: "list", items_ru: [
              "0 фотографий — «Прикрепить 3 фотографии».",
              "1-2 фотографии — отображаем загруженные файлы и кнопку «Добавить фотографию».",
              "3 фотографии — отображаем все файлы, кнопку добавления скрываем.",
              "Удалили одну — область добавления снова появляется.",
              "Текст области загрузки должен динамически отражать количество фотографий, которое пользователь ещё может добавить.",
              "Не даём продолжить, пока не загружены все 3 фото."
            ],
            items_en: [
              "0 photos: “Attach 3 photos”.",
              "1-2 photos: show the uploaded files and the “Add photo” button.",
              "3 photos: show all files, hide the add button.",
              "If one is deleted, the upload area appears again.",
              "The upload area text must dynamically reflect how many photos the user can still add.",
              "We don’t let the user continue until all 3 photos are uploaded."
            ] },
            { type: "text", text_ru: "Аналогично проходит обязательный этап добавления документа для подтверждения статуса в РФ. У резидента этот шаг отсутствует.", text_en: "The mandatory step of adding a document confirming the right to stay in Russia works the same way. Residents don’t have this step." },
            { type: "img", src: "reg-12.png", scroll: true, w: 926 },
            { type: "text", text_ru: "Дальше идёт добавление адреса регистрации, он общий у всех. Для нерезидентов подписываем «в РФ», потому что некоторые респонденты не до конца понимали, что писать (адрес в родной стране или адрес в РФ).\n\nАдрес можно определить автоматически, вплоть до дома, квартиру придётся вписать вручную.", text_en: "Next is the registration address, which is the same for everyone. For non-residents we add “in the RF” to the label, because some respondents weren’t sure what to enter (an address in their home country or in Russia).\n\nThe address can be detected automatically down to the building; the apartment number has to be entered manually." },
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
              { value: "12 → 8,5", value_en: "12 → 8.5", unit_ru: "минут", unit_en: "min", label_ru: "Среднее время заполнения анкеты", label_en: "Average time to complete the form", top_ru: "Среднее время заполнения\nанкеты", top_en: "Average time to complete\nthe form" },
              { value: "−10%", label_ru: "Снижение отвала (drop-off) на этапе регистрации", label_en: "Drop-off reduction at the registration stage", top_ru: "Снижение отвала (drop-off)\nна этапе регистрации", top_en: "Drop-off reduction at the\nregistration stage" },
              { value: "+3,8 п.п.", value_en: "+3.8 p.p.", label_ru: "Конверсия из регистрации в подачу заявки", label_en: "Conversion from registration to application", top_ru: "Конверсия из регистрации\nв подачу заявки", top_en: "Conversion from registration\nto application" },
              { value: "+5%", label_ru: "Рост выручки в сегменте нерезидентов", label_en: "Revenue growth in the non-resident segment", top_ru: "Рост выручки в сегменте\nнерезидентов", top_en: "Revenue growth in the\nnon-resident segment" }
            ] }
          ]
        }
      ],
    },

    {
      title_ru: "Редизайн мобильного приложения и личного кабинета веб-версии сервиса онлайн-кредитования",
      title_en: "Redesign of the mobile app and web customer account of an online lending service",
      year: "2026", read_ru: "8 мин", read_en: "8 min", topmetrics: true,
      cover: "cover-mfo.png",
      images: ["case-mfo.jpg"],
      sections: [
        {
          title_ru: "Контекст", title_en: "Context",
          blocks: [
            { type: "text", text_ru: "ВебЗайм — финтех-сервис онлайн-кредитования, работающий на рынке более 10 лет. Компания обслуживает около 4 млн активных клиентов, среди которых жители крупных городов России и граждане стран СНГ.", text_en: "WebZaim is a fintech online lending service that has been on the market for more than 10 years. The company serves about 4 million active customers, including residents of Russia’s major cities and citizens of CIS countries." },
            { type: "text", text_ru: "Через мобильное приложение пользователи оформляют и погашают займы, управляют платежами, продлевают срок займа, работают с персональными данными, есть и веб-версия сервиса.", text_en: "Through the mobile app, users can apply for and repay loans, manage payments, extend loan terms, and manage their personal information. A web version of the service is also available." },
            { type: "img", src: "mfo-01.png", w: 899, h: 528, src_m: "mfo-01m.png", dim_m: [760, 1551] }
          ]
        },
        {
          title_ru: "Проблема", title_en: "Problem", nohr: true,
          blocks: [
            { type: "text", text_ru: "Приложение вышло на рынок 8 лет назад и требовало комплексного пересмотра. Сценарии были перегружены действиями и формулировками, отдельные процессы требовали упрощения, а функциональность — расширения.", text_en: "The app launched 8 years ago and needed a comprehensive rethink. Its flows were overloaded with actions and complicated wording, some processes needed simplifying, and the functionality needed to be extended." },
            { type: "text", text_ru: "Надо было пересмотреть логику взаимодействия: оптимизировать сценарии, упростить коммуникацию, сделать интерфейс более последовательным и интуитивным.", text_en: "We had to rethink how people interact with the product: optimise the flows, simplify communication with the user and make the interface more consistent and intuitive." }
          ]
        },
        {
          title_ru: "Цель", title_en: "Goal",
          blocks: [
            { type: "list", items_ru: [
              "переработать основные сценарии визуально и логически",
              "сделать приложение более «человечным», переписать основной массив текстов интерфейса",
              "добавить чат с поддержкой, разделы обращений, акций и партнёров",
              "реализовать функционал продления займа, создать дополнительный канал маркетинговой коммуникации с клиентами",
              "обновить визуальный стиль приложения"
            ],
            items_en: [
              "rework the main flows, both visually and logically",
              "make the app feel more “human” and rewrite most of the interface copy",
              "add a support chat and sections for requests, promotions and partners",
              "implement loan extension and create an additional marketing communication channel with customers",
              "update the app’s visual style"
            ] }
          ]
        },
        {
          title_ru: "Процесс", title_en: "Process",
          blocks: [
            { type: "text", text_ru: "Анализ конкурентов особой пользы не принёс, интерфейс — не сильная сторона в этой нише, плюс зарегистрироваться это ещё полбеды, а вот брать по-настоящему заём на себя не хотелось. Пошли в отдел саппорта, немного покопали в аналитику, выяснили, что юзеры спотыкаются на сценарии регистрации, не понимают условий продления, часто пишут в поддержку по общим вопросам, которые мог бы закрывать FAQ. При этом чат работал на базе стороннего провайдера, а сам процесс взаимодействия с поддержкой был недостаточно прозрачным.", text_en: "Competitor analysis wasn’t very useful: interface is not a strong suit in this niche, and besides, registering is only half the battle, while none of us wanted to take out a real loan. We went to the support team and dug a little into the analytics, and found that users stumble on the registration flow, don’t understand the extension terms and often write to support with general questions that an FAQ could handle. On top of that, the chat ran on a third-party provider, and the support process itself was not transparent enough." },
            { type: "text", text_ru: "Провели аудит и про себя отметили, что нет онбординга и единого визуального стиля, зато есть непрозрачный сценарий добавления способа получения денег, а также множество неучтённых корнер-кейсов: не были предусмотрены состояния, в которых заявка на заём отклонена, находится на рассмотрении или ожидает подтверждения, отсутствовал ряд технических экранов, не было консистентности в отображении модальных окон.", text_en: "We ran an audit and noted to ourselves that there was no onboarding and no unified visual style, but there was an opaque flow for adding a payout method, along with many unaccounted corner cases: states where a loan application is rejected, under review or awaiting confirmation were not covered, a number of technical screens were missing, and modal windows were displayed inconsistently." },
            { type: "img", src: "mfo-02.png", w: 902, h: 492 },
            { type: "text", text_ru: "Дальше превратили наблюдения в гипотезы и job stories, причём специально искали конфликт, а не гладкие сценарии. Например: «когда заём оформлен, а деньги приходят не сразу, хочу понимать, сколько ждать, чтобы не писать в поддержку». Или: «когда в заявке поменялись условия, хочу быстро понять, что изменилось и почему».", text_en: "Then we turned the observations into hypotheses and job stories, deliberately looking for conflict rather than smooth flows. For example: “When the loan is approved but the money doesn’t arrive right away, I want to know how long to wait so I don’t have to write to support.” Or: “When the terms of my application have changed, I want to quickly understand what changed and why.”" },
            { type: "img", src: "mfo-03.png", w: 902, h: 505 },
            { type: "text", text_ru: "Гипотезы касались дополнительных услуг (включённые по умолчанию кнопки «Добавлено» воспринимаются как манипуляция и обрывают оформление), непонятных формулировок и непрозрачных платежей после выдачи.", text_en: "The hypotheses concerned additional services (pre-selected “Added” buttons are perceived as manipulation and make people abandon the application), unclear wording and opaque payments after the loan is issued." },
            { type: "img", src: "mfo-04.png", w: 902, h: 472 },
            { type: "text", text_ru: "Показали процесс оформления четырём респондентам, собрали их реакции и сгруппировали в четыре темы: непонятность, недоверие, высокое усилие и срочность. Главный вывод: отказ чаще всего происходит не из-за условий займа, а из-за ощущения, что интерфейс что-то скрывает. Больше всего барьеров сосредоточено вокруг доверия: навязанные услуги, неочевидные галочки и непрозрачная переплата.", text_en: "We showed the application process to four respondents, collected their reactions and grouped them into four themes: confusion, distrust, high effort and urgency. The main conclusion: people most often drop off not because of the loan terms but because of the feeling that the interface is hiding something. Most of the barriers are around trust: imposed services, hard-to-notice checkboxes and an opaque overpayment." },
            { type: "img", src: "mfo-05.png", w: 902, h: 415 },
            { type: "text", text_ru: "По двум историям нарисовали scenario map и развернули её в CJM: действия, эмоции, барьеры, точки контакта, бизнес-метрики шага и точки роста. На карте сошлись два критических момента. 1. Финальный экран с допуслугами и итоговыми условиями: человек думает «где подвох» и уходит к конкурентам, не начав процесс оформления. 2. Личный кабинет после выдачи, где неочевидны даты и суммы платежей.", text_en: "From two stories we drew a scenario map and expanded it into a CJM: actions, emotions, barriers, touchpoints, step business metrics and growth opportunities. Two critical moments came out on the map. The first is the final screen with additional services and the final terms: the person thinks “where’s the catch” and goes to competitors without starting the application. The second is the personal account after the loan is issued, where payment dates and amounts are not obvious." },
            { type: "img", src: "mfo-06.png", w: 902, h: 595 },
            { type: "text", text_ru: "Из этого получились приоритеты редизайна: прозрачный выбор допуслуг и итоговая сумма, полный набор состояний заявки, онбординг и сторис, чат с FAQ и раздел обращений внутри приложения, переработанные способы получения и оплаты, сценарии продления, просрочки и цессии.", text_en: "This gave us the redesign priorities: a transparent choice of additional services and the final amount, a complete set of application states, onboarding and stories, a chat with an FAQ and a requests section inside the app, reworked payout and payment methods, and flows for extension, overdue payments and debt assignment." },
            { type: "img", src: "mfo-07.png", w: 902, h: 476 },
            { type: "text", text_ru: "Основной сценарий — взятие денег и последующее погашение. Всё начинается с авторизации/регистрации, после чего клиент попадает на главный экран, откуда получает доступ к основным функциям управления займом и личной информации. Можно зарегистрироваться через проверенных провайдеров или просто загрузить фотографию паспорта, чтобы система сама распознала данные.", text_en: "The main scenario is taking the money and repaying it later. It all starts with authorisation / registration, after which the customer lands on the home screen, from where they get access to the main loan management functions and their personal information. You can register through trusted providers or simply upload a photo of your passport so the system recognises the data itself." },
            { type: "img", src: "mfo-08.png", w: 1241, h: 594, scroll: true },
            { type: "text", text_ru: "Процесс оформления начинается с калькулятора, где выбирается сумма и срок займа, виден график платежей при выборе тех или иных параметров.", text_en: "The application process starts with a calculator where the amount and term of the loan are chosen, and the payment schedule is visible as you change the parameters." },
            { type: "img", src: "mfo-09.png", w: 924, h: 594, scroll: true },
            { type: "text", text_ru: "Сразу после этого клиент видит основные условия: процентную ставку, дату возврата, может применить промокод.", text_en: "Right after that the customer sees the main terms: the interest rate, the return date, and can apply a promo code." },
            { type: "clip", src: "mfo-video.mp4" },
            { type: "text", text_ru: "Мы переработали блок допуслуг на этапе оформления. Они должны быть подключены по умолчанию — такова позиция бизнеса. Смогли упростить отказ от услуг до одного клика, сделать блок однозначным и понятным, чтобы у клиента не было ощущения, что ему что-то навязывают или намеренно скрывают.", text_en: "We reworked the additional services block at the application stage. It has to be enabled by default, which is the business’s position. We managed to make declining services a one-click action and to make the block unambiguous and clear, so the customer doesn’t feel that something is being imposed on them or deliberately hidden." },
            { type: "img", src: "mfo-10.png", w: 292, h: 595, phone: true },
            { type: "text", text_ru: "После отправки заявки система её какое-то время рассматривает. Если всё в порядке и заём одобрен, то деньги переводятся на банковскую карту, добавленную на этапе оформления,...", text_en: "After the application is submitted, the system reviews it for a while. If everything is fine and the loan is approved, the money is transferred to the bank card added during the application,..." },
            { type: "clip", src: "mfo-video2.mp4" },
            { type: "text", text_ru: "...а клиент попадает на главный экран, где есть вся инфа о займе, сроке погашения, графике платежей, виден объём допуслуг, история займов, доступны необходимые документы. С этого момента меняется основная задача пользователя: теперь ему важно не получить деньги, а контролировать задолженность и своевременно её погасить.", text_en: "...and the customer lands on the home screen, which has all the information about the loan, the repayment date and the payment schedule, shows the volume of additional services and the loan history, and gives access to the necessary documents. From this moment the user’s main task changes: now what matters is not getting the money but keeping track of the debt and repaying it on time." },
            { type: "img", src: "mfo-12.png", w: 292, h: 595, phone: true },
            { type: "text", text_ru: "Когда подходит срок погашения, система рассказывает, как продлить заём.", text_en: "When the repayment date approaches, the system explains how to extend the loan." },
            { type: "clip", src: "mfo-video3.mp4" },
            { type: "text", text_ru: "Заявка может долго рассматриваться, могут быть запрошены дополнительные документы перед выдачей, наконец, она может быть не одобрена. На этапе выдачи может подключаться сценарий долимитирования, после выдачи при неуплате или длительной просрочке долг клиента могут продать, а при своевременном погашении могут возникнуть ошибки при списании средств или подтверждении платежа, платёж может не пройти или поступить с задержкой.", text_en: "An application can be under review for a long time, additional documents may be requested before issuing, and finally it may be rejected. At the issuing stage a limit-increase scenario may kick in; after issuing, in case of non-payment or a long delay the customer’s debt may be sold, and with timely repayment there may be errors when charging funds or confirming a payment, or a payment may fail or arrive with a delay." },
            { type: "img", src: "mfo-13.png", w: 924, h: 594, scroll: true },
            { type: "text", text_ru: "На всё это предусмотрены отдельные экраны, состояния системы, тексты и уведомления, которые помогают пользователю понимать, что происходит с его заявкой или активным займом и какие действия ему доступны на каждом этапе.", text_en: "Separate screens, system states, texts and notifications are provided for all of this; they help the user understand what is happening with their application or active loan and which actions are available at each stage." },
            { type: "img", src: "mfo-14.png", w: 924, h: 594, scroll: true },
            { type: "text", text_ru: "В приложении множество сценариев со своими подсценариями, у которых, в свою очередь, есть свои микросценарии, и в рамках одного кейса показать всю проделанную работу довольно сложно. Поэтому можно заглянуть в [Фигму](https://www.figma.com/design/Xz7THXVnU997oJSI0FFGaV/WZ_mob_app--Zakhar-?node-id=0-1) и посмотреть кейс на [Бехансе](https://www.behance.net/gallery/249381715/Loan-Management-Platform).", text_en: "The app has many scenarios with their own sub-scenarios, which in turn have their own micro-scenarios, and it is quite hard to show all the work done within a single case study. So you can take a look at [Figma](https://www.figma.com/design/Xz7THXVnU997oJSI0FFGaV/WZ_mob_app--Zakhar-?node-id=0-1) and see the case on [Behance](https://www.behance.net/gallery/249381715/Loan-Management-Platform)." },
            { type: "text", text_ru: "Чтобы повысить вовлечённость за пределами основных сценариев, на главный экран добавили сториз, чтобы знакомить пользователей с возможностями сервиса, продвигать новые продукты и предложения, рассказывать о преимуществах, своевременно доносить важную информацию.", text_en: "To increase engagement beyond the main flows, we added stories to the home screen to introduce users to the service’s features, promote new products and offers, talk about the benefits and deliver important information in a timely way." },
            { type: "img", src: "mfo-15.png", w: 924, h: 594, scroll: true },
            { type: "text", text_ru: "Чтобы снизить нагрузку на саппорт, раздел поддержки начинается с FAQ. Если пользователь не находит нужную информацию, он может связаться с оператором и отправить файлы в чате.", text_en: "To reduce the load on support, the support section starts with an FAQ. If the user doesn’t find the information they need, they can contact an operator and send files in the chat." },
            { type: "img", src: "mfo-16.png", w: 608, h: 594 },
            { type: "text", text_ru: "Чат создали свой, чтобы не зависеть от ограничений стороннего сервиса.", text_en: "We built our own chat so as not to depend on the limitations of a third-party service." },
            { type: "img", src: "mfo-17.png", w: 1240, h: 594, scroll: true },
            { type: "text", text_ru: "Здесь же находится раздел обращений. Он нужен для решения спорных вопросов, которые требуют дополнительной проверки, участия других подразделений или предоставления документов. Запрос официально зафиксирован, статус отслеживается.", text_en: "The requests section is also here. It is needed for resolving disputes that require additional review, involvement of other departments or provision of documents. The request is officially recorded and its status is tracked." },
            { type: "img", src: "mfo-18.png", w: 1240, h: 594, scroll: true },
            { type: "text", text_ru: "В «Ещё» живут история займов, документы, акции, новости, контакты и настройки. Есть возможность оценить приложение, дать обратную связь.", text_en: "“More” holds the loan history, documents, promotions, news, contacts and settings. You can rate the app and leave feedback." },
            { type: "img", src: "mfo-19.png", w: 902, h: 581 },
            { type: "text", text_ru: "Также был разработан редизайн десктопной версии сервиса и адаптивная мобильная веб-версия: пересмотрели сетку и структуру страниц, обновили блоки и меню, типографику, цветовую палитру и набор иконок. Особое внимание уделили текстам и иерархии информации: важные действия и данные стали заметнее, а расположение элементов — логичнее. На данный момент макеты переданы в разработку.", text_en: "The desktop version of the service was also redesigned, along with the development of a responsive mobile web version. The layout grid and page structure were reconsidered, while interface components, menus, typography, the color palette, and the icon set were updated. Particular attention was paid to interface copy and information hierarchy: key actions and information became more prominent, and the arrangement of interface elements became more intuitive. The designs have now been handed over to the development team." },
            { type: "img", src: "mfo-20.png", w: 902, h: 560 },
            { type: "links", items: [
              { href: "https://www.behance.net/gallery/249381715/Loan-Management-Platform", icon: "behance", pre_ru: "Больше картинок на", pre_en: "More images on", text_ru: "Бехансе", text_en: "Behance" },
              { href: "https://www.figma.com/design/Xz7THXVnU997oJSI0FFGaV/WZ_mob_app--Zakhar-?node-id=0-1&t=xeK8e3JoxU0Z4dqs-1", icon: "figma", pre_ru: "Больше экранов в", pre_en: "More screens in", text_ru: "Фигме", text_en: "Figma" }
            ] },
            { type: "img", src: "mfo-21.png", w: 902, h: 554 }
          ]
        },
        {
          title_ru: "Результат", title_en: "Result",
          blocks: [
            { type: "text", text_ru: "Задача начиналась с обновления интерфейса, но переросла в пересмотр архитектуры всего продукта: от логики оформления займа до навигации, текстов и запуска единого визуального языка на вебе и в приложении.", text_en: "The task began as an interface update but grew into a rethink of the architecture of the whole product: from the loan application logic to navigation, copy and the launch of a unified visual language on the web and in the app." },
            { type: "nlist", items_ru: [
              "**Переработали ключевые разделы и сценарии приложения.** Обновили регистрацию и авторизацию, оформление займа, главный экран, профиль, платежи и продление, обращения, поддержку и раздел «Ещё». Проработали системные состояния: рассмотрение заявки, одобрение, отказ, подтверждение, другие нестандартные ситуации."
            ],
            items_en: [
              "**Reworked the key sections and flows of the app.** Updated registration and authorisation, loan application, the home screen, profile, payments and extension, requests and support, and the “More” section. Worked through system states: application under review, approval, rejection, confirmation and other edge cases."
            ] },
            { type: "clip", src: "mfo-video4.mp4" },
            { type: "nlist", start: 2, items_ru: [
              "**Пересмотрели структуру и навигацию приложения.** Вынесли ключевые действия (оформление, оплату и продление займа) в раздел «Мой заём», отдельно выделили «Профиль» и «Поддержку», а второстепенные настройки, документы и историю операций собрали в разделе «Ещё».",
              "**Пересмотрели tone of voice и избавились от канцеляризмов.** Упростили формулировки по всему приложению, заменили юридические термины на понятные условия, вывели на первый план сумму, дату платежа и статус заявки.",
              "**Разработали дополнительный инструмент взаимодействия с клиентами.** На главном экране появился канал коммуникации в формате сториз для публикации финансовых советов, новостей, акций и предложений партнёров. Также проработали раздел поддержки с FAQ, чатом с оператором и возможностью прикреплять файлы, а также систему официальных обращений с тематическими категориями и загрузкой документов.",
              "**Обновили визуальный язык продукта.** Пересмотрели типографику, цветовую схему, графику и иллюстрации, добавили новые тултипы, тосты, уведомления, модальные окна привели к единому стилю, собрали единый UI-кит и заложили основу для будущей дизайн-системы.",
              "**Расширили проект на другие платформы.** Параллельно с мобильным приложением разработали обновлённую десктопную версию личного кабинета и адаптивную мобильную веб-версию."
            ],
            items_en: [
              "**Rethought the app’s structure and navigation.** Moved the key actions (applying for, paying and extending a loan) into the “My loan” section, separated “Profile” and “Support”, and collected secondary settings, documents and operation history in the “More” section.",
              "**Reviewed the tone of voice and got rid of bureaucratic language.** Simplified wording across the app, replaced legal terms with plain conditions, and brought the amount, payment date and application status to the foreground.",
              "**Built additional tools for interacting with customers.** The home screen now has a communication channel in the form of stories for publishing financial tips, news, promotions and partner offers. We also designed a support section with an FAQ, an operator chat with the ability to attach files, and a system of official requests with thematic categories and document upload.",
              "**Updated the product’s visual language.** Reworked typography, the colour scheme, graphics and illustrations, added new tooltips, toasts and notifications, brought modal windows to a single style, assembled a unified UI kit and laid the foundation for a future design system.",
              "**Extended the project to other platforms.** In parallel with the mobile app, we developed an updated desktop version of the personal account and an adaptive mobile web version."
            ] },
            { type: "text", text_ru: "Через 2 месяца после релиза узнали результаты работы. Обновление навигации и запуск FAQ помогли пользователям чаще решать вопросы самостоятельно. На конверсию в повторный заём также влияли маркетинговые рассылки, акции в сториз и условия скоринга.", text_en: "Two months after the release we learned the results. The updated navigation and the FAQ launch helped users resolve issues on their own more often. Repeat-loan conversion was also affected by marketing mailings, promotions in stories and scoring conditions." },
            { type: "metrics", items: [
              { value: "+4%", label_ru: "Конверсия в повторный заём в приложении", label_en: "Repeat-loan conversion in the app", top_ru: "Конверсия в повторный\nзаём в приложении", top_en: "Repeat-loan conversion\nin the app", label_m_ru: "Конверсия в повторный заём", label_m_en: "Repeat-loan conversion" },
              { value: "7%", label_ru: "CTR сториз на главном экране", label_en: "Story CTR on the home screen", top_ru: "CTR сториз на\nглавном экране", top_en: "Story CTR on the\nhome screen" },
              { value: "−9%", label_ru: "Обращений в поддержку (на 1000 активных пользователей)", label_en: "Support requests (per 1,000 active users)", top_ru: "Обращений в поддержку\n(на 1000 активных\nпользователей)", top_en: "Support requests\n(per 1,000 active users)", label_m_ru: "Обращений в поддержку (на 1к клиентов)", label_m_en: "Support requests (per 1K clients)" }
            ] }
          ]
        }
      ],
    },

    {
      title_ru: "Создание сервиса автоматизированной проверки документов, Dbrain AntiFraud",
      title_en: "Building an automated document verification service, Dbrain AntiFraud",
      year: "2025", read_ru: "4 мин", read_en: "4 min",
      cover: "cover-docs.png",
      images: ["cover-docs.png"],
      sections: [
        {
          "title_ru": "Контекст",
          "title_en": "Context",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Dbrain разрабатывает решения на базе машинного обучения для распознавания и обработки документов в банках, страховых компаниях и МФО. Среди их продуктов – модуль AntiFraud, который выявляет подделки, несоответствия и признаки мошенничества в паспортах и ID.",
              "text_en": "Dbrain develops machine learning solutions for document recognition and processing in banks, insurance companies, and microfinance institutions. Its products include the AntiFraud module, which detects forgeries, inconsistencies, and signs of fraud in passports and identity documents."
            },
            {
              "type": "img",
              "src": "dbrain-01.jpg",
              "w": 902,
              "h": 502
            }
          ]
        },
        {
          "title_ru": "Проблема",
          "title_en": "Problem",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Каждый день финансовые компании сталкиваются с попытками обмана: чужими паспортами, фотошопом в датах, нечитаемыми фото. Алгоритм помогает находить такие вещи в разы быстрее человека, но оператору нужно не просто увидеть вердикт «Подделка», а понять, почему система так решила. А ещё интерфейс должен помогать быстро принимать решения и не превращаться в пульт управления самолётом.",
              "text_en": "Every day, financial companies face attempts at fraud: other people’s passports, Photoshopped dates, unreadable photos. The algorithm helps find things like this several times faster than a human can, but the operator doesn’t just need to see the verdict “Forgery”, they need to understand why the system decided so. On top of that, the interface should help make decisions quickly and not turn into an aircraft control panel."
            }
          ]
        },
        {
          "title_ru": "Задача",
          "title_en": "Challenge",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Спроектировать MVP интерфейса модуля AntiFraud, где человек и модель работают в связке. Сложность была в поиске баланса, ведь интерфейс должен быть быстрым и простым для потоковой работы, и при этом давать оператору контекст для осознанного решения. Работали в паре с продакт-менеджером.",
              "text_en": "Design an MVP interface for the AntiFraud module, where a human and a model work together. The challenge was finding a balance: the interface had to be fast and simple for high-volume work, while still giving the operator the context to make an informed decision. I worked in a pair with a product manager."
            }
          ]
        },
        {
          "title_ru": "Как всё устроено",
          "title_en": "How it works",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Так как документы загружают помногу раз в день, мы сделали загрузку и распознавание в один шаг: файл можно выбрать в проводнике, перетащить мышкой или вставить из буфера. Оператору не нужно следить за техническими этапами, он сразу видит документ и живой прогресс проверки. Как только анализ закончен, интерфейс сам открывает результат.",
              "text_en": "Since documents are uploaded many times a day, we made upload and recognition a single step: a file can be picked in the file explorer, dragged with the mouse or pasted from the clipboard. The operator doesn’t have to follow technical stages, they immediately see the document and the live progress of the check. As soon as the analysis is finished, the interface opens the result by itself."
            },
            {
              "type": "video",
              "id": "1059333195"
            },
            {
              "type": "text",
              "text_ru": "Экран поделён на две части: слева — скан документа с зумом, справа — панель с выводами системы. Вся информация работает по принципу «от общего к частному». Сначала оператор видит главный статус, а если есть вопросы, то раскрывает нужные блоки и идёт смотреть детали.",
              "text_en": "The screen is split into two parts: on the left, the document scan with zoom, on the right, a panel with the system’s findings. All information follows the “from general to specific” principle. First the operator sees the main status, and if they have questions, they expand the blocks they need and go look at the details."
            },
            {
              "type": "text",
              "text_ru": "Всего у сервиса восемь критериев, которые мы разбили на две группы: нейросетевые (тип документа, качество и источник фото, признаки фотошопа) и алгоритмические (метаданные файла, согласованность данных и проверка подлинности). Каждый критерий можно раскрыть, а взгляд сам цепляется за проблемные места за счёт цветовой индикации.",
              "text_en": "In total, the service has eight criteria, which we split into two groups: neural network checks (document type, photo quality and source, signs of Photoshop) and algorithmic checks (file metadata, data consistency and authenticity verification). Each criterion can be expanded, and the eye is drawn to problem areas by itself thanks to colour coding."
            },
            {"type": "img", "src": "dbrain-02.jpg", "w": 902, "h": 564},
            {
              "type": "text",
              "text_ru": "Важно было разделить реальное мошенничество и ситуации, когда алгоритму просто не хватило данных (фото размыто), поэтому проработали пять статусов: документ подлинный, есть сомнения, обнаружена подделка, плохое качество (проверка невозможна), неподходящий документ. Если система находит проблему, вверху появляется саммари, сразу понятно, на что смотреть.",
              "text_en": "It was important to separate real fraud from situations where the algorithm simply didn’t have enough data (the photo is blurry), so we designed five statuses: the document is genuine, there are doubts, a forgery was detected, poor quality (verification is impossible), unsuitable document. If the system finds a problem, a summary appears at the top, so it’s immediately clear what to look at."
            },
            {
              "type": "text",
              "text_ru": "Если модель заметила цифровое вмешательство, оператор может подсветить подозрительную зону прямо на скане, приблизить её и оценить глазами.",
              "text_en": "If the model notices digital tampering, the operator can highlight the suspicious area right on the scan, zoom in and judge it by eye."
            },
            {
              "type": "video",
              "id": "1059333220"
            },
            {
              "type": "text",
              "text_ru": "Добавили контекстные подсказки рядом с критериями, которые простым языком говорят, что именно нашла система и как отработала проверка.",
              "text_en": "We added contextual tooltips next to the criteria that say in plain language what exactly the system found and how the check worked."
            },
            {
              "type": "video",
              "id": "1059333250"
            },
            {
              "type": "text",
              "text_ru": "Не всегда нужно сокращать путь пользователя. На этапе загрузки мы убрали лишние клики, а вот на этапе вердикта намеренно добавили лёгкое «трение». Кнопки «Подтвердить» и «Отклонить» стоят в самом конце списка критериев — это подталкивает оператора пробежаться глазами по фактам, прежде чем нажать на кнопку. После вердикта система фиксирует результат и сразу возвращает к загрузке следующего документа.",
              "text_en": "The user’s path doesn’t always need to be shortened. At the upload stage we removed unnecessary clicks, but at the verdict stage we deliberately added a little “friction”. The “Confirm” and “Reject” buttons are at the very end of the list of criteria, which nudges the operator to run their eyes over the facts before pressing a button. After the verdict, the system records the result and immediately returns to uploading the next document."
            },
            {
              "type": "text",
              "text_ru": "Параметров много, поэтому решили сделать онбординг при первой проверке документа. Интерфейс подсвечивает нужные блоки на экране и по шагам объясняет, куда смотреть.",
              "text_en": "There are many parameters, so we decided to add onboarding for the first document check. The interface highlights the right blocks on the screen and explains step by step where to look."
            },
            {
              "type": "video",
              "id": "1059333268"
            },
            {
              "type": "links",
              "items": [
                {
                  "href": "https://www.behance.net/gallery/219929249/Passport-Recognition-Service-Interface",
                  "icon": "behance",
                  "pre_ru": "Кейс на",
                  "pre_en": "Case study on",
                  "text_ru": "Бехансе",
                  "text_en": "Behance"
                }
              ]
            }
          ]
        },
        {
          "title_ru": "Результат",
          "title_en": "Result",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Получился понятный рабочий инструмент, который переводит выводы алгоритма на человеческий язык и помогает операторам работать быстрее.",
              "text_en": "We ended up with a clear working tool that translates the complex findings of the algorithm into human language and helps operators work faster."
            },
            {
              "type": "nlist",
              "items_ru": [
                "Спроектировал весь путь от загрузки скана до финального вердикта.",
                "Проработал логику статусов, визуализацию ошибок на документе и систему подсказок.",
                "Сделал онбординг, чтобы сотрудники быстрее вливались в работу.",
                "Передал в разработку, а логика интерфейса заложила фундамент для дальнейшего развития модуля.",
                "Собрал презентацию для команды продаж, чтобы сейлзы использовали этот проект на встречах с потенциальными клиентами."
              ],
              "items_en": [
                "Designed the whole journey from uploading a scan to the final verdict.",
                "Worked out the status logic, the visualisation of errors on the document and the tooltip system.",
                "Built onboarding so that employees get up to speed faster.",
                "Handed it over to development, and the interface logic laid the foundation for the module’s further development.",
                "Put together a presentation for the sales team so that salespeople could use this project in meetings with potential clients."
              ],
              "plain": true
            }
          ]
        }
      ],
    },

    {
      title_ru: "Редизайн страницы платежей для юридических лиц, Райффайзен Банк",
      title_en: "Payments page redesign for business clients, Raiffeisen Bank",
      year: "2024", read_ru: "9 мин", read_en: "9 min",
      cover: "cover-payments.jpg",
      images: ["cover-payments.jpg"],
      sections: [
        {
          "title_ru": "Контекст",
          "title_en": "Context",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Страница платежей — это главный рабочий инструмент, куда заходят предприниматели, бухгалтеры и представители компаний каждый день, чтобы управлять счетами, отправлять деньги и следить за операциями.",
              "text_en": "The payments page is the main working tool that entrepreneurs, accountants and company representatives open every day to manage accounts, send money and keep track of operations."
            }
          ]
        },
        {
          "title_ru": "Проблема",
          "title_en": "Problem",
          "blocks": [
            {
              "type": "text",
              "text_ru": "На странице не хватало инструментов для повседневной работы с платежами. Поиск нужной операции, фильтрация и повторные переводы или отсутствовали вовсе, или требовали лишних действий и отнимали много времени.",
              "text_en": "The page lacked tools for everyday work with payments. Finding a specific operation, filtering and repeating transfers were either missing altogether or required extra steps and took a lot of time."
            },
            {
              "type": "img",
              "src": "raif-01.jpg",
              "w": 902,
              "h": 477
            }
          ]
        },
        {
          "title_ru": "Цель",
          "title_en": "Goal",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Надо было навести порядок в структуре страницы, ускорить ежедневные сценарии и сделать работу с таблицей комфортной, но при этом сохранить привычный визуальный язык банка.",
              "text_en": "The goal was to bring order to the page structure, speed up everyday scenarios and make working with the table comfortable, while keeping the bank’s familiar visual language."
            }
          ]
        },
        {
          "title_ru": "Процесс",
          "title_en": "Process",
          "blocks": [
            {
              "type": "text",
              "text_ru": "**Аудит старого интерфейса**\nСначала я разобрал текущую страницу сервиса и понял, что в ней:",
              "text_en": "**Auditing the old interface**\nFirst, I went through the current page of the service and found that it had:"
            },
            {
              "type": "list",
              "items_ru": [
                "перегруженный сайд-бар",
                "нет строки поиска",
                "неудобные фильтры",
                "много лишнего в таблице платежей",
                "непонятно, какое действие главное",
                "нет шаблонов для повторяющихся платежей",
                "слабая визуальная иерархия, взгляд не цепляется за важное"
              ],
              "items_en": [
                "an overloaded sidebar",
                "no search bar",
                "inconvenient filters",
                "too much clutter in the payments table",
                "no clear main action",
                "no templates for recurring payments",
                "a weak visual hierarchy, so the eye doesn’t catch what matters"
              ]
            },
            {
              "type": "img",
              "src": "raif-02.png",
              "w": 902,
              "h": 324
            },
            {
              "type": "text",
              "text_ru": "**Изучение отзывов**\nЧтобы не опираться только на свой взгляд, я прочитал реальные отзывы пользователей. Это подсветило проблемы, которые не видны при простом аудите: люди жаловались на сложный поиск, непонятные тексты ошибок и отсутствие подсказок, необходимость каждый раз заново вбивать реквизиты.",
              "text_en": "**Studying user reviews**\nTo avoid relying only on my own view, I read real user reviews. They highlighted problems that a simple audit doesn’t reveal: people complained about hard-to-use search, unclear error messages and the lack of hints, and about having to re-enter bank details every time."
            },
            {
              "type": "img",
              "src": "raif-03.png",
              "w": 902,
              "h": 280
            },
            {
              "type": "text",
              "text_ru": "**Конкурентный анализ**\nЯ посмотрел, как те же задачи решают Альфа-банк, Т-банк, МТС Бизнес, Сбербанк, БСПБ, Точка, Kaspi. В фокусе были таблицы, фильтры, поиск, повторные платежи и то, как быстро можно увидеть остаток по счетам. Самые удачные паттерны я взял в основу гипотез.",
              "text_en": "**Competitor analysis**\nI looked at how the same tasks are solved by Alfa-Bank, T-Bank, MTS Business, Sberbank, BSPB, Tochka and Kaspi. I focused on tables, filters, search, repeat payments and how quickly you can see the account balance. The most successful patterns became the basis of my hypotheses."
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "img",
                  "src": "raif-05.png",
                  "w": 902,
                  "h": 309
                }
              ]
            },
            {
              "type": "text",
              "text_ru": "**Интервью и портрет пользователя**\nЯ выделил две главные роли, которые работают с одним и тем же экраном, но приходят туда за разным: собственник бизнеса, которому важно быстро оценить движение денег, и бухгалтер, который работает в потоке — платежи, документы, повторяющиеся операции.\n\nЯ провёл 4 интервью (2 бухгалтера и 2 ИП, все пользуются разными банками) и собрал потребности обеих групп в формате job stories («*Когда пользуюсь интернет-банком, хочу выставлять необходимые фильтры для платежей, чтобы не тратить время на поиск и сортировку*», «*Когда перевожу деньги, хочу вводить минимум данных, чтобы случайно не ошибиться и не тратить время на ввод*»).",
              "text_en": "**Interviews and user portrait**\nI identified two main roles that work with the same screen but come to it for different reasons: a business owner who needs to quickly assess the movement of money, and an accountant who works in a flow of payments, documents and recurring operations.\n\nI conducted 4 interviews (2 accountants and 2 sole proprietors, all using different banks) and captured the needs of both groups as job stories (“*When I use internet banking, I want to set the filters I need for payments, so that I don’t waste time on searching and sorting*”, “*When I transfer money, I want to enter as little data as possible, so that I don’t make a mistake or waste time on input*”)."
            },
            {
              "type": "img",
              "src": "raif-06.png",
              "w": 902,
              "h": 483
            },
            {
              "type": "text",
              "text_ru": "**Ключевые выводы после общения:**",
              "text_en": "**Key takeaways from the conversations:**"
            },
            {
              "type": "list",
              "items_ru": [
                "*Скорость важнее визуальной эффектности.* В B2B-инструменте на первом месте всегда то, насколько быстро человек решает свои ежедневные задачи.",
                "*Разные цели — разные сценарии.* Собственнику важно быстро оценить состояние бизнеса и движение денег, а бухгалтеру — комфортно работать с большим количеством платежей и документов.",
                "*Таблица — главный экран.* Навигация и второстепенные элементы не должны съедать полезное пространство, где люди проводят бо́льшую часть времени.",
                "*Повторы надо ускорять.* Шаблоны и быстрый доступ к прошлым операциям спасают от ручного ввода одних и тех же данных.",
                "*Не ломаем привычки.* Любые перестановки в меню и функциях важно проверять на живых людях, чтобы редизайн помогал, а не заставлял переучиваться."
              ],
              "items_en": [
                "*Speed matters more than visual appeal.* In a B2B tool, what comes first is always how quickly a person gets their daily tasks done.",
                "*Different goals, different scenarios.* An owner needs to quickly assess the state of the business and the movement of money, while an accountant needs to work comfortably with a large number of payments and documents.",
                "*The table is the main screen.* Navigation and secondary elements shouldn’t eat up the useful space where people spend most of their time.",
                "*Repeats need to be faster.* Templates and quick access to past operations save people from entering the same data by hand again and again.",
                "*Don’t break habits.* Any rearrangement of the menu and functions should be tested with real people, so that the redesign helps rather than forces them to relearn."
              ]
            },
            {
              "type": "text",
              "text_ru": "**Гипотезы**\nЯ решил сфокусироваться на том, чтобы добавить быстрый поиск и сводку по счёту, очистить таблицу от технического шума и вынести шаблоны на главный экран.",
              "text_en": "**Hypotheses**\nI decided to focus on adding quick search and an account summary, clearing the table of technical noise and bringing templates to the main screen."
            },
            {
              "type": "box",
              "paras_ru": [
                "**1. Быстрый поиск и табы над таблицей ускорят навигацию.** Если добавить поисковую строку по контрагентам и суммам, а сами операции разделить на понятные вкладки (входящие, исходящие, черновики), пользователям не придётся собирать сложные фильтры ради базового поиска нужной платёжки.",
                "**2. Сводка по балансу, доходам и расходам поможет контролировать деньги на одном экране.** Если вывести остаток на счёте и движение средств прямо над таблицей платежей, собственники и бухгалтеры смогут сразу оценивать финансовую картину перед отправкой денег, не переключаясь в раздел выписок.",
                "**3. Фокус на 4 главных параметрах ускорит сканирование таблицы.** Если убрать из таблицы технические столбцы (номер поручения, 20-значный счёт, точное время изменения) и оставить только дату, контрагента с назначением платежа, статус и сумму, пользователи смогут находить нужную операцию беглым взглядом, не проваливаясь внутрь каждой платёжки.",
                "**4. Шаблоны упростят совершение повторяющихся платежей.** Если вынести шаблоны в отдельный таб прямо над таблицей и добавить быстрое создание шаблона на основной экран, пользователям будет проще отправлять повторяющиеся платежи (аренда, налоги, постоянные подрядчики) без риска ошибиться в цифрах."
              ],
              "paras_en": [
                "**1. Quick search and tabs above the table will speed up navigation.** If I add a search bar for counterparties and amounts and split operations into clear tabs (incoming, outgoing, drafts), users won’t have to build complex filters just to find the payment they need.",
                "**2. A summary of balance, income and expenses will help control money on one screen.** If I show the account balance and the movement of funds right above the payments table, owners and accountants can assess the financial picture before sending money, without switching to the statements section.",
                "**3. Focusing on 4 key parameters will speed up scanning the table.** If I remove technical columns from the table (order number, 20-digit account, exact time of change) and leave only the date, the counterparty with the payment purpose, the status and the amount, users will be able to find the right operation at a glance, without diving into each payment.",
                "**4. Templates will make recurring payments easier.** If I move templates into a separate tab right above the table and add quick template creation to the main screen, it will be easier for users to send recurring payments (rent, taxes, regular contractors) without the risk of mistyping the numbers."
              ]
            },
            {
              "type": "text",
              "text_ru": "**Проектирование интерфейса и юзабилити-тестирование**\nЯ собрал интерактивный прототип и проверил его на 4 респондентах: найти черновики, шаблоны и выполненные платежи, создать новую операцию, скачать платёжку, отфильтровать операции по дате.",
              "text_en": "**Interface design and usability testing**\nI built an interactive prototype and tested it with 4 respondents. Tasks: find drafts, templates and completed payments, create a new operation, download a payment, filter operations by date."
            },
            {
              "type": "img",
              "src": "raif-07.png",
              "w": 902,
              "h": 913
            },
            {
              "type": "text",
              "text_ru": "Тестирование показало, что базовая навигация работает хорошо, к примеру, раздел «Черновики» все четверо нашли быстро. Но при этом всплыли неочевидные проблемы:",
              "text_en": "Testing showed that basic navigation works well: for example, all four respondents found the “Drafts” section quickly. But some non-obvious problems came up:"
            },
            {
              "type": "list",
              "items_ru": [
                "**Сортировка вместо фильтра.** В задаче «Выбрать только выполненные платежи» респонденты шли в столбец «Статус» и удивлялись, что это не фильтр, а циклическая сортировка — приходилось кликать по несколько раз, чтобы нужные строки поднялись наверх.",
                "**«Повторить платёж» важнее шаблонов.** Подтвердилось, что собственникам бизнеса и бухгалтерам нужны разные сценарии: первые почти не пользуются шаблонами и просят кнопку «Повторить платёж», чтобы просто поменять сумму, а вторые привыкли к шаблонам.",
                "**Непонятный период в шапке.** Блок «Общее состояние счёта» вызвал вопросы: из него не было понятно, за какой именно период показаны поступления и расходы, и как посмотреть данные за другой месяц.",
                "**Фильтрация по датам.** При попытке выбрать период почти все сначала кликали на заголовок столбца «Дата» в таблице, а не на иконку календаря."
              ],
              "items_en": [
                "**Sorting instead of a filter.** In the task “Select only completed payments”, respondents went to the “Status” column and were surprised that it was not a filter but a cyclic sort: they had to click several times before the rows they needed rose to the top.",
                "**“Repeat payment” matters more than templates.** It was confirmed that business owners and accountants need different scenarios: the former rarely use templates and ask for a “Repeat payment” button to simply change the amount, while the latter are used to templates.",
                "**Unclear period in the header.** The “Account overview” block raised questions: it wasn’t clear for which period the income and expenses were shown, or how to see data for another month.",
                "**Filtering by date.** When trying to choose a period, almost everyone first clicked the “Date” column header in the table rather than the calendar icon."
              ]
            }
          ]
        },
        {
          "title_ru": "Результат",
          "title_en": "Result",
          "blocks": [
            {
              "type": "stack",
              "cls": "res",
              "items": [
                {
                  "type": "img",
                  "src": "raif-13.jpg",
                  "w": 902,
                  "h": 508
                },
                {
                  "type": "text",
                  "text_ru": "На основе фидбека я пересобрал проблемные места. Действия в строках привязаны к статусу: для выполненных платежей доступны «Повторить» и «Скачать», для черновиков — редактирование и удаление, а для отклонённых — «Повторить» и информация от банка.",
                  "text_en": "Based on the feedback, I reworked the problem areas. Row actions are tied to the status: completed payments offer “Repeat” and “Download”, drafts offer editing and deletion, and rejected payments offer “Repeat” and the bank’s message."
                }
              ]
            },
            {
              "type": "stack",
              "cls": "res",
              "items": [
                {
                  "type": "img",
                  "src": "raif-14.jpg",
                  "w": 902,
                  "h": 508
                },
                {
                  "type": "text",
                  "text_ru": "При фильтрации по статусу список сжимается до исполненных операций, а счётчик внизу сразу показывает объём выборки. Пользователь видит только выбранные платежи и может выгрузить или повторить нужный.",
                  "text_en": "When filtering by status, the list narrows down to completed operations, and the counter at the bottom immediately shows the size of the selection. The user sees only the chosen payments and can export or repeat the one they need."
                }
              ]
            },
            {
              "type": "stack",
              "cls": "res",
              "items": [
                {
                  "type": "img",
                  "src": "raif-15.jpg",
                  "w": 902,
                  "h": 508
                },
                {
                  "type": "text",
                  "text_ru": "Календарь объединяет быстрые пресеты и ручной ввод, задаёт период выписки и синхронно обновляет экран: фильтрует строки и пагинацию в таблице, а в верхнем блоке пересчитывает поступления и расходы.",
                  "text_en": "The calendar combines quick presets and manual input, sets the statement period and updates the screen in sync: it filters the rows and pagination in the table and recalculates income and expenses in the top block."
                }
              ]
            },
            {
              "type": "stack",
              "cls": "res",
              "items": [
                {
                  "type": "img",
                  "src": "raif-16.jpg",
                  "w": 902,
                  "h": 508
                },
                {
                  "type": "text",
                  "text_ru": "Панель создания платежа открывается сбоку поверх таблицы. Счёт списания, НДС, срочность и очерёдность собраны в одном сценарии, чтобы платёж можно было сразу отправить на подпись.",
                  "text_en": "The payment creation panel opens from the side over the table. The debit account, VAT, urgency and priority are gathered in a single scenario, so that a payment can be sent for signing right away."
                }
              ]
            },
            {
              "type": "stack",
              "cls": "res",
              "items": [
                {
                  "type": "img",
                  "src": "raif-17.jpg",
                  "w": 902,
                  "h": 508
                },
                {
                  "type": "text",
                  "text_ru": "Панель создания шаблона имеет тот же паттерн.",
                  "text_en": "The template creation panel follows the same pattern."
                }
              ]
            },
            {
              "type": "stack",
              "cls": "res",
              "items": [
                {
                  "type": "img",
                  "src": "raif-18.jpg",
                  "w": 902,
                  "h": 506
                },
                {
                  "type": "text",
                  "text_ru": "Клик по строке открывает платёжное поручение с реквизитами, суммой, статусом и историей проводки. Действия вроде подписи, скачивания, печати или отклонения находятся рядом с документом.",
                  "text_en": "Clicking a row opens the payment order with its details, amount, status and processing history. Actions such as signing, downloading, printing or rejecting are right next to the document."
                }
              ]
            },
            { "type": "hr" },
            {
              "type": "text",
              "text_ru": "Работа над одной страницей потребовала пересмотреть логику управления платежами. Исследование показало, насколько по-разному предприниматели и бухгалтеры используют один и тот же инструмент, а тестирование помогло выявить расхождения между моими гипотезами и реальным поведением.\n\nВ результате я превратил таблицу в полноценное рабочее пространство, которое объединяет несколько разных функций, а ещё расширил функциональность страницы, сохранив высокую плотность данных и привычные сценарии работы.\n\nКлючевым результатом стало то, что теперь можно пройти весь путь от оценки состояния счёта до отправки платежа и контроля его исполнения, не покидая одной страницы.",
              "text_en": "Redesigning a single page required rethinking the entire payment management experience. Research revealed how differently business owners and accountants use the same tool, while usability testing helped identify gaps between my hypotheses and actual user behavior.\n\nAs a result, I transformed a table into a fully functional workspace that brings together multiple features. I also expanded the page’s functionality while maintaining high data density and familiar workflows.\n\nThe key outcome is that users can now complete the entire journey — from reviewing their account status to submitting a payment and tracking its execution — without leaving a single page."
            }
          ]
        }
      ],
    },

  ],
};
