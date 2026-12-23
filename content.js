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
            { type: "text", text_ru: "«Заполним данные за вас» — одной фразой формулируем ценность для клиента, хотя при этом мы получаем его документы. Сами всё распознаём, надо только проверить. Поля редактируемые. Гражданам даём возможность заполнить данные вручную и пропустить добавление фото. Нерезидентам не даём (нам всё равно нужен их паспорт или ID).", text_en: "“We’ll fill in the data for you” is how we phrase the value for the customer, even though we are receiving their documents. We recognise everything ourselves, they only need to check it. The fields are editable. Citizens can fill in the data manually and skip adding a photo. Non-residents can’t (we need their passport or ID anyway)." },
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
      title_ru: "Редизайн мобильного приложения и личного кабинета веб-версии сервиса онлайн-кредитования",
      title_en: "Redesign of the mobile app and web customer account of an online lending service",
      year: "2026",
      cover: "cover-mfo.png",
      images: ["case-mfo.jpg"],
      sections: [
        {
          title_ru: "Контекст", title_en: "Context",
          blocks: [
            { type: "text", text_ru: "ВебЗайм — финтех-сервис онлайн-кредитования, работающий на рынке более 10 лет. Компания обслуживает около 4 млн активных клиентов, среди которых жители крупных городов России и граждане стран СНГ.", text_en: "WebZaim is a fintech online lending service that has been on the market for more than 10 years. The company serves about 4 million active customers, including residents of Russia’s major cities and citizens of CIS countries." },
            { type: "text", text_ru: "Мобильное приложение — основной канал взаимодействия клиентов с сервисом. Через него пользователи оформляют и погашают займы, управляют платежами, продлевают срок займа, работают с персональными данными.", text_en: "The mobile app is the main channel through which customers interact with the service. Through it, users apply for and repay loans, manage payments, extend loan terms and work with their personal data." },
            { type: "img", src: "mfo-01.png", w: 899, h: 528, src_m: "mfo-01m.png", dim_m: [760, 1551] }
          ]
        },
        {
          title_ru: "Проблема", title_en: "Problem", nohr: true,
          blocks: [
            { type: "text", text_ru: "Приложение вышло на рынок 8 лет назад и требовало комплексного пересмотра. Сценарии были перегружены действиями и сложными формулировками, отдельные процессы требовали упрощения, а функциональность приложения — расширения.", text_en: "The app launched 8 years ago and needed a comprehensive rethink. Its flows were overloaded with actions and complicated wording, some processes needed simplifying, and the functionality needed to be extended." },
            { type: "text", text_ru: "Надо было пересмотреть логику взаимодействия с продуктом: оптимизировать сценарии, упростить коммуникацию с пользователем, сделать интерфейс более последовательным и интуитивно понятным.", text_en: "We had to rethink how people interact with the product: optimise the flows, simplify communication with the user and make the interface more consistent and intuitive." }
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
              "обновить визуальный стиль приложения, включая иллюстрации и 3D-графику"
            ],
            items_en: [
              "rework the main flows, both visually and logically",
              "make the app feel more “human” and rewrite most of the interface copy",
              "add a support chat and sections for requests, promotions and partners",
              "implement loan extension and create an additional marketing communication channel with customers",
              "update the app’s visual style, including illustrations and 3D graphics"
            ] }
          ]
        },
        {
          title_ru: "Процесс", title_en: "Process",
          blocks: [
            { type: "text", text_ru: "Анализ конкурентов особой пользы не принёс, интерфейс — не сильная сторона в этой нише, плюс зарегистрироваться это ещё полбеды, а вот брать по-настоящему заём на себя не хотелось. Пошли в отдел саппорта, немного покопали в аналитику, выяснили, что юзеры спотыкаются на сценарии регистрации, не понимают условий продления, часто пишут в поддержку по общим вопросам, которые мог бы закрывать faq. При этом чат работал на базе стороннего провайдера, а сам процесс взаимодействия с поддержкой был недостаточно прозрачным.", text_en: "Competitor analysis wasn’t very useful: interface is not a strong suit in this niche, and besides, registering is only half the battle, while none of us wanted to take out a real loan. We went to the support team and dug a little into the analytics, and found that users stumble on the registration flow, don’t understand the extension terms and often write to support with general questions that an FAQ could handle. On top of that, the chat ran on a third-party provider, and the support process itself was not transparent enough." },
            { type: "text", text_ru: "Провели аудит и про себя отметили, что нет онбординга и единого визуального стиля, зато есть непрозрачный сценарий добавления способа получения денег, а также множество неучтённых корнер-кейсов: не были предусмотрены состояния, в которых заявка на заём отклонена, находится на рассмотрении или ожидает подтверждения, отсутствовал ряд технических экранов, не было консистентности в отображении модальных окон.", text_en: "We ran an audit and noted to ourselves that there was no onboarding and no unified visual style, but there was an opaque flow for adding a payout method, along with many unaccounted corner cases: states where a loan application is rejected, under review or awaiting confirmation were not covered, a number of technical screens were missing, and modal windows were displayed inconsistently." },
            { type: "img", src: "mfo-02.png", w: 902, h: 492 },
            { type: "text", text_ru: "Дальше превратили наблюдения в гипотезы и job stories, причём специально искали конфликт, а не гладкие сценарии. Например: «когда заём оформлен, а деньги приходят не сразу, хочу понимать, сколько ждать, чтобы не писать в поддержку». Или: «когда в заявке поменялись условия, хочу быстро понять, что изменилось и почему».", text_en: "Then we turned the observations into hypotheses and job stories, deliberately looking for conflict rather than smooth flows. For example: “When the loan is approved but the money doesn’t arrive right away, I want to know how long to wait so I don’t have to write to support.” Or: “When the terms of my application have changed, I want to quickly understand what changed and why.”" },
            { type: "img", src: "mfo-03.png", w: 902, h: 505 },
            { type: "text", text_ru: "Гипотезы касались дополнительных услуг (включённые по умолчанию кнопки «Добавлено» воспринимаются как манипуляция и обрывают оформление), непонятных формулировок и непрозрачных платежей после выдачи.", text_en: "The hypotheses concerned additional services (pre-selected “Added” buttons are perceived as manipulation and make people abandon the application), unclear wording and opaque payments after the loan is issued." },
            { type: "img", src: "mfo-04.png", w: 902, h: 472 },
            { type: "text", text_ru: "Показали процесс оформления четырём респондентам, собрали их реакции и сгруппировали в четыре темы: непонятность, недоверие, высокое усилие и срочность. Главный вывод: отказ чаще всего происходит не из-за условий займа, а из-за ощущения, что интерфейс что-то скрывает. Больше всего барьеров сосредоточено вокруг доверия: навязанные услуги, неочевидные галочки и непрозрачная переплата.", text_en: "We showed the application process to four respondents, collected their reactions and grouped them into four themes: confusion, distrust, high effort and urgency. The main conclusion: people most often drop off not because of the loan terms but because of the feeling that the interface is hiding something. Most of the barriers are around trust: imposed services, hard-to-notice checkboxes and an opaque overpayment." },
            { type: "img", src: "mfo-05.png", w: 902, h: 415 },
            { type: "text", text_ru: "По двум историям нарисовали scenario map и развернули её в CJM: действия, эмоции, барьеры, точки контакта, бизнес-метрики шага и точки роста. На карте сошлись два критических момента. Первый — финальный экран с допуслугами и итоговыми условиями: человек думает «где подвох» и уходит к конкурентам, не начав процесс оформления. Второй — личный кабинет после выдачи, где неочевидны даты и суммы платежей.", text_en: "From two stories we drew a scenario map and expanded it into a CJM: actions, emotions, barriers, touchpoints, step business metrics and growth opportunities. Two critical moments came out on the map. The first is the final screen with additional services and the final terms: the person thinks “where’s the catch” and goes to competitors without starting the application. The second is the personal account after the loan is issued, where payment dates and amounts are not obvious." },
            { type: "img", src: "mfo-06.png", w: 902, h: 595 },
            { type: "text", text_ru: "Из этого получились приоритеты редизайна: прозрачный выбор допуслуг и итоговая сумма, полный набор состояний заявки, онбординг и сторис, чат с FAQ и раздел обращений внутри приложения, переработанные способы получения и оплаты, сценарии продления, просрочки и цессии.", text_en: "This gave us the redesign priorities: a transparent choice of additional services and the final amount, a complete set of application states, onboarding and stories, a chat with an FAQ and a requests section inside the app, reworked payout and payment methods, and flows for extension, overdue payments and debt assignment." },
            { type: "img", src: "mfo-07.png", w: 902, h: 476 },
            { type: "text", text_ru: "Основной сценарий — взятие денег и последующее погашение. Всё начинается с авторизации/регистрации, после чего клиент попадает на главный экран, откуда получает доступ к основным функциям управления займом и личной информации. Можно зарегистрироваться через проверенных провайдеров или просто загрузить фотографию паспорта, чтобы система сама распознала данные.", text_en: "The main scenario is taking the money and repaying it later. It all starts with authorisation / registration, after which the customer lands on the home screen, from where they get access to the main loan management functions and their personal information. You can register through trusted providers or simply upload a photo of your passport so the system recognises the data itself." },
            { type: "img", src: "mfo-08.png", w: 1241, h: 594, scroll: true },
            { type: "text", text_ru: "Процесс оформления начинается с калькулятора, где выбирается сумма и срок займа, виден график платежей при выборе тех или иных параметров. Сразу после этого клиент видит основные условия: процентную ставку, дату возврата, может применить промокод.", text_en: "The application process starts with a calculator where the amount and term of the loan are chosen, and the payment schedule is visible as you change the parameters. Right after that the customer sees the main terms: the interest rate, the return date, and can apply a promo code." },
            { type: "img", src: "mfo-09.png", w: 924, h: 594, scroll: true },
            { type: "video", id: "1203273072" },
            { type: "text", text_ru: "Мы переработали блоки допуслуг на этапе оформления. Они должны быть подключены по умолчанию — такова позиция бизнеса. Нам удалось упростить отказ от услуг до одного клика, сделать кнопку однозначной и понятной, чтобы у клиента не было ощущения, что ему что-то навязывают или намеренно скрывают.", text_en: "We reworked the additional services blocks at the application stage. They have to be enabled by default, which is the business’s position. We managed to make declining services a one-click action and to make the button unambiguous and clear, so the customer doesn’t feel that something is being imposed on them or deliberately hidden." },
            { type: "img", src: "mfo-10.png", w: 292, h: 595, phone: true },
            { type: "stack", items: [
              { type: "text", text_ru: "После отправки заявки система её какое-то время рассматривает.", text_en: "After the application is submitted, the system reviews it for a while." },
              { type: "img", src: "mfo-11.png", w: 310, h: 97, bleed: [24, 16, 32] },
              { type: "text", text_ru: "Если всё в порядке и заём одобрен, то деньги переводятся на банковскую карту, добавленную на этапе оформления,...", text_en: "If everything is fine and the loan is approved, the money is transferred to the bank card added during the application,..." }
            ] },
            { type: "video", id: "1203274276" },
            { type: "text", text_ru: "...а клиент попадает на главный экран, где есть вся инфа о займе, сроке погашения, графике платежей, виден объём допуслуг, история займов, доступны необходимые документы. С этого момента меняется основная задача пользователя: теперь ему важно не получить деньги, а контролировать задолженность и своевременно её погасить.", text_en: "...and the customer lands on the home screen, which has all the information about the loan, the repayment date and the payment schedule, shows the volume of additional services and the loan history, and gives access to the necessary documents. From this moment the user’s main task changes: now what matters is not getting the money but keeping track of the debt and repaying it on time." },
            { type: "img", src: "mfo-12.png", w: 292, h: 595, phone: true },
            { type: "text", text_ru: "Когда подходит срок погашения, система рассказывает, как продлить заём.", text_en: "When the repayment date approaches, the system explains how to extend the loan." },
            { type: "video", id: "1203274809" },
            { type: "text", text_ru: "Заявка может долго рассматриваться, могут быть запрошены дополнительные документы перед выдачей, наконец, она может быть не одобрена. На этапе выдачи может подключаться сценарий долимитирования, после выдачи при неуплате или длительной просрочке долг клиента могут продать, а при своевременном погашении могут возникнуть ошибки при списании средств или подтверждении платежа, платёж может не пройти или поступить с задержкой.", text_en: "An application can be under review for a long time, additional documents may be requested before issuing, and finally it may be rejected. At the issuing stage a limit-increase scenario may kick in; after issuing, in case of non-payment or a long delay the customer’s debt may be sold, and with timely repayment there may be errors when charging funds or confirming a payment, or a payment may fail or arrive with a delay." },
            { type: "img", src: "mfo-13.png", w: 924, h: 594, scroll: true },
            { type: "text", text_ru: "На всё это предусмотрены отдельные экраны, состояния системы, тексты и уведомления, которые помогают пользователю понимать, что происходит с его заявкой и какие действия ему доступны на каждом этапе.", text_en: "Separate screens, system states, texts and notifications are provided for all of this; they help the user understand what is happening with their application and which actions are available at each stage." },
            { type: "img", src: "mfo-14.png", w: 924, h: 594, scroll: true },
            { type: "text", text_ru: "В приложении множество сценариев со своими подсценариями, у которых, в свою очередь, есть свои микросценарии, и в рамках одного кейса показать всю проделанную работу довольно сложно. Поэтому можно заглянуть в [Фигму](https://www.figma.com/design/Xz7THXVnU997oJSI0FFGaV/WZ_mob_app--Zakhar-?node-id=0-1) и посмотреть кейс на [Бехансе](https://www.behance.net/gallery/249381715/Loan-Management-Platform).", text_en: "The app has many scenarios with their own sub-scenarios, which in turn have their own micro-scenarios, and it is quite hard to show all the work done within a single case study. So you can take a look at [Figma](https://www.figma.com/design/Xz7THXVnU997oJSI0FFGaV/WZ_mob_app--Zakhar-?node-id=0-1) and see the case on [Behance](https://www.behance.net/gallery/249381715/Loan-Management-Platform)." },
            { type: "text", text_ru: "Чтобы повысить вовлечённость за пределами основных сценариев, на главный экран добавили сториз, чтобы знакомить пользователей с возможностями сервиса, продвигать новые продукты и предложения, рассказывать о преимуществах, своевременно доносить важную информацию.", text_en: "To increase engagement beyond the main flows, we added stories to the home screen to introduce users to the service’s features, promote new products and offers, talk about the benefits and deliver important information in a timely way." },
            { type: "img", src: "mfo-15.png", w: 924, h: 594, scroll: true },
            { type: "text", text_ru: "Чтобы снизить нагрузку на саппорт, раздел поддержки начинается с faq. Если пользователь не находит нужную информацию, он может связаться с оператором и отправить файлы в чате.", text_en: "To reduce the load on support, the support section starts with an FAQ. If the user doesn’t find the information they need, they can contact an operator and send files in the chat." },
            { type: "img", src: "mfo-16.png", w: 608, h: 594 },
            { type: "text", text_ru: "Чат создали свой, чтобы не зависеть от ограничений стороннего сервиса.", text_en: "We built our own chat so as not to depend on the limitations of a third-party service." },
            { type: "img", src: "mfo-17.png", w: 1240, h: 594, scroll: true },
            { type: "text", text_ru: "Здесь же находится раздел обращений. Он нужен для решения спорных вопросов, которые требуют дополнительной проверки, участия других подразделений или предоставления документов. Запрос официально зафиксирован, статус отслеживается.", text_en: "The requests section is also here. It is needed for resolving disputes that require additional review, involvement of other departments or provision of documents. The request is officially recorded and its status is tracked." },
            { type: "img", src: "mfo-18.png", w: 1240, h: 594, scroll: true },
            { type: "text", text_ru: "В «Ещё» живут история займов, документы, акции, новости, контакты и настройки. Есть возможность оценить приложение, дать обратную связь.", text_en: "“More” holds the loan history, documents, promotions, news, contacts and settings. You can rate the app and leave feedback." },
            { type: "img", src: "mfo-19.png", w: 902, h: 581 },
            { type: "video", id: "1203278164" },
            { type: "text", text_ru: "Также был разработан редизайн десктопной версии сервиса и адаптивная мобильная веб-версия. Необходимо было привести интерфейс к единой визуальной системе, упростить навигацию и сделать взаимодействие с основными функциями более понятным и последовательным. Для этого пересмотрели сетку и структуру страниц, обновили блоки и меню, типографику, цветовую палитру и набор иконок. Особое внимание уделили текстам и иерархии информации: важные действия и данные стали заметнее, а расположение элементов — логичнее. На данный момент макеты переданы в разработку.", text_en: "We also redesigned the desktop version of the service and built an adaptive mobile web version. The interface had to be brought into a single visual system, the navigation simplified and interaction with the main functions made clearer and more consistent. To do this we revisited the grid and page structure, and updated the blocks and menu, typography, colour palette and icon set. We paid special attention to the copy and the information hierarchy: important actions and data became more noticeable, and the layout of elements more logical. The designs have now been handed over to development." },
            { type: "img", src: "mfo-20.png", w: 902, h: 560 },
            { type: "links", items: [
              { href: "https://www.behance.net/zahariy_p", icon: "behance", pre_ru: "Больше картинок на", pre_en: "More images on", text_ru: "Бехансе", text_en: "Behance" },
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
              "**Переработали ключевые разделы и сценарии приложения.** Обновили регистрацию и авторизацию, оформление займа, главный экран, профиль, платежи и продление, обращения, поддержку и раздел «Ещё». Проработали системные состояния: рассмотрение заявки, одобрение, отказ, подтверждение, другие нестандартные ситуации.",
              "**Пересмотрели структуру и навигацию приложения.** Вынесли ключевые действия (оформление, оплату и продление займа) в раздел «Мой заём», отдельно выделили «Профиль» и «Поддержку», а второстепенные настройки, документы и историю операций собрали в разделе «Ещё».",
              "**Пересмотрели tone of voice и избавились от канцеляризмов.** Упростили формулировки по всему приложению, заменили юридические термины на понятные условия, вывели на первый план сумму, дату платежа и статус заявки.",
              "**Разработали дополнительные инструменты взаимодействия с клиентами.** На главном экране появился канал коммуникации в формате сториз для публикации финансовых советов, новостей, акций и предложений партнёров. Также проработали раздел поддержки с faq, чатом с оператором и возможностью прикреплять файлы, а также систему официальных обращений с тематическими категориями и загрузкой документов.",
              "**Обновили визуальный язык продукта.** Пересмотрели типографику, цветовую схему, графику и иллюстрации, добавили новые тултипы, тосты, уведомления, модальные окна привели к единому стилю, собрали единый UI-кит и заложили основу для будущей дизайн-системы.",
              "**Расширили проект на другие платформы.** Параллельно с мобильным приложением разработали обновлённую десктопную версию личного кабинета и адаптивную мобильную веб-версию."
            ],
            items_en: [
              "**Reworked the key sections and flows of the app.** Updated registration and authorisation, loan application, the home screen, profile, payments and extension, requests and support, and the “More” section. Worked through system states: application under review, approval, rejection, confirmation and other edge cases.",
              "**Rethought the app’s structure and navigation.** Moved the key actions (applying for, paying and extending a loan) into the “My loan” section, separated “Profile” and “Support”, and collected secondary settings, documents and operation history in the “More” section.",
              "**Reviewed the tone of voice and got rid of bureaucratic language.** Simplified wording across the app, replaced legal terms with plain conditions, and brought the amount, payment date and application status to the foreground.",
              "**Built additional tools for interacting with customers.** The home screen now has a communication channel in the form of stories for publishing financial tips, news, promotions and partner offers. We also designed a support section with an FAQ, an operator chat with the ability to attach files, and a system of official requests with thematic categories and document upload.",
              "**Updated the product’s visual language.** Reworked typography, the colour scheme, graphics and illustrations, added new tooltips, toasts and notifications, brought modal windows to a single style, assembled a unified UI kit and laid the foundation for a future design system.",
              "**Extended the project to other platforms.** In parallel with the mobile app, we developed an updated desktop version of the personal account and an adaptive mobile web version."
            ] },
            { type: "text", text_ru: "Через 2 месяца после релиза узнали результаты работы. Обновление навигации и запуск FAQ помогли пользователям чаще решать вопросы самостоятельно. На конверсию в повторный заём также влияли маркетинговые рассылки, акции в сториз и условия скоринга.", text_en: "Two months after the release we learned the results. The updated navigation and the FAQ launch helped users resolve issues on their own more often. Repeat-loan conversion was also affected by marketing mailings, promotions in stories and scoring conditions." },
            { type: "metrics", items: [
              { value: "+4%", label_ru: "Конверсия в повторный заём в приложении", label_en: "Repeat-loan conversion in the app", label_m_ru: "Конверсия в повторный заём", label_m_en: "Repeat-loan conversion" },
              { value: "7%", label_ru: "CTR сториз на главном экране", label_en: "Story CTR on the home screen" },
              { value: "−10%", label_ru: "Обращений в поддержку (на 1000 активных пользователей)", label_en: "Support requests (per 1,000 active users)", label_m_ru: "Обращений в поддержку (на 1к клиентов)", label_m_en: "Support requests (per 1K clients)" }
            ] }
          ]
        }
      ],
    },

    {
      title_ru: "Dbrain Anti-Fraud — сервис автоматизированной проверки документов",
      title_en: "Dbrain Anti-Fraud — an automated document verification service",
      year: "2025",
      cover: "cover-docs.png",
      images: ["cover-docs.png"],
      sections: [
        {
          "title_ru": "Контекст",
          "title_en": "Context",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Dbrain — это B2B-платформа на базе ИИ, которая распознает и обрабатывает документы для банков, страховых и МФО. Одно из направлений продукта — модуль Anti-Fraud. Он не просто вытаскивает текст из сканов, а ищет подделки, несоответствия и признаки мошенничества.",
              "text_en": "Dbrain is an AI-based B2B platform that recognises and processes documents for banks, insurers and microfinance companies. One of the product’s areas is the Anti-Fraud module. It doesn’t just extract text from scans, it looks for forgeries, inconsistencies and signs of fraud."
            }
          ]
        },
        {
          "title_ru": "Проблема",
          "title_en": "Problem",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Каждый день финансовые компании сталкиваются с попытками обмана: чужими паспортами, фотошопом в датах, нечитаемыми фото. ИИ помогает находить такие вещи в разы быстрее человека, но здесь возникает новая проблема — доверие и интерпретация. Оператору нужно не просто увидеть вердикт «Подделка», а понять, почему система так решила.",
              "text_en": "Every day, financial companies face attempts at fraud: other people’s passports, Photoshopped dates, unreadable photos. AI helps find such things many times faster than a human, but a new problem appears here: trust and interpretation. An operator doesn’t just need to see the verdict “Forgery”, they need to understand why the system decided so."
            },
            {
              "type": "text",
              "text_ru": "И вторая боль — рутина. Сотрудник проверяет сотни документов в день. Интерфейс должен помогать ему быстро принимать решения, а не превращаться в перегруженный пульт управления самолетом.",
              "text_en": "The second pain is routine. An employee checks hundreds of documents a day. The interface should help them make decisions quickly, not turn into an overloaded aircraft control panel."
            }
          ]
        },
        {
          "title_ru": "Задача",
          "title_en": "Challenge",
          "blocks": [
            {
              "type": "text",
              "text_ru": "Спроектировать интерфейс модуля Anti-Fraud, где человек и ИИ работают в связке. Главный челлендж — найти баланс: оставить интерфейс быстрым и легким для потоковой работы, но при этом дать оператору всю фактуру для осознанного решения.",
              "text_en": "Design the interface of the Anti-Fraud module, where a human and AI work together. The main challenge was to find a balance: keep the interface fast and light for high-volume work, while still giving the operator all the evidence needed to make an informed decision."
            }
          ]
        },
        {
          "title_ru": "Как всё устроено",
          "title_en": "How it works",
          "blocks": [
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Загрузка и распознавание в один шаг",
                  "text_en": "Upload and recognition in one step"
                },
                {
                  "type": "text",
                  "text_ru": "Так как документы загружают по сто раз на дню, я сделал это максимально гибким: файл можно выбрать на компьютере, перетащить мышкой или просто вставить из буфера обмена.",
                  "text_en": "Since documents are uploaded a hundred times a day, I made this as flexible as possible: a file can be chosen on the computer, dragged with the mouse or simply pasted from the clipboard."
                },
                {
                  "type": "text",
                  "text_ru": "Мы объединили загрузку и распознавание в один экран. Оператору не нужно следить за техническими этапами — он сразу видит свой документ и живой прогресс проверки. Как только ИИ закончил анализ, интерфейс сам открывает результаты без лишних кликов.",
                  "text_en": "We combined upload and recognition on a single screen. The operator doesn’t have to follow technical stages: they immediately see their document and the live progress of the check. As soon as the AI finishes the analysis, the interface opens the results by itself, with no extra clicks."
                }
              ]
            },
            {
              "type": "video",
              "id": "1059333195"
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Рабочее пространство без перегруза",
                  "text_en": "A workspace without overload"
                },
                {
                  "type": "text",
                  "text_ru": "Экран поделен на две логичные части: слева — скан документа с удобным зумом, справа — панель с выводами системы.",
                  "text_en": "The screen is split into two logical parts: on the left, the document scan with convenient zoom, on the right, a panel with the system’s findings."
                },
                {
                  "type": "text",
                  "text_ru": "Вся информация работает по принципу «от общего к частному». Сначала оператор видит главный статус, а если есть вопросы — раскрывает нужные блоки и идет в детали, никуда не уходя с экрана.",
                  "text_en": "All information follows the “from general to specific” principle. First the operator sees the main status, and if they have questions, they expand the blocks they need and go into the details without leaving the screen."
                }
              ]
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Два уровня проверки",
                  "text_en": "Two levels of verification"
                },
                {
                  "type": "text",
                  "text_ru": "Под капотом у сервиса восемь критериев, которые я разбил на две понятные группы:",
                  "text_en": "Under the hood, the service has eight criteria, which I split into two clear groups:"
                },
                {
                  "type": "list",
                  "items_ru": [
                    "**Нейросетевые** — тип документа, качество и источник фото, признаки фотошопа.",
                    "**Алгоритмические** — метаданные файла, согласованность данных и проверка подлинности."
                  ],
                  "items_en": [
                    "**Neural network checks:** document type, photo quality and source, signs of Photoshop.",
                    "**Algorithmic checks:** file metadata, data consistency and authenticity verification."
                  ]
                },
                {
                  "type": "text",
                  "text_ru": "Каждый критерий — это раскрывающийся блок. Цветовая индикация работает как светофор: взгляд сам цепляется за проблемные места.",
                  "text_en": "Each criterion is an expandable block. The colour coding works like a traffic light: the eye is drawn to the problem areas by itself."
                }
              ]
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Пять состояний вместо простого «Да / Нет»",
                  "text_en": "Five states instead of a simple “Yes / No”"
                },
                {
                  "type": "text",
                  "text_ru": "Критически важно было разделить реальное мошенничество и ситуации, когда ИИ просто не хватило данных (например, фото размыто). Поэтому я проработал пять статусов:",
                  "text_en": "It was critically important to separate real fraud from situations where the AI simply didn’t have enough data (for example, the photo is blurry). So I designed five statuses:"
                },
                {
                  "type": "nlist",
                  "items_ru": [
                    "Документ подлинный.",
                    "Есть сомнения.",
                    "Обнаружена подделка.",
                    "Плохое качество (проверка невозможна).",
                    "Неподходящий документ."
                  ],
                  "items_en": [
                    "The document is genuine.",
                    "There are doubts.",
                    "A forgery was detected.",
                    "Poor quality (verification is impossible).",
                    "Unsuitable document."
                  ]
                },
                {
                  "type": "text",
                  "text_ru": "Если система находит проблему, в самом верху панели появляется короткое саммари — сразу понятно, на что смотреть.",
                  "text_en": "If the system finds a problem, a short summary appears at the very top of the panel, so it’s immediately clear what to look at."
                }
              ]
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Подсветка проблем прямо на документе",
                  "text_en": "Highlighting problems right on the document"
                },
                {
                  "type": "text",
                  "text_ru": "Если нейросеть заметила цифровое вмешательство, оператор может в один клик подсветить подозрительную зону прямо на скане, приблизить ее и оценить своими глазами. Больше не нужно играть в «найди 10 отличий» и выискивать кривой шрифт вручную.",
                  "text_en": "If the neural network notices digital tampering, the operator can highlight the suspicious area right on the scan in one click, zoom in and judge it with their own eyes. There’s no need to play “spot 10 differences” and hunt for a crooked font by hand anymore."
                }
              ]
            },
            {
              "type": "video",
              "id": "1059333220"
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Объясняем, как думает ИИ",
                  "text_en": "Explaining how the AI thinks"
                },
                {
                  "type": "text",
                  "text_ru": "Мало сказать «здесь что-то не так» — нужно объяснить логику. Для этого я добавил контекстные подсказки прямо рядом с критериями. Они не захламляют экран, но по запросу простым языком расшифровывают, что именно нашла система и как работает проверка.",
                  "text_en": "It’s not enough to say “something is wrong here”; the logic has to be explained. For this I added contextual tooltips right next to the criteria. They don’t clutter the screen, but on request they explain in plain language what exactly the system found and how the check works."
                }
              ]
            },
            {
              "type": "video",
              "id": "1059333250"
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Осознанное решение вместо слепых кликов",
                  "text_en": "An informed decision instead of blind clicks"
                },
                {
                  "type": "text",
                  "text_ru": "Не всегда нужно сокращать путь пользователя. На этапе загрузки мы убрали лишние клики, а вот на этапе вердикта намеренно добавили легкое «трение». Кнопки «Подтвердить» и «Отклонить» стоят в самом конце списка критериев — это подталкивает оператора пробежаться глазами по фактам, прежде чем нажать на кнопку.",
                  "text_en": "The user’s path doesn’t always need to be shortened. At the upload stage we removed unnecessary clicks, but at the verdict stage we deliberately added a little “friction”. The “Confirm” and “Reject” buttons are at the very end of the list of criteria, which nudges the operator to run their eyes over the facts before pressing a button."
                },
                {
                  "type": "text",
                  "text_ru": "После вердикта система фиксирует результат и сразу возвращает к загрузке следующего документа. Получается бесшовный рабочий цикл.",
                  "text_en": "After the verdict, the system records the result and immediately returns to uploading the next document. The result is a seamless work cycle."
                }
              ]
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "h",
                  "text_ru": "Интерактивный онбординг в бою",
                  "text_en": "Interactive onboarding in action"
                },
                {
                  "type": "text",
                  "text_ru": "Параметров много, и сходу в них можно потеряться. Вместо того чтобы отправлять новичков читать скучный мануал в PDF, я встроил интерактивное обучение прямо в первую проверку документа.",
                  "text_en": "There are many parameters, and it’s easy to get lost in them at first. Instead of sending newcomers to read a boring PDF manual, I built interactive training right into the first document check."
                },
                {
                  "type": "text",
                  "text_ru": "Интерфейс подсвечивает нужные блоки на экране и по шагам объясняет, куда смотреть. Онбординг можно листать, закрыть раньше времени или запустить заново в любой момент, если нужно что-то вспомнить.",
                  "text_en": "The interface highlights the right blocks on the screen and explains step by step where to look. The onboarding can be paged through, closed early or restarted at any moment if you need to recall something."
                }
              ]
            },
            {
              "type": "video",
              "id": "1059333268"
            }
          ]
        },
        {
          "title_ru": "Результат",
          "title_en": "Result",
          "blocks": [
            {
              "type": "text",
              "text_ru": "У нас получился понятный рабочий инструмент, который переводит сложные выводы нейросетей на человеческий язык и помогает операторам работать быстрее без потери качества.",
              "text_en": "We ended up with a clear working tool that translates the complex findings of neural networks into human language and helps operators work faster without losing quality."
            },
            {
              "type": "stack",
              "items": [
                {
                  "type": "text",
                  "text_ru": "Что в итоге:",
                  "text_en": "The outcome:"
                },
                {
                  "type": "nlist",
                  "items_ru": [
                    "Спроектировал весь путь пользователя — от загрузки скана до финального вердикта.",
                    "Проработал сложную логику статусов, визуализацию ошибок на документе и систему подсказок.",
                    "Сделал интерактивный онбординг, чтобы новые сотрудники быстрее вливались в работу.",
                    "Передал проект в разработку — архитектура интерфейса заложила фундамент для дальнейшего развития модуля.",
                    "Собрал презентацию для команды продаж — сейлзы активно использовали этот проект и мои визуалы на встречах с потенциальными клиентами, чтобы наглядно показать, как работает наш Anti-Fraud."
                  ],
                  "items_en": [
                    "Designed the whole user journey, from uploading a scan to the final verdict.",
                    "Worked out the complex logic of statuses, the visualisation of errors on the document and the tooltip system.",
                    "Built interactive onboarding so that new employees get up to speed faster.",
                    "Handed the project over to development: the interface architecture laid the foundation for the module’s further development.",
                    "Put together a presentation for the sales team: the salespeople actively used this project and my visuals in meetings with potential clients to show clearly how our Anti-Fraud works."
                  ]
                }
              ]
            }
          ]
        }
      ],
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
