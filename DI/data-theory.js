// Digital Innovation — Verified Exam Cheat-Sheet Data (Weeks 2–11, 21 Authors, 8 Official EPC Exercises)
// 100% 1-to-1 bilingual: EVERY English bullet, sentence, rule, and exercise has a complete Russian translation right underneath.

window.DI_WEEKS = [
  {
    id: "w2-org",
    week: "Week 2",
    badge: "Org & Networks",
    title_en:
      "Organizational Dimensions, Complex Adaptive Organizations & Networks",
    title_ru: "Измерения организации, сложные адаптивные организации и сети",
    cards: [
      {
        title_en: "Structural vs. Contingency Dimensions (Organization Design)",
        title_ru:
          "Структурные vs ситуационные (контингентные) измерения организации",
        items: [
          {
            en: "<b>Structural dimensions</b> describe the <i>internal</i> characteristics of an organization: <b>Formalization</b> (written rules and documents), <b>Specialization</b> (division of tasks), <b>Hierarchy of authority</b> (who reports to whom and span of control), <b>Centralization</b> (where decisions are made), <b>Professionalism</b> (formal education and training), and <b>Personnel ratios</b>.",
            ru: "<b>Структурные измерения</b> описывают <i>внутренние</i> характеристики организации: <b>формализация</b> (письменные правила и документы), <b>специализация</b> (разделение задач), <b>иерархия власти</b> (кто кому подчиняется и норма управляемости), <b>централизация</b> (где принимаются решения), <b>профессионализм</b> (уровень образования и подготовки) и <b>соотношение персонала</b>.",
          },
          {
            en: "<b>Contingency factors</b> describe the <i>wider context</i> that shapes structure: <b>Size</b> (number of people), <b>Organizational technology</b> (tools and techniques to transform inputs into outputs), <b>Environment</b> (customers, competitors, government — stable vs. turbulent), <b>Goals & strategy</b>, and <b>Culture</b>.",
            ru: "<b>Ситуационные (контингентные) факторы</b> описывают <i>более широкий контекст</i>, который формирует структуру: <b>размер</b> (число сотрудников), <b>организационная технология</b> (инструменты и методы преобразования входов в выходы), <b>внешняя среда</b> (клиенты, конкуренты, государство — стабильная или турбулентная), <b>цели и стратегия</b>, а также <b>культура</b>.",
          },
          {
            en: "<b>Mechanistic vs. Organic:</b> Stable environments fit <i>mechanistic</i> designs (rigid rules, centralized, specialized). Turbulent environments require <i>organic</i> designs (flexible, decentralized, teamwork).",
            ru: "<b>Механистическая vs органическая структура:</b> для стабильной среды подходит <i>механистический</i> дизайн (жёсткие правила, централизация, узкая специализация). Для турбулентной среды требуется <i>органический</i> дизайн (гибкость, децентрализация, командная работа).",
          },
        ],
        trap_en:
          "Don't mix up internal Structural dimensions (like Formalization/Centralization) with Contingency factors (like Environment/Size/Culture).",
        trap_ru:
          "Не путай внутренние структурные измерения (формализация, централизация) с ситуационными факторами (среда, размер, культура, технологии).",
      },
      {
        title_en: "Complex Adaptive Organizations (Dooley, 1997)",
        title_ru: "Сложные адаптивные организации (Dooley, 1997)",
        items: [
          {
            en: "A <b>Complex Adaptive Organization (CAO)</b> consists of semi-autonomous, diverse agents that interact, learn, and self-organize without rigid top-down control.",
            ru: "<b>Сложная адаптивная организация (CAO)</b> состоит из полуавтономных, разнообразных агентов, которые взаимодействуют, учатся и самоорганизуются без жёсткого контроля сверху вниз.",
          },
          {
            en: "Best suited for <b>turbulent, unpredictable environments</b> with <b>high actor numerosity</b>, <b>high actor diversity</b>, and frequent technological change.",
            ru: "Лучше всего подходит для <b>турбулентной, непредсказуемой среды</b> с <b>большим числом акторов</b>, <b>высоким разнообразием акторов</b> и частыми технологическими изменениями.",
          },
        ],
        trap_en:
          "REAL EXAM Q3 TRAP: The exam writes 'Turbulent with LOW actor numerosity and LOW diversity' or 'Stable and predictable'. ALL of those are WRONG → correct answer is E (None of the other answers is correct)!",
        trap_ru:
          "РЕАЛЬНАЯ ЛОВУШКА ЭКЗАМЕНА (Q3): в варианте A пишут «турбулентная с НИЗКОЙ численностью и НИЗКИМ разнообразием акторов», а в остальных — «стабильная и предсказуемая». ВСЕ эти варианты неверны → правильный ответ E (Ни один из других ответов не верен)!",
      },
      {
        title_en:
          "Network Topologies, Internet (TCP/IP vs. WWW), Cloud & Onlife",
        title_ru: "Топологии сетей, Интернет (TCP/IP vs WWW), Облако и Onlife",
        items: [
          {
            en: "<b>3 Network Topologies (Baran):</b> (1) <b>Centralized (Star)</b> — all nodes connect to one central hub (easy control, fast coordination, but <i>single point of failure</i> & bottleneck); (2) <b>Decentralized</b> — several regional hubs connected together (more resilient, but hub failure still splits subnetworks); (3) <b>Distributed (Mesh)</b> — peer-to-peer multi-path connections, no single center (highest resilience & fault tolerance, harder to govern/coordinate).",
            ru: "<b>3 топологии сетей (Бэран):</b> (1) <b>Централизованная (Звезда)</b> — все узлы подключены к одному центральному хабу (легко управлять и быстро координировать, но есть <i>единая точка отказа</i> и узкое место); (2) <b>Децентрализованная</b> — несколько связанных региональных хабов (выше живучесть, но отказ хаба всё равно отрезает подсеть); (3) <b>Распределённая (Mesh)</b> — одноранговые (P2P) связи со множеством путей и без единого центра (максимальная устойчивость и отказоустойчивость, но сложнее управлять и координировать).",
          },
          {
            en: "<b>Internet vs. WWW:</b> The Internet is the global physical and logical network based on the <b>TCP/IP protocol</b>. The <b>World Wide Web (WWW)</b> is just one <i>service</i> running on top of the Internet (using HTTP/HTML).",
            ru: "<b>Интернет vs WWW:</b> Интернет — это глобальная физическая и логическая сеть, основанная на <b>протоколе TCP/IP</b>. <b>World Wide Web (WWW)</b> — это всего лишь один из <i>сервисов</i>, работающих поверх Интернета (на HTTP/HTML).",
          },
          {
            en: "<b>Cloud Computing:</b> Advantages = <b>instant scalability</b>, <b>pay-per-use</b>, <b>lower upfront hardware investment</b>. Major disadvantage = <b>high dependence on the service provider (vendor lock-in)</b> plus security/privacy concerns.",
            ru: "<b>Облачные вычисления (Cloud Computing):</b> плюсы — <b>мгновенная масштабируемость</b>, <b>оплата по факту использования (pay-per-use)</b> и <b>низкие стартовые вложения в оборудование</b>. Главный минус — <b>высокая зависимость от провайдера (vendor lock-in)</b> плюс риски безопасности и приватности.",
          },
          {
            en: "<b>Onlife (Floridi, 2015):</b> The real (offline) and digital (online) worlds have merged so deeply that they <i>cannot be separated</i>. We live inside the <b>infosphere</b>.",
            ru: "<b>Onlife (Флориди, 2015):</b> реальный (офлайн) и цифровой (онлайн) миры слились настолько глубоко, что их <i>невозможно разделить</i>. Мы живём внутри <b>инфосферы (infosphere)</b>.",
          },
        ],
        trap_en:
          "Real Exam Q11: Internet protocol = TCP/IP (NOT WWW, NOT SHA256). Q12: 'Low dependence on provider' is NOT a cloud advantage. Q14: Onlife ≠ living ONLY in VR!",
        trap_ru:
          "Экзамен Q11: протокол Интернета = TCP/IP (НЕ WWW и НЕ SHA-256). Q12: «низкая зависимость от провайдера» — это НЕ преимущество облака. Q14: Onlife — это НЕ жизнь только в VR!",
      },
    ],
  },
  {
    id: "w2-bpm",
    week: "Weeks 2–3 & 10",
    badge: "BPM & EPC",
    title_en:
      "Business Process Management (BPM), Improvement Levers & BPM Culture",
    title_ru:
      "Управление бизнес-процессами (BPM), рычаги улучшения и культура BPM",
    cards: [
      {
        title_en: "What Is BPM & a Business Process? (Dumas et al., 2018)",
        title_ru: "Что такое BPM и бизнес-процесс? (Dumas et al., 2018)",
        items: [
          {
            en: "<b>Business Process:</b> A collection of inter-related <b>events</b> (zero duration, atomic), <b>activities</b> (take time; a fine-grained activity done by one person = a <b>task</b>), and <b>decision points</b> involving actors and objects that deliver a <b>valuable outcome to at least one customer</b> (internal OR external).",
            ru: "<b>Бизнес-процесс:</b> совокупность взаимосвязанных <b>событий</b> (нулевая длительность, мгновенны), <b>активностей</b> (занимают время; мелкая активность, выполняемая одним человеком = <b>задача / task</b>) и <b>точек принятия решений</b> с участием акторов и объектов, которая даёт <b>ценный результат хотя бы одному клиенту</b> (внутреннему или внешнему).",
          },
          {
            en: "<b>5 Classic Processes:</b> Order-to-cash, Quote-to-order, Procure-to-pay, Issue-to-resolution, Application-to-approval.",
            ru: "<b>5 классических процессов:</b> Order-to-cash (от заказа до оплаты), Quote-to-order (от запроса цены до заказа), Procure-to-pay (от закупки до оплаты), Issue-to-resolution (от проблемы до решения), Application-to-approval (от заявки до одобрения).",
          },
          {
            en: "<b>3 Goals of Process Models:</b> (1) <b>Communication</b> (shared visual understanding), (2) <b>Analysis & Redesign</b> (find bottlenecks in AS-IS → build TO-BE), (3) <b>Automation</b> (blueprint for BPMS software).",
            ru: "<b>3 цели моделей процессов:</b> (1) <b>Коммуникация</b> (единое наглядное понимание работы), (2) <b>Анализ и редизайн</b> (поиск узких мест в AS-IS → проектирование TO-BE), (3) <b>Автоматизация</b> (чертеж для внедрения в BPMS-системы).",
          },
          {
            en: "<b>BPR vs. BPM:</b> BPR (Hammer: radical 'obliterate' redesign) is only a <b>subset</b> of BPM. BPR failed in the 1990s due to concept misuse (layoffs), over-radicalism, and rigid IT. BPM covers the <i>entire</i> continuous lifecycle (incremental OR radical). Famous case: <b>Ford–Mazda</b> (shared DB cut Ford's Accounts Payable from 500 to 120 staff — 76% reduction).",
            ru: "<b>BPR vs BPM:</b> BPR (Хаммер: радикальный редизайн «с нуля») — это лишь <b>подмножество (часть)</b> BPM. В 1990-х BPR провалился из-за подмены понятия (под него маскировали увольнения), чрезмерного радикализма и негибкого IT. BPM охватывает <i>весь</i> непрерывный жизненный цикл (и пошаговые, и радикальные изменения). Известный кейс: <b>Ford–Mazda</b> (общая база данных сократила отдел расчётов Ford с 500 до 120 человек — на 76%).",
          },
        ],
        trap_en:
          "Internal actors = 'process participants'; external = 'business parties'. Customers can be INTERNAL (e.g., site engineer) and there can be MULTIPLE customers. Events have ZERO duration!",
        trap_ru:
          "Внутренние акторы называются «process participants», внешние — «business parties». Клиент может быть ВНУТРЕННИМ (например, инженер на объекте), и клиентов может быть НЕСКОЛЬКО. События имеют НУЛЕВУЮ длительность!",
      },
      {
        title_en: "The 6 Stages of the BPM Lifecycle (Circular)",
        title_ru: "6 этапов жизненного цикла BPM (замкнутый цикл)",
        items: [
          {
            en: "<b>1. Identify:</b> Which processes matter? → Output: <i>Process architecture</i> + performance measures (4 dimensions: <b>Cost, Time, Quality, Flexibility</b>).",
            ru: "<b>1. Identify (Идентификация):</b> какие процессы важны для организации? → Выход: <i>архитектура процессов</i> + метрики эффективности (4 измерения: <b>цена, время, качество, гибкость</b>).",
          },
          {
            en: "<b>2. Discover:</b> How is work actually done today? → Output: <i>AS-IS process model</i>.",
            ru: "<b>2. Discover (Выявление):</b> как работа выполняется сейчас на самом деле? → Выход: <i>модель процесса AS-IS («как есть»)</i>.",
          },
          {
            en: "<b>3. Analyze:</b> Where are bottlenecks, rework, delays, and errors? → Output: <i>Root causes & prioritized issues</i>.",
            ru: "<b>3. Analyze (Анализ):</b> где узкие места, переделки (rework), задержки и ошибки? → Выход: <i>корневые причины и список приоритетных проблем</i>.",
          },
          {
            en: "<b>4. Redesign:</b> How should the process change? → Output: <i>TO-BE process model</i>.",
            ru: "<b>4. Redesign (Редизайн):</b> как следует изменить процесс? → Выход: <i>модель процесса TO-BE («как будет»)</i>.",
          },
          {
            en: "<b>5. Execute / Implement:</b> Put TO-BE into practice via <b>TWO facets</b>: (a) <b>Organizational change management</b> (people, training) AND (b) <b>Process automation</b> (IT/BPMS).",
            ru: "<b>5. Execute / Implement (Внедрение):</b> перевод TO-BE в практику через <b>ДВЕ составляющие</b>: (а) <b>управление организационными изменениями</b> (люди, обучение, переход) И (б) <b>автоматизацию процессов</b> (настройка IT/BPMS).",
          },
          {
            en: "<b>6. Monitor:</b> Track live KPIs, deviations & dashboards → loops back to Discovery and Redesign.",
            ru: "<b>6. Monitor (Мониторинг):</b> отслеживание реальных KPI, отклонений и дашбордов → даёт обратную связь обратно в Discovery и Redesign.",
          },
        ],
        trap_en:
          "Implementation is NEVER just IT/software — it always has TWO facets: Organizational Change Management + Process Automation. (And remember Bill Gates: automating an inefficient process only magnifies inefficiency!)",
        trap_ru:
          "Внедрение (Implementation) — это НИКОГДА не только IT-софт, а всегда ДВЕ части: управление изменениями (люди) + автоматизация (IT). (И помни цитату Билла Гейтса: автоматизация неэффективного процесса лишь усиливает неэффективность!)",
      },
      {
        title_en: "7 BPM Process Improvement Levers (BPM_EPC_Handout)",
        title_ru: "7 рычагов улучшения процесса (из хендаута BPM_EPC)",
        items: [
          {
            en: "<b>1. Reduce bureaucracy:</b> Cut extra copies, redundant sign-offs & unnecessary hierarchical approvals.",
            ru: "<b>1. Сокращение бюрократии:</b> убрать лишние бумажные копии, дублирующие подписи и ненужные иерархические согласования.",
          },
          {
            en: "<b>2. Eliminate repetition:</b> Remove duplicate checks or identical work done by multiple people/units.",
            ru: "<b>2. Устранение повторений:</b> убрать дублирующиеся проверки и одинаковые действия, выполняемые разными людьми или отделами.",
          },
          {
            en: "<b>3. Define added value:</b> Keep activities the customer values (or essential control/compliance); cut non-value-adding work. <i>If an activity produces no useful output → candidate for elimination!</i>",
            ru: "<b>3. Определение добавленной ценности:</b> оставлять шаги, ценные для клиента (или обязательные для контроля/комплаенса); убирать бесполезную работу. <i>Если шаг не даёт понятного выхода — он кандидат на удаление!</i>",
          },
          {
            en: "<b>4. Simplify:</b> Reduce the number of steps, decision points, simultaneous goals, and inter-unit handovers.",
            ru: "<b>4. Упрощение:</b> сократить количество шагов, точек принятия решений, одновременных целей и передач между отделами.",
          },
          {
            en: "<b>5. Reduce cycle time:</b> Run independent tasks <b>in parallel instead of sequentially</b>, reorder steps, cut interruptions/waits, and calibrate task durations.",
            ru: "<b>5. Сокращение времени цикла:</b> выполнять независимые задачи <b>параллельно, а не последовательно</b>, оптимизировать порядок шагов, уменьшать прерывания/ожидания и выравнивать длительности смежных задач.",
          },
          {
            en: "<b>6. Minimize errors:</b> Analyze recurring/systematic errors → add checklists, validation rules, clearer handovers, training, or automation.",
            ru: "<b>6. Минимизация ошибок:</b> анализировать повторяющиеся системные ошибки → внедрять чек-листы, правила валидации, чёткие передачи, обучение или автоматизацию.",
          },
          {
            en: "<b>7. Use a shared language:</b> Standardize terms, labels, forms & written/oral instructions across handovers.",
            ru: "<b>7. Единый язык:</b> стандартизировать термины, подписи, формы, письменные и устные инструкции, чтобы убрать недопонимание на стыках.",
          },
        ],
        trap_en:
          "For EPC rules, common errors, 4 new practice examples, and official solutions E0–E6 + Car Rental → open the dedicated 🔷 EPC Tab!",
        trap_ru:
          "Все правила EPC, частые ошибки, 4 новых тренировочных примера и официальные решения E0–E6 + Car Rental — во вкладке 🔷 EPC Задачка!",
      },
      {
        title_en: "BPM Culture (vom Brocke & Schmiedel, 2011)",
        title_ru: "Культура BPM (vom Brocke & Schmiedel, 2011)",
        items: [
          {
            en: "BPM tools alone fail without <b>cultural fit</b> between the existing organizational culture and a supportive <b>BPM culture</b>. BPM culture is a <b>necessary, yet not sufficient</b> condition for BPM success.",
            ru: "Одни только инструменты BPM проваливаются без <b>культурного соответствия (cultural fit)</b> между существующей культурой компании и поддерживающей <b>BPM-культурой</b>. BPM-культура — это <b>необходимое, но не достаточное</b> условие успеха BPM.",
          },
          {
            en: "<b>Culture Triad (Schein):</b> Invisible <b>Values</b> drive visible <b>Actions</b> (4: process-focused communication, interdepartmental initiatives, realization of customer requirements, <i>process automation</i>) and visible <b>Structures</b> (8: process IT, KPIs, process owners, process documentation, workplace design, process-based employee rewards, resource allocation, <i>continuous improvement programs</i>).",
            ru: "<b>Триада культуры (Шейн):</b> невидимые <b>Ценности (Values)</b> определяют видимые <b>Действия (Actions)</b> (4: процессная коммуникация, межотдельские инициативы, реализация требований клиентов, <i>автоматизация процессов</i>) и видимые <b>Структуры (Structures)</b> (8: процессное IT, KPI, владельцы процессов, документация, организация рабочего пространства, награды за процессный результат, распределение ресурсов, <i>программы постоянного улучшения</i>).",
          },
          {
            en: "<b>The 7 BPM Values in the 2011 paper:</b> (1) <b>Cross-functional orientation</b> (core process focus over departmental silos), (2) <b>Customer orientation</b> (= <i>effectiveness</i>), (3) <b>Quality</b>, (4) <b>Leanness</b> (= <i>efficiency</i>), (5) <b>Continuous improvement</b> (<i>incremental</i> change), (6) <b>Innovation</b> (<i>fundamental</i> renewal), (7) <b>Responsibility</b> (employee ownership & empowerment).",
            ru: "<b>7 ценностей BPM в статье 2011 года:</b> (1) <b>Кросс-функциональная ориентация</b> (фокус на сквозных процессах, а не на разрозненных отделах), (2) <b>Клиентоориентированность</b> (= <i>результативность / effectiveness</i>), (3) <b>Качество</b>, (4) <b>Бережливость / Leanness</b> (= <i>экономичность / efficiency</i>), (5) <b>Постоянное улучшение</b> (<i>инкрементальные</i> изменения), (6) <b>Инновации</b> (<i>фундаментальное</i> обновление), (7) <b>Ответственность</b> (вовлечённость и полномочия сотрудников).",
          },
        ],
        trap_en:
          "CRITICAL FACT-CHECK: The 2011 paper has 7 BPM values — NOT the 4 'CERT' values (CERT came later in 2013/2014). Also: Customer orientation = effectiveness; Leanness = efficiency; Process automation is classified as an ACTION, not a Structure!",
        trap_ru:
          "КРИТИЧЕСКАЯ ПРОВЕРКА ФАКТОВ: в статье 2011 года именно 7 ценностей BPM, а НЕ 4 ценности CERT (CERT появились позже, в 2013/2014). Также: Customer orientation = effectiveness, Leanness = efficiency, а Process automation отнесена к Actions, а не к Structures!",
      },
    ],
  },
  {
    id: "w4-ai",
    week: "Week 4",
    badge: "AI & LLMs",
    title_en: "Artificial Intelligence, LLMs, Jagged Frontier & Human–AI Work",
    title_ru:
      "Искусственный интеллект, LLM, «рваная граница» и работа человек+ИИ",
    cards: [
      {
        title_en:
          "Defining AI, 4 Quadrants, 3 Tiers & Subfields (AI Handout Ch. 5)",
        title_ru:
          "Определение ИИ, 4 квадранта, 3 уровня и подвиды (AI Handout гл. 5)",
        items: [
          {
            en: "<b>Definitions:</b> Classic (McCarthy 1955): the science and engineering of making intelligent machines. Exam definition: <i>'any device that perceives its environment and takes actions that maximize its chance of success at some goal'</i> (or: a system's ability to interpret external data, learn from it, and flexibly adapt to achieve specific goals).",
            ru: "<b>Определения:</b> классическое (Маккарти, 1955) — наука и инженерия создания интеллектуальных машин. Экзаменационное определение: <i>«любое устройство, воспринимающее свою среду и предпринимающее действия для максимизации шансов достичь цели»</i> (или способность системы интерпретировать внешние данные, учиться на них и гибко адаптироваться для достижения целей).",
          },
          {
            en: "<b>4 Conceptual Quadrants:</b> <b>Thinking Humanly</b> (cognitive modeling), <b>Thinking Rationally</b> (logic/probability), <b>Acting Humanly</b> (Turing Test), <b>Acting Rationally</b> (optimal goal outcome).",
            ru: "<b>4 концептуальных квадранта:</b> <b>Мыслить как человек</b> (когнитивное моделирование), <b>Мыслить рационально</b> (логика и вероятности), <b>Действовать как человек</b> (тест Тьюринга), <b>Действовать рационально</b> (оптимальный результат для цели).",
          },
          {
            en: "<b>2 Organizational Assumptions:</b> <b>Rationality assumption</b> (AI overcomes human bounded rationality) vs. <b>Anthropomorphism assumption</b> (treating AI as human-like with reasoning, intent, and autonomy).",
            ru: "<b>2 организационных допущения:</b> <b>допущение рациональности</b> (ИИ преодолевает ограниченную рациональность человека) vs <b>допущение антропоморфизма</b> (восприятие ИИ по-человечески, приписывание ему намерений и автономии).",
          },
          {
            en: "<b>3 Capability Tiers:</b> (1) <b>ANI / NAI</b> (Artificial Narrow Intelligence — specific bounded tasks; <b>ALL current applied AI including ChatGPT is ANI!</b>), (2) <b>AGI</b> (broad human-level reasoning across all domains — not here yet), (3) <b>ASI</b> (hypothetical intellect surpassing all humans).",
            ru: "<b>3 уровня возможностей ИИ:</b> (1) <b>ANI / NAI</b> (узкий ИИ — решает конкретные ограниченные задачи; <b>ВЕСЬ современный прикладной ИИ, включая ChatGPT — это ANI!</b>), (2) <b>AGI</b> (общий ИИ на уровне человека во всех сферах — пока не создан), (3) <b>ASI</b> (гипотетический сверхинтеллект, превосходящий человечество).",
          },
          {
            en: "<b>Subfields:</b> <b>AI</b> ⊃ <b>Machine Learning (ML)</b> (learns patterns from data without explicit rules) ⊃ <b>Deep Learning (DL)</b> (multi-layer neural networks for unstructured text, images, and audio). <b>Discriminative AI</b> classifies and predicts; <b>Generative AI (GenAI)</b> creates brand-new content. AI is a <b>General Purpose Technology (GPT)</b> like the steam engine or electricity.",
            ru: "<b>Подобласти:</b> <b>ИИ</b> ⊃ <b>Машинное обучение (ML)</b> (выявляет паттерны в данных без явного программирования правил) ⊃ <b>Глубокое обучение (DL)</b> (многослойные нейросети для неструктурированных текстов, изображений и аудио). <b>Дискриминативный ИИ</b> классифицирует и прогнозирует; <b>Генеративный ИИ (GenAI)</b> создаёт совершенно новый контент. ИИ — это <b>технология общего назначения (GPT)</b>, как паровой двигатель или электричество.",
          },
        ],
        trap_en:
          "Real Exam Q1: Current AI stage = Artificial Narrow Intelligence (ANI). Real Exam Q2: AI did NOT start in Nov 2022 with ChatGPT (originated 1956 Dartmouth!).",
        trap_ru:
          "Экзамен Q1: текущая стадия ИИ = Artificial Narrow Intelligence (ANI). Экзамен Q2: ИИ НЕ появился в ноябре 2022 с выходом ChatGPT (поле зародилось в 1956 году на Дартмутской конференции!).",
      },
      {
        title_en: "MarI/O, LLMs, Hallucinations & System 1 vs. System 2 AI",
        title_ru: "MarI/O, LLM, галлюцинации и ИИ Системы 1 vs Системы 2",
        items: [
          {
            en: "<b>MarI/O (ML for video games):</b> A famous neural-network + genetic-algorithm program (NEAT — neuroevolution) that learns to beat Super Mario World from scratch purely by trial-and-error maximizing a fitness score (moving right fast). It illustrates how <b>Narrow AI</b> discovers winning patterns without understanding 'Mario' like a human.",
            ru: "<b>MarI/O (ML для видеоигр):</b> известная программа на базе нейросетей и генетических алгоритмов (NEAT — нейроэволюция), которая с нуля учится проходить Super Mario World методом проб и ошибок, максимизируя функцию приспособленности (быстро двигаться вправо). Наглядно показывает, как <b>узкий ИИ</b> находит выигрышные паттерны, не понимая «Марио» как человек.",
          },
          {
            en: "<b>LLMs & Hallucinations:</b> Powered by the <b>Transformer</b> (2017) → ChatGPT (Nov 2022, 100M users in 2 months). Base LLMs act like <b>System 1 thinkers</b>: fast probabilistic next-token prediction. Because they predict fluent words rather than verified truth, they produce <b>hallucinations</b> (confident, plausible-sounding fabricated facts or citations) and require human verification.",
            ru: "<b>LLM и галлюцинации:</b> построены на архитектуре <b>Transformer</b> (2017) → ChatGPT (ноябрь 2022, 100 млн пользователей за 2 месяца). Базовые LLM действуют как <b>Система 1</b> — быстрое вероятностное предсказание следующего слова/токена. Поскольку они оптимизируют беглость текста, а не проверенную истину, они порождают <b>галлюцинации</b> (уверенно и правдоподобно звучащие выдуманные факты или цитаты) и требуют проверки человеком.",
          },
          {
            en: "<b>Agentic AI & Large Reasoning Models (LRMs):</b> Move toward <b>System 2</b> deliberate reasoning (e.g., o1, DeepSeek R1) using <b>Chain-of-Thought (CoT)</b>, Monte Carlo Tree Search (MCTS), RLHF, and Process Reward Models (PRMs) to break down tasks, verify intermediate steps, and use tools autonomously.",
            ru: "<b>Агентный ИИ и большие рассуждающие модели (LRM):</b> переходят к обдуманному рассуждению <b>Системы 2</b> (например, o1, DeepSeek R1), используя <b>Chain-of-Thought (цепочку рассуждений)</b>, поиск по дереву (MCTS), RLHF и Process Reward Models (PRMs) для разбиения задач, проверки промежуточных шагов и автономного использования инструментов.",
          },
        ],
        trap_en:
          "Hallucinations happen because LLMs optimize statistical fluency (next-token probability), NOT factual truth. Even confident, polished prose can be 100% wrong!",
        trap_ru:
          "Галлюцинации возникают потому, что LLM оптимизируют статистическую правдоподобность следующего слова, а НЕ фактическую истинность. Даже идеально написанный уверенный текст может быть на 100% выдумкой!",
      },
      {
        title_en: "The Jagged Technological Frontier (Dell'Acqua et al., 2026)",
        title_ru: "«Рваная технологическая граница» (Dell'Acqua et al., 2026)",
        items: [
          {
            en: "<b>Experiment:</b> Randomized field experiment with <b>758 BCG management consultants</b> using GPT-4 across two arms: <b>Inside the frontier</b> (18 creative/product-innovation tasks) vs. <b>Outside the frontier</b> (complex strategy case combining spreadsheets and subtle insider interview hints).",
            ru: "<b>Эксперимент:</b> рандомизированный полевой эксперимент с участием <b>758 управленческих консультантов BCG</b>, использовавших GPT-4 в двух ветках: <b>внутри границы</b> (18 креативных и продуктовых задач) vs <b>за границей</b> (сложный стратегический кейс с таблицами финансов и тонкими намёками из интервью).",
          },
          {
            en: "<b>Inside the frontier:</b> AI gave massive gains — <b>+12.2%</b> more tasks completed, <b>25.1% faster</b>, and <b>+32% higher quality</b> (GPT+overview +33.9% beat GPT-only +29.9%). <b>Both</b> bottom-half and top-half performers gained meaningfully, with <b>bottom-half gaining more</b> (skill equalizer).",
            ru: "<b>Внутри границы:</b> ИИ дал огромный прирост — на <b>+12.2%</b> больше выполненных задач, на <b>25.1% быстрее</b> и на <b>+32% выше качество</b> (группа GPT+тренинг +33.9% опередила просто GPT +29.9%). Значимо выросли <b>обе</b> группы — и более слабая, и более сильная половина, но <b>нижняя половина выросла сильнее всех</b> (эффект выравнивания).",
          },
          {
            en: "<b>Outside the frontier:</b> Correctness <b>DROPPED by 19 percentage points</b> (Control 84.5% → GPT-only 70.6% → <b>GPT+overview 60.0%</b>!). Workers 'fell asleep at the wheel' due to automation bias.",
            ru: "<b>За границей:</b> точность правильного ответа <b>УПАЛА на 19 процентных пунктов</b> (контроль 84.5% → просто GPT 70.6% → <b>GPT+тренинг промптов 60.0%</b>!). Сотрудники «заснули за рулём» из-за слепого доверия автоматизации (automation bias).",
          },
          {
            en: "<b>Wild findings:</b> (1) Prompt engineering training ('GPT+overview') helped <i>inside</i> but made accuracy <b>WORSE outside</b>! (2) Even when AI users got the <b>WRONG answer</b>, blind graders rated their writing <b>more coherent & persuasive (+18% to +25%)</b>! (3) <b>Centaurs</b> cleanly divide subtasks between human and AI; <b>Cyborgs</b> continuously intertwine their work with AI; <b>Self-automators</b> abdicate everything (worst).",
            ru: "<b>Парадоксальные выводы:</b> (1) тренинг по промпт-инжинирингу («GPT+overview») помог <i>внутри</i> границы, но <b>УХУДШИЛ точность за границей</b>! (2) Даже когда пользователи ИИ давали <b>НЕВЕРНУЮ рекомендацию</b>, слепые оценщики оценивали их текст как <b>более связный и убедительный (+18–25%)</b>! (3) <b>Центавры</b> чётко разделяют подзадачи между человеком и ИИ; <b>Киборги</b> постоянно переплетают свою работу с ИИ; <b>Self-automators</b> слепо отдают всё ИИ (худший вариант).",
          },
        ],
        trap_en:
          "BIGGEST EXAM TRAP: Prompt engineering does NOT always improve performance! Outside the frontier, 'GPT + overview' had LOWER accuracy (60%) than 'GPT only' (70.6%), yet wrong answers looked MORE persuasive!",
        trap_ru:
          "ГЛАВНАЯ ЛОВУШКА ЭКЗАМЕНА: навыки промпт-инжиниринга НЕ всегда повышают результат! За границей возможностей ИИ группа с обучением промптам дала БОЛЕЕ НИЗКУЮ точность (60%), чем просто GPT (70.6%), при этом их ошибочные ответы выглядели БОЛЕЕ убедительными!",
      },
      {
        title_en:
          "Automation vs. Augmentation, Hybrid Intelligence & Real Claude Data",
        title_ru:
          "Автоматизация vs Аугментация, Гибридный интеллект и данные Anthropic",
        items: [
          {
            en: "<b>Crowston & Bolici (2019 — Impacts of ML on Work):</b> <i>'Automation of tasks ≠ automation of work.'</i> Jobs are bundles of interdependent tasks. <b>5 patterns</b> (2 non-auto: L1 manual, L2 digitization; <b>3 automated</b>: <b>L3–4 Decision Support</b> [human decides], <b>L6 Blended Decision Making</b> [AI does easy cases, defers exceptions — risk: juniors lose entry-level learning!], <b>L10 Complete Automation</b> [human monitors — highest risk of <i>automation surprises</i> & <i>peripheralization</i>]). ML automates <b>low analyzability + few exceptions</b>, NOT high exceptions.",
            ru: "<b>Crowston & Bolici (2019 — влияние ML на работу):</b> <i>«Автоматизация задач ≠ автоматизация всей работы».</i> Профессия — это связка взаимозависимых задач. <b>5 паттернов</b> (2 неавтоматических: L1 ручной, L2 цифровизация; <b>3 автоматических</b>: <b>L3–4 Decision Support</b> [решает человек], <b>L6 Blended Decision Making</b> [ИИ делает простые кейсы и передаёт исключения человеку — риск: джуниоры теряют базу для обучения!], <b>L10 Complete Automation</b> [человек только наблюдает — максимальный риск <i>automation surprises</i> и <i>периферализации</i>]). ML автоматизирует задачи с <b>низкой анализируемостью и малым числом исключений</b>, а НЕ с множеством исключений.",
          },
          {
            en: "<b>Crowston & Bolici (2025 — Deskilling & Upskilling):</b> Explicitly treat the <b>levelling effect</b> as <b>deskilling</b>. Across 12 empirical studies: <b>ZERO studies</b> showed prompting gave experts an edge — <b>critical output evaluation & editing</b> did ('skill maintaining'). The ONLY clear upskilling study (Jia et al. 2024) happened via <b>complete automation</b> of routine lead-screening, leaving complex sales to top humans. <b>Amdahl's Law:</b> automating 10% of work gives max ~11% speedup (2× speedup needs 50% automated).",
            ru: "<b>Crowston & Bolici (2025 — Deskilling и Upskilling):</b> прямо трактуют <b>эффект выравнивания</b> как <b>deskilling</b> (десквалификацию). В 12 эмпирических исследованиях: <b>НОЛЬ исследований</b> показали, что промптинг дал экспертам преимущество — их преимущество («skill maintaining») сохранялось благодаря <b>критической оценке и редактированию вывода</b>. Единственный чистый пример upskilling (Jia et al., 2024) возник за счёт <b>полной автоматизации</b> рутинного отбора лидов, освободившей лучших продавцов для сложных продаж. <b>Закон Амдала:</b> автоматизация 10% работы даёт максимум ~11% ускорения (для ускорения в 2× нужно автоматизировать 50%).",
          },
          {
            en: "<b>Handa et al. (2025 — Anthropic Economic Index, 4M+ Claude Free/Pro chats):</b> Usage concentrates in coding/IT (37.2%) & writing/media (10.3%); selective task-level use (~36% of occupations use AI for ≥25% of tasks). Peaks in <b>Job Zone 4 (Bachelor's, 1.50×)</b>, DROPS in Zone 5 (advanced degrees, 0.58×) & Zone 1 (physical). <b>57% Augmentative</b> (Task Iteration, Learning, Validation [smallest, mostly translation]) vs. <b>43% Automative</b> (Directive + <b>Feedback Loop</b> [coding/debugging error relay]).",
            ru: "<b>Handa et al. (2025 — индекс Anthropic, 4+ млн чатов Claude Free/Pro):</b> использование сосредоточено в разработке/IT (37.2%) и текстах/медиа (10.3%); выборочное применение на уровне задач (~36% профессий используют ИИ для ≥25% своих задач). Пик приходится на <b>Job Zone 4 (бакалавриат, коэффициент 1.50×)</b>, затем резкий СПАД в Zone 5 (высшие степени/врачи, 0.58×) и Zone 1 (физический труд). <b>57% — аугментация</b> (Task Iteration, Learning, Validation [самая маленькая категория, в основном переводы]) vs <b>43% — автоматизация</b> (Directive + <b>Feedback Loop</b> [пересылка ошибок кода/отладки]).",
          },
          {
            en: "<b>Dellermann et al. (2019 — Hybrid Intelligence):</b> Combines <b>heterogeneous</b> agents (Human System 1 intuition/empathy/common sense + AI System 2 analytic/probabilistic speed) → <b>superior results</b> neither gets alone + <b>bidirectional continuous learning</b> (unlike 1-way human-in-the-loop ML or homogeneous Collective Intelligence). Goal: <b>calibrate trust</b> (balance trust & distrust), NOT maximize trust!",
            ru: "<b>Dellermann et al. (2019 — Гибридный интеллект):</b> объединяет <b>разнородных</b> агентов (интуитивная Система 1 человека: эмпатия, креативность, здравый смысл + аналитическая Система 2 ИИ: скорость, вероятностный анализ) → <b>превосходные результаты</b>, недостижимые по отдельности + <b>двустороннее непрерывное обучение</b> (в отличие от одностороннего human-in-the-loop ML и однородного Collective Intelligence). Цель: <b>калибровать доверие</b> (баланс доверия и недоверия), а НЕ максимизировать доверие!",
          },
        ],
        trap_en:
          "3 HUGE TRAPS: (1) Handa 2025: 'Feedback Loop' is AUTOMATIVE (43%), NOT Augmentative! Peak is Job Zone 4, NOT 5! (2) Dellermann 2019: Collective Intelligence = HOMOGENEOUS agents; Hybrid Intelligence = HETEROGENEOUS agents! (3) C&B 2025: Evaluation — NOT prompting — maintained expert skill!",
        trap_ru:
          "3 ЖЁСТКИЕ ЛОВУШКИ: (1) В Handa 2025 «Feedback Loop» — это AUTOMATIVE (43%), а не Augmentative! Пик — Job Zone 4, а не 5! (2) В Dellermann 2019 Collective Intelligence = ОДНОРОДНЫЕ агенты, Hybrid Intelligence = РАЗНОРОДНЫЕ! (3) В C&B 2025 преимущество экспертов сохраняла оценка/правка вывода, а НЕ промптинг!",
      },
      {
        title_en:
          "The Automation–Augmentation Paradox & AI Organizational Challenges (AI Handout)",
        title_ru:
          "Парадокс автоматизации–аугментации и организационные вызовы ИИ (AI Handout)",
        items: [
          {
            en: "<b>Not either/or — a Duality:</b> <b>Sequential duality</b> (across time: start with augmentation → humans train AI → automate → <i>concept drift</i> breaks AI → humans return to augment/retrain) + <b>Simultaneous duality</b> (across space: same routine automates CV screening while augmenting interviews). Human-in-the-loop = <b>Auditing</b> (check accuracy) + <b>Altering</b> (modify model/prompts).",
            ru: "<b>Не «или–или», а дуальность:</b> <b>последовательная дуальность</b> (во времени: сначала аугментация → люди обучают ИИ → автоматизация → при <i>concept drift</i> [изменении среды] ИИ ломается → люди возвращаются для аугментации и переобучения) + <b>одновременная дуальность</b> (в пространстве: внутри одного процесса найма скрининг резюме автоматизирован, а интервью аугментировано). Human-in-the-loop состоит из двух действий: <b>Auditing</b> (проверка точности) + <b>Altering</b> (изменение модели/промптов).",
          },
          {
            en: "<b>Gulf of Envisioning:</b> Cognitive gap between user intent and getting great GenAI output — 3 sub-gaps: <i>capability gap</i> (what AI can do), <i>instruction gap</i> (writing precise prompts), and <i>intentionality gap</i> (anticipating/evaluating probabilistic results).",
            ru: "<b>Gulf of Envisioning (пропасть замысла):</b> когнитивный разрыв между намерением человека и получением нужного результата от GenAI — 3 подразрыва: <i>capability gap</i> (непонимание возможностей ИИ), <i>instruction gap</i> (трудность написания точных промптов) и <i>intentionality gap</i> (сложность предсказания и оценки вероятностных ответов).",
          },
          {
            en: "<b>Overhead Paradox & Ironies of Automation:</b> Checking and auditing AI outputs can take MORE cognitive effort than doing the task manually ('clumsy automation' eases easy routine tasks but overloads humans on complex high-stakes ones).",
            ru: "<b>Парадокс накладных расходов (Overhead Paradox) и ирония автоматизации:</b> проверка и аудит ответов ИИ могут требовать БОЛЬШЕ умственных усилий, чем ручное выполнение задачи («неуклюжая автоматизация» снимает простые рутинные задачи, но перегружает человека на сложных и ответственных).",
          },
          {
            en: "<b>Trust Calibration Failures:</b> <b>Automation Bias</b> (blind over-reliance / complacency) vs. <b>Algorithm Aversion</b> (rejecting accurate AI after seeing minor errors).",
            ru: "<b>Сбои калибровки доверия:</b> <b>Automation Bias</b> (слепое сверхдоверие и самоуспокоенность, когда человек не проверяет ошибки ИИ) vs <b>Algorithm Aversion</b> (иррациональный отказ от точного ИИ после мелкой ошибки).",
          },
          {
            en: "<b>Governance & Human Toll:</b> <b>Phantom accountability</b> (black-box AI decides, yet the human gets legally blamed!), <b>Algorithmic management / Digital Taylorism</b> ('algorithmic cage'), <b>Work alienation</b> (AI awareness depletes resources → <b>knowledge hiding</b> & <b>employee expediency</b>), and <b>Ghost work</b> (hidden low-wage data labelers).",
            ru: "<b>Управление и психологическая цена:</b> <b>фантомная ответственность (phantom accountability)</b> (решает непрозрачный «чёрный ящик», а юридически отвечает человек!), <b>алгоритмический менеджмент / цифровой тейлоризм</b> («алгоритмическая клетка»), <b>отчуждение от работы</b> (ощущение угрозы от ИИ истощает ресурсы → <b>сокрытие знаний / knowledge hiding</b> и <b>неэтичные обходные пути / employee expediency</b>), а также <b>«призрачный труд» (ghost work)</b> (скрытые низкооплачиваемые разметчики данных).",
          },
        ],
        trap_en:
          "Know the exact pair of opposites: Automation Bias (over-reliance) ↔ Algorithm Aversion (under-reliance/neglect). And 'Human-in-the-loop' = Auditing + Altering.",
        trap_ru:
          "Запомни точную пару противоположностей: Automation Bias (слепое сверхдоверие) ↔ Algorithm Aversion (отказ/недоиспользование). А «Human-in-the-loop» = Auditing + Altering.",
      },
    ],
  },
  {
    id: "w5-crypto-skills",
    week: "Week 5",
    badge: "Crypto & AI Skills",
    title_en:
      "Cryptography, Blockchain, Bitcoin & AI Impact on Skill Development",
    title_ru:
      "Криптография, блокчейн, биткоин и влияние ИИ на развитие навыков",
    cards: [
      {
        title_en: "Cryptography, Encryption & Digital Signatures",
        title_ru: "Криптография, шифрование и цифровые подписи",
        items: [
          {
            en: "<b>Encryption:</b> Scrambling the content of a text or file so it <b>cannot be read without the proper decryption key</b>. Protects <i>confidentiality</i>.",
            ru: "<b>Шифрование (Encryption):</b> перемешивание содержимого текста или файла так, чтобы его <b>нельзя было прочитать без правильного ключа расшифровки</b>. Защищает <i>конфиденциальность</i>.",
          },
          {
            en: "<b>Hash function (e.g., SHA-256):</b> One-way mathematical fingerprint of data. A tiny change in input produces a completely different hash. Used to chain blocks together immutably.",
            ru: "<b>Хеш-функция (например, SHA-256):</b> односторонний математический «отпечаток» данных. Малейшее изменение входа даёт совершенно другой хеш. Используется для неизменяемой связки блоков в цепь.",
          },
          {
            en: "<b>Asymmetric Digital Signature (e.g., ECDSA):</b> The sender signs the hash with their <b>private key</b>; anyone can verify authenticity with the sender's <b>public key</b> (proves ownership & integrity).",
            ru: "<b>Асимметричная цифровая подпись (например, ECDSA):</b> отправитель подписывает хеш своим <b>приватным ключом</b>; любой может проверить подлинность с помощью <b>публичного ключа</b> отправителя (доказывает владение и целостность).",
          },
        ],
        trap_en:
          "Real Exam Q12: Encryption is NOT 'using a VPN' and NOT 'sending via a trusted courier' — it is scrambling content so it needs a decryption key!",
        trap_ru:
          "Экзамен Q12: Encryption — это НЕ «использование VPN» и НЕ «отправка через надёжного курьера», а именно перемешивание содержимого так, что без ключа расшифровки его не прочитать!",
      },
      {
        title_en:
          "Bitcoin (Nakamoto, 2008) & Blockchain Survey (Zheng et al., 2018)",
        title_ru:
          "Биткоин (Nakamoto, 2008) и обзор блокчейна (Zheng et al., 2018)",
        items: [
          {
            en: "<b>What is Blockchain?</b> A <b>distributed ledger of facts replicated across computers in a peer-to-peer network</b>, where blocks are cryptographically linked via parent hashes (first block = <i>genesis block</i>). <b>Blockchain ≠ Bitcoin</b> (Bitcoin is just one application!). More nodes = <b>MORE robust</b>.",
            ru: "<b>Что такое блокчейн?</b> <b>Распределённый реестр фактов, реплицированный на множестве компьютеров в P2P-сети</b>, где блоки криптографически связаны через хеш родительского блока (первый блок = <i>genesis block</i>). <b>Блокчейн ≠ Bitcoin</b> (Bitcoin — лишь одно из применений!). Чем больше узлов, тем система <b>УСТОЙЧИВЕЕ</b>.",
          },
          {
            en: "<b>How Bitcoin Solves Double-Spending (Nakamoto 2008):</b> Electronic coin = chain of digital signatures. To stop spending the same coin twice without a bank: broadcast all transactions publicly + pack into a <b>timestamp chain</b> + secure via <b>Proof-of-Work (PoW)</b> (Hashcash: find a <b>nonce</b> giving leading zero bits in SHA-256 → <b>one-CPU-one-vote</b>, NOT one-IP-one-vote!). The <b>longest chain</b> wins. <b>Merkle Tree</b> lets nodes prune old transactions & enables <b>SPV</b> (headers + Merkle branch). Limited supply → <b>deflationary / inflation-free</b> (later miners earn transaction fees).",
            ru: "<b>Как Bitcoin решает двойную трату (Nakamoto 2008):</b> электронная монета = цепочка цифровых подписей. Чтобы запретить тратить монету дважды без банка: все транзакции публично рассылаются + упаковываются в <b>цепочку таймстемпов</b> + защищаются через <b>Proof-of-Work (PoW)</b> (Hashcash: подбор <b>nonce</b> ради ведущих нулей в SHA-256 → <b>один CPU — один голос</b>, а НЕ один IP — один голос!). Побеждает <b>самая длинная цепь</b>. <b>Дерево Меркла (Merkle Tree)</b> позволяет обрезать старые транзакции и даёт <b>SPV</b> (проверка по заголовкам и ветке Меркла). Ограниченная эмиссия → <b>без инфляции</b> (позже майнеры живут на комиссиях).",
          },
          {
            en: "<b>4 Characteristics (Zheng 2018):</b> <b>Decentralisation</b>, <b>Persistency</b> (tamper-resistant), <b>Anonymity</b> (pseudonymous addresses — NOT perfect privacy!), <b>Auditability</b> (verifiable timestamps).",
            ru: "<b>4 свойства блокчейна (Zheng 2018):</b> <b>децентрализация</b>, <b>персистентность</b> (устойчивость к подделке), <b>анонимность</b> (псевдонимные адреса — НЕ идеальная приватность!) и <b>аудитируемость</b> (проверяемые таймстемпы).",
          },
          {
            en: "<b>3 Types:</b> <b>Public</b> (permissionless, decentralized, nearly immutable, low efficiency — Bitcoin), <b>Consortium</b> (permissioned, selected nodes, partial centralization, high efficiency — Hyperledger), <b>Private</b> (permissioned, one organization, centralized, high efficiency).",
            ru: "<b>3 типа блокчейна:</b> <b>Public</b> (открытый/permissionless, децентрализованный, почти неизменяемый, низкая скорость — Bitcoin), <b>Consortium</b> (permissioned, выбранная группа узлов, частичная централизация, высокая скорость — Hyperledger), <b>Private</b> (permissioned, одна организация, централизованный, высокая скорость).",
          },
          {
            en: "<b>Consensus Protocols (Zheng Table 2):</b> <b>PoW</b> (open, high energy, `<25%` adversary due to selfish mining), <b>PoS</b> (open, partial energy, <i>direct democratic</i>, `<51%`), <b>DPOS</b> (open, partial energy, <i>representative democratic</i>), <b>PBFT & Tendermint</b> (<b>permissioned</b>, energy-saving, `<33.3%` faulty nodes; Tendermint locks coins), <b>Ripple</b> (open, UNL 80% agreement / `<20%` faulty).",
            ru: "<b>Протоколы консенсуса (Zheng, Таблица 2):</b> <b>PoW</b> (открытый, энергозатратный, порог `<25%` из-за selfish mining), <b>PoS</b> (открытый, частичная экономия энергии, <i>прямая демократия</i>, `<51%`), <b>DPOS</b> (открытый, частичная экономия энергии, <i>представительная демократия</i>), <b>PBFT и Tendermint</b> (<b>permissioned</b>, энергосберегающие, `<33.3%` сбойных узлов; Tendermint блокирует залог монет), <b>Ripple</b> (открытый, согласие 80% списка UNL / `<20%` сбойных).",
          },
          {
            en: "<b>3 Core Challenges:</b> (1) <b>Scalability</b> (Bitcoin ~1MB / 10min ≈ <b>7 tx/sec</b>; fixes: mini-blockchain, Bitcoin-NG), (2) <b>Privacy leakage</b> (transactions linkable to IPs; fixes: Mixing, <b>Zerocoin</b> hides origin, <b>Zerocash zk-SNARKs</b> hides amounts & balances), (3) <b>Selfish mining</b> (Eyal & Sirer: profitable at <b>25%</b> hash power!).",
            ru: "<b>3 главные проблемы:</b> (1) <b>Масштабируемость</b> (у Bitcoin блок 1 МБ раз в 10 мин ≈ <b>7 транз./сек</b>; решения: mini-blockchain, Bitcoin-NG), (2) <b>Утечка приватности</b> (транзакции можно связать с IP; решения: миксеры, <b>Zerocoin</b> скрывает отправителя, <b>Zerocash на zk-SNARKs</b> скрывает суммы и балансы), (3) <b>Selfish mining</b> (Eyal & Sirer: выгоден уже с <b>25%</b> мощности сети!).",
          },
        ],
        trap_en:
          "TRAPS: (1) Even a >50% Bitcoin attacker CANNOT print new coins or steal others' coins — they can ONLY reverse their own recent spend! (2) Real Exam Q13: Bitcoin has LIMITED supply (NOT inflationary, NOT gold-backed, NOT unlimited!). (3) In Zheng Table 2, PoW tolerates <25% (selfish mining), and PoS/DPOS energy saving is 'Partial'!",
        trap_ru:
          "ЛОВУШКИ: (1) Даже атакующий с >50% мощности Bitcoin НЕ может напечатать монеты или украсть чужие — он может ТОЛЬКО отменить свой недавний платёж! (2) Экзамен Q13: предложение Bitcoin ОГРАНИЧЕНО (НЕ инфляционное, НЕ обеспечено золотом, НЕ бесконечно!). (3) В Таблице 2 Zheng порог PoW = <25% (selfish mining), а экономия энергии у PoS/DPOS = «Partial»!",
      },
      {
        title_en: "5 Phases of AI Evolution (AI Handout Ch. 5.2)",
        title_ru: "5 этапов эволюции ИИ (AI Handout гл. 5.2)",
        items: [
          {
            en: "<b>Phase 1 (Pre-1950s–1980s) Symbolic AI:</b> Dartmouth 1956, handcrafted rules (HKS, Prolog/Lisp, IBM Deep Blue). Brittle + 'knowledge acquisition bottleneck' → <b>AI winters</b>.",
            ru: "<b>Фаза 1 (до 1950-х – 1980-е) Символьный ИИ:</b> Дартмутская конференция 1956, правила вручную (HKS, Prolog/Lisp, IBM Deep Blue). Хрупкость и «узкое место приобретения знаний» → <b>«зимы ИИ»</b>.",
          },
          {
            en: "<b>Phase 2 (1980s–2000s) Machine Learning:</b> Backpropagation revived neural networks; statistical/probabilistic NLP replaced rigid grammar rules.",
            ru: "<b>Фаза 2 (1980-е – 2000-е) Машинное обучение:</b> алгоритм обратного распространения ошибки (backpropagation) возродил нейросети; статистический/вероятностный NLP заменил жёсткие грамматические правила.",
          },
          {
            en: "<b>Phase 3 (2010s) Deep Learning & Big Data:</b> Explosion of internet data + GPUs + deep neural architectures → surpassed humans on vision and speech (mostly discriminative/analytical).",
            ru: "<b>Фаза 3 (2010-е) Глубокое обучение и Big Data:</b> взрыв интернет-данных + видеокарты GPU + глубокие нейросети → превзошли людей в распознавании изображений и речи (в основном дискриминативный/аналитический ИИ).",
          },
          {
            en: "<b>Phase 4 (2020s) Generative AI & Foundation Models:</b> Transformer (2017), LLMs, ChatGPT (Nov 2022) → shifted from analyzing data to creating content (System 1, hallucinations).",
            ru: "<b>Фаза 4 (2020-е) Генеративный ИИ и базовые модели:</b> Transformer (2017), LLM, ChatGPT (ноябрь 2022) → сдвиг от анализа данных к созданию контента (Система 1, галлюцинации).",
          },
          {
            en: "<b>Phase 5 (Present/Future) Agentic AI & Large Reasoning Models:</b> System 2 deliberate reasoning (CoT, MCTS, RLHF, PRMs) + autonomous tool-using partners.",
            ru: "<b>Фаза 5 (настоящее и будущее) Агентный ИИ и большие рассуждающие модели:</b> осознанное рассуждение Системы 2 (CoT, MCTS, RLHF, PRMs) + автономные партнёры, умеющие пользоваться инструментами.",
          },
        ],
        trap_en:
          "Know why Phase 1 led to AI winters: 'knowledge acquisition bottleneck' and brittleness on ambiguous real-world tasks.",
        trap_ru:
          "Запомни, почему Фаза 1 привела к «зимам ИИ»: «knowledge acquisition bottleneck» (невозможно закодировать все правила вручную) и хрупкость на неоднозначных реальных задачах.",
      },
      {
        title_en:
          "Skill Acquisition Theory & The Performance Leveling Effect (Varone, Bolici & Crowston, 2025)",
        title_ru:
          "Теория освоения навыков и эффект выравнивания (Varone, Bolici & Crowston, 2025 — статья самих преподавателей!)",
        items: [
          {
            en: "<b>3-Stage Skill Acquisition Theory (Anderson / DeKeyser):</b> (1) <b>Declarative knowledge</b> ('knowledge THAT' — conscious facts, fragile!), (2) <b>Proceduralization via deliberate practice</b> ('knowledge HOW' — power law learning curve), (3) <b>Automatization / Overlearning</b> (fast procedural memory — <b>resists skill decay!</b>). <i>Novices with only declarative knowledge risk complete skill loss!</i>",
            ru: "<b>3 этапа освоения навыков (Anderson / DeKeyser):</b> (1) <b>Декларативное знание</b> («знаю ЧТО» — осознаваемые факты, очень хрупкое!), (2) <b>Процедурализация через осознанную практику (deliberate practice)</b> («знаю КАК» — степенная кривая обучения), (3) <b>Автоматизация / переобучение (overlearning)</b> (быстрая процедурная память — <b>устойчива к угасанию навыка!</b>). <i>Новички, владеющие лишь декларативными знаниями, рискуют полностью потерять навык!</i>",
          },
          {
            en: "<b>Dreyfus (2004) 5 Expertise Stages:</b> (1) <b>Novice</b> (context-free rules, detached), (2) <b>Advanced Beginner</b> (situational guidelines), (3) <b>Competent</b> (plans/perspectives + <b>emotional involvement</b> in success/failure — crucial for growth!), (4) <b>Proficient</b> (intuitively sees what matters, still consciously deliberates action), (5) <b>Expert</b> (intuitively knows BOTH what & how).",
            ru: "<b>5 стадий мастерства Дрейфуса (2004):</b> (1) <b>Novice / Новичок</b> (правила вне контекста, отстранённость), (2) <b>Advanced Beginner / Продвинутый новичок</b> (ситуативные ориентиры), (3) <b>Competent / Компетентный</b> (планирование, выбор ракурса + <b>эмоциональная вовлечённость</b> в успех/провал — критически важна для роста!), (4) <b>Proficient / Опытный</b> (интуитивно видит главное, но ещё осознанно обдумывает действие), (5) <b>Expert / Эксперт</b> (интуитивно знает И ЧТО делать, И КАК).",
          },
          {
            en: "<b>3 Zones (AI Capability vs. Human Skill):</b> (1) <b>Human Substitution Area</b> (`AI > Human`) → high risk of <b>skill development failure</b> (hits <b>novices</b> hardest!); (2) <b>Uncertainty Area</b> (`AI ≈ Human`) → mixed/ambiguous; (3) <b>Human Augmentation Area</b> (`AI < Human`) → <b>experts</b> offload simple subtasks and upskill on complex ones.",
            ru: "<b>3 зоны (возможности ИИ vs навык человека):</b> (1) <b>Зона замещения человека (Human Substitution Area)</b> (`ИИ > Человек`) → высокий риск <b>провала развития навыков</b> (сильнее всего бьёт по <b>новичкам</b>!); (2) <b>Зона неопределённости (Uncertainty Area)</b> (`ИИ ≈ Человек`) → смешанный/неясный эффект; (3) <b>Зона аугментации (Human Augmentation Area)</b> (`ИИ < Человек`) → <b>эксперты</b> отдают ИИ простые подзадачи и растут на сложных.",
          },
          {
            en: "<b>AI-Performance Leveling Effect (AI-PLE):</b> AI gives novices 'AI-added expertise', boosting them close to expert performance (P1 → P2) — <b>Short-Term Gain</b> that narrows the novice–expert gap.",
            ru: "<b>Эффект выравнивания результатов (AI-PLE):</b> ИИ даёт новичкам «ИИ-добавленную экспертизу», резко поднимая их результат почти до уровня экспертов (с P1 до P2) — <b>краткосрочный выигрыш (Short-Term Gain)</b>, сглаживающий разрыв между новичками и профи.",
          },
          {
            en: "<b>Augmentation–Deskilling Paradox (ADP):</b> Relying on AI for basic tasks lets novices skip deliberate practice & proceduralization → <b>Long-Term Pain</b> (failure to build foundational skills needed to become future experts!).",
            ru: "<b>Парадокс аугментации и десквалификации (ADP):</b> опора на ИИ в базовых задачах заставляет новичков пропускать осознанную практику и процедурализацию → <b>долгосрочная боль (Long-Term Pain)</b> (провал формирования базовых компетенций, нужных чтобы стать будущими экспертами!).",
          },
          {
            en: "<b>AI Capability Loss:</b> Gap between optimal AI output (P2) and actual suboptimal output (P3) when users lack domain skill, <b>effective prompting</b> (problem decomposition), or <b>critical output evaluation</b>. <b>Novices suffer MORE AI Capability Loss than experts!</b>",
            ru: "<b>Потеря потенциала ИИ (AI Capability Loss):</b> разрыв между идеальным результатом ИИ (P2) и фактическим субоптимальным результатом (P3), когда пользователю не хватает доменных знаний, <b>эффективного промптинга</b> (декомпозиции задачи) или <b>критической оценки вывода</b>. <b>Новички страдают от AI Capability Loss СИЛЬНЕЕ экспертов!</b>",
          },
        ],
        trap_en:
          "HIGHEST EXAM PROBABILITY: Notice the double twist for novices — novices get the BIGGEST leveling boost (AI-PLE), YET ALSO suffer the BIGGEST skill development failure risk AND the BIGGEST AI Capability Loss!",
        trap_ru:
          "МАКСИМАЛЬНЫЙ ШАНС НА ЭКЗАМЕНЕ: запомни двойной парадокс новичков — они получают САМЫЙ большой прирост от выравнивания (AI-PLE), но при этом несут САМЫЙ высокий риск не развить навыки (ADP) И САМУЮ большую потерю потенциала ИИ (AI Capability Loss)!",
      },
    ],
  },
  {
    id: "w6-bm-doi",
    week: "Week 6",
    badge: "BM, Ind 5.0 & DoI",
    title_en:
      "Business Models, Value Configurations, Industry 5.0 & Diffusion of Innovation",
    title_ru:
      "Бизнес-модели, конфигурации ценности, Индустрия 5.0 и диффузия инноваций",
    cards: [
      {
        title_en:
          "Business Models, BMC & Org Design (Fjeldstad & Snow 2018; Osterwalder & Pigneur)",
        title_ru:
          "Бизнес-модели, BMC и дизайн организации (Fjeldstad & Snow 2018; Osterwalder & Pigneur)",
        items: [
          {
            en: "<b>Fjeldstad & Snow (2018):</b> Based on Drucker (1954) & Forrester (1958). A business model has <b>5 core elements</b>: (1) Customers, (2) Value propositions, (3) Product/service offerings, (4) Value creation mechanisms, (5) Value appropriation mechanisms. <b>2 discourses:</b> <i>Operational</i> (how the firm creates & captures value today) vs. <i>Dynamic</i> (how it adapts BM over time). <b>Value configuration</b> is a contingency variable linking business model to <b>organization design</b>.",
            ru: "<b>Fjeldstad & Snow (2018):</b> опираются на Друкера (1954) и Форрестера (1958). У бизнес-модели <b>5 ключевых элементов</b>: (1) клиенты, (2) ценностные предложения, (3) продуктовые/сервисные предложения, (4) механизмы создания ценности, (5) механизмы присвоения ценности (прибыли). <b>2 дискурса:</b> <i>операционный</i> (как фирма создаёт и захватывает ценность сейчас) vs <i>динамический</i> (как адаптирует БМ со временем). <b>Конфигурация ценности</b> — ситуационная переменная, связывающая бизнес-модель с <b>дизайном организации</b>.",
          },
          {
            en: "<b>Business Model Canvas (Osterwalder & Pigneur — 9 Building Blocks):</b><br>• <i>Customer / Value side (Right):</i> <b>Customer Segments</b>, <b>Value Propositions</b> (center), <b>Channels</b>, <b>Customer Relationships</b>, <b>Revenue Streams</b>.<br>• <i>Infrastructure / Cost side (Left):</i> <b>Key Resources</b>, <b>Key Activities</b>, <b>Key Partnerships</b>, <b>Cost Structure</b>.",
            ru: "<b>Business Model Canvas (Osterwalder & Pigneur — 9 блоков):</b><br>• <i>Сторона клиента и ценности (Правая):</i> <b>Сегменты клиентов (CS)</b>, <b>Ценностные предложения (VP — центр)</b>, <b>Каналы (CH)</b>, <b>Отношения с клиентами (CR)</b>, <b>Потоки доходов (R$)</b>.<br>• <i>Сторона инфраструктуры и затрат (Левая):</i> <b>Ключевые ресурсы (KR)</b>, <b>Ключевые активности (KA)</b>, <b>Ключевые партнёры (KP)</b>, <b>Структура издержек (C$)</b>.",
          },
        ],
        trap_en:
          "Remember the 9 BMC blocks cleanly: Right brain = Value & Revenue (CS, VP, CH, CR, R$); Left brain = Efficiency & Cost (KR, KA, KP, C$). Also: 'own stores' = Owned + Indirect channel; volume-dependent pricing = Fixed 'Menu' Pricing!",
        trap_ru:
          "Запомни 9 блоков BMC чётко: правая часть — ценность и выручка (CS, VP, CH, CR, R$); левая — эффективность и издержки (KR, KA, KP, C$). Также: собственные магазины = Owned + Indirect канал; скидка за объём = Fixed Pricing!",
      },
      {
        title_en:
          "Value Chain vs. Value Shop vs. Value Network (Stabell & Fjeldstad, 1998)",
        title_ru:
          "Три конфигурации ценности: Chain, Shop, Network (Stabell & Fjeldstad, 1998)",
        items: [
          {
            en: "Built on <b>Thompson's (1967) 3 technologies</b> — Porter's Value Chain does NOT fit all industries (e.g., hospitals, consulting, insurance, or banks)!",
            ru: "Построено на <b>3 технологиях Томпсона (1967)</b> — цепочка ценности Портера НЕ подходит для всех отраслей (например, для больниц, консалтинга, страхования или банков)!",
          },
          {
            en: "<b>1. Value Chain</b> (<i>Long-linked</i> tech): <b>Transforms inputs into standardized products</b>. Logic: <b>Sequential</b> (Inbound logistics → Operations → Outbound → Marketing → Service). Drivers: Scale & capacity utilization. <i>Examples: Factory, car maker.</i>",
            ru: "<b>1. Value Chain / Цепочка ценности</b> (<i>длинносвязанная / long-linked</i> технология): <b>преобразует сырьё в стандартизированный продукт</b>. Логика: <b>последовательная</b> (входящая логистика → производство → исходящая логистика → маркетинг → сервис). Драйверы: масштаб и загрузка мощностей. <i>Примеры: завод, автопроизводитель.</i>",
          },
          {
            en: "<b>2. Value Shop</b> (<i>Intensive</i> tech): <b>Solves unique customer problems</b>. Logic: <b>Cyclical / spiralling</b> (Problem-finding → Problem-solving → Choice → Execution → Control/Evaluation). Key value driver: <b>Reputation</b>. <i>Examples: Consulting firm, hospital, law firm.</i>",
            ru: "<b>2. Value Shop / Мастерская ценности</b> (<i>интенсивная / intensive</i> технология): <b>решает уникальные проблемы клиента</b>. Логика: <b>циклическая / спиральная</b> (выявление проблемы → решение → выбор → исполнение → контроль/оценка). Главный драйвер ценности: <b>репутация</b>. <i>Примеры: консалтинг, больница, юридическая фирма.</i>",
          },
          {
            en: "<b>3. Value Network</b> (<i>Mediating</i> tech): <b>Links interdependent customers</b> (direct or indirect exchanges). Logic: <b>Simultaneous / parallel</b> (Network promotion & contract mgmt, Service provisioning, Infrastructure operation). Drivers: <b>Scale & capacity utilization</b> (broad user base + safe/stable connection flow). <i>Examples: Telecom, bank, insurance, Uber, Airbnb.</i>",
            ru: "<b>3. Value Network / Сеть ценности</b> (<i>посредническая / mediating</i> технология): <b>связывает взаимозависимых клиентов</b> (прямой или косвенный обмен). Логика: <b>одновременная / параллельная</b> (продвижение сети и контракты, предоставление сервиса, эксплуатация инфраструктуры). Драйверы: <b>масштаб и загрузка мощностей</b> (широкая база пользователей + безопасный и стабильный поток связей). <i>Примеры: телеком, банк, страхование, Uber, Airbnb.</i>",
          },
        ],
        trap_en:
          "REAL EXAM Q4 & Q9: 'Solving customer problems' = Value SHOP! 'Facilitating relationships among customers' = Value NETWORK! Trap: 'Every digital business is a Value Network' is FALSE!",
        trap_ru:
          "ЭКЗАМЕН Q4 и Q9: «решение проблем клиентов» = Value SHOP! «Облегчение связей между клиентами» = Value NETWORK! Ловушка: утверждение «любой цифровой бизнес — это Value Network» НЕВЕРНО!",
      },
      {
        title_en: "IoT & Industry 5.0 (Leng et al., 2022)",
        title_ru: "Интернет вещей (IoT) и Индустрия 5.0 (Leng et al., 2022)",
        items: [
          {
            en: "<b>Evolution:</b> 1.0 (Steam) → 2.0 (Electricity / mass assembly) → 3.0 (IT / automation) → <b>4.0</b> (IoT + Cyber-Physical Systems [IT+OT], tech-driven mass customization & profit, neglecting human/social metrics) → <b>5.0</b> (<b>value-driven</b> symbiotic Human-Cyber-Physical Systems).",
            ru: "<b>Эволюция:</b> 1.0 (пар) → 2.0 (электричество и конвейер) → 3.0 (IT и автоматизация) → <b>4.0</b> (IoT + киберфизические системы [IT+OT], технократичная массовая кастомизация и прибыль в ущерб социальным и экологическим метрикам) → <b>5.0</b> (<b>ценностно-ориентированные</b> симбиотические человеко-киберфизические системы).",
          },
          {
            en: "<b>3 Leading Characteristics (Core Values) of Industry 5.0:</b> (1) <b>Human-centricity</b> (worker well-being & human-robot collaboration at the center — NOT replacing all humans!), (2) <b>Sustainability</b> (green, circular, low-carbon, balancing economy/environment/society), (3) <b>Resiliency</b> (robust against shocks and disruptions).",
            ru: "<b>3 главные характеристики (ценности) Индустрии 5.0:</b> (1) <b>Человекоцентричность (Human-centricity)</b> (благополучие работников и сотрудничество человека с роботами в центре — НЕ замена всех людей!), (2) <b>Устойчивость (Sustainability)</b> (зелёная, циркулярная, низкоуглеродная экономика при балансе экономики, экологии и общества), (3) <b>Резильентность (Resiliency)</b> (устойчивость к кризисам и сбоям).",
          },
          {
            en: "<b>Tri-dimension Architecture:</b> Technical dimension (cobots, Digital Twin, XR/Metaverse, Blockchain), Reality dimension, and Application dimension.",
            ru: "<b>Трёхмерная архитектура внедрения:</b> техническое измерение (коботы, цифровые двойники, XR/метавселенная, блокчейн), измерение реальности и прикладное измерение.",
          },
        ],
        trap_en:
          "Industry 5.0 does NOT replace Industry 4.0 and does NOT remove humans — it is a value-driven evolution putting human well-being, sustainability & resilience at the center of collaboration with smart tech.",
        trap_ru:
          "Индустрия 5.0 НЕ отменяет Индустрию 4.0 и НЕ убирает людей — это ценностно-ориентированная эволюция, ставящая человека, устойчивость и резильентность в центр взаимодействия с умными технологиями.",
      },
      {
        title_en:
          "Diffusion of Innovation Theory (Rogers, 1983 Ch. 1 & Varone Slides)",
        title_ru:
          "Теория диффузии инноваций (Rogers, 1983 гл. 1 и слайды Varone)",
        items: [
          {
            en: "<b>Core Definition:</b> Diffusion is a <b>special kind of communication</b> about new ideas — the process by which <b>(1) an innovation</b> is communicated through <b>(2) certain channels</b> over <b>(3) time</b> among members of <b>(4) a social system</b>. What matters is <b>PERCEIVED newness</b> (not objective newness!). Newness creates <b>uncertainty</b>; information reduces uncertainty.",
            ru: "<b>Ключевое определение:</b> диффузия — это <b>особый вид коммуникации</b> о новых идеях: процесс, в ходе которого <b>(1) инновация</b> передаётся через <b>(2) определённые каналы</b> во <b>(3) времени</b> среди членов <b>(4) социальной системы</b>. Важна именно <b>ВОСПРИНИМАЕМАЯ новизна</b> (а не объективный возраст идеи!). Новизна создаёт <b>неопределённость</b>, а информация снижает неопределённость.",
          },
          {
            en: "<b>5 Innovation Attributes:</b> (1) <b>Relative advantage</b> (perceived better than before — economic, prestige, convenience), (2) <b>Compatibility</b> (fits values, past experience, needs), (3) <b>Complexity</b> (hard to understand/use — <i>ONLY attribute that SLOWS adoption!</i>), (4) <b>Trialability</b> (can test on a limited basis → reduces uncertainty), (5) <b>Observability</b> (results visible to peers → triggers peer discussion/contagion).",
            ru: "<b>5 свойств инновации:</b> (1) <b>Относительное преимущество (Relative advantage)</b> (воспринимается лучше прежнего — выгода, престиж, удобство), (2) <b>Совместимость (Compatibility)</b> (совпадает с ценностями, опытом и потребностями), (3) <b>Сложность (Complexity)</b> (трудно понять/использовать — <i>ЕДИНСТВЕННОЕ свойство, которое ЗАМЕДЛЯЕТ принятие!</i>), (4) <b>Апробируемость (Trialability)</b> (можно ограниченно попробовать → снижает неопределённость), (5) <b>Наблюдаемость (Observability)</b> (результаты видны окружающим → запускает обсуждение и «заражение»).",
          },
          {
            en: "<b>Communication Channels:</b> Mass media = best for <i>awareness-knowledge</i>; interpersonal near-peers = best for <i>persuasion</i>. <b>Homophily</b> (similar people communicate more effectively, risk: echo chambers) vs. <b>Heterophily</b> (different people — some heterophily is <i>required</i> to pass new ideas across groups / strength of weak ties).",
            ru: "<b>Каналы коммуникации:</b> СМИ лучше всего создают первичную осведомлённость (knowledge); личное общение с равными (near-peers) лучше всего убеждает (persuasion). <b>Гомофилия</b> (похожие люди общаются эффективнее, риск: эхо-камеры) vs <b>Гетерофилия</b> (разные люди — доля гетерофилии <i>необходима</i>, чтобы в группу вообще пришла новая идея / сила слабых связей).",
          },
          {
            en: "<b>Time (3 aspects):</b><br>• <b>5 Decision Stages:</b> Knowledge → Persuasion → Decision (Adopt/Reject) → Implementation (<i>re-invention</i>) → Confirmation (<i>discontinuance</i> possible).<br>• <b>5 Adopter Categories:</b> Innovators → Early Adopters → Early Majority → Late Majority → Laggards.<br>• <b>Rate of adoption:</b> Follows an <b>S-shaped curve</b>.<br>• <b>Innovation-Decision Types:</b> <b>Optional</b> (individual), <b>Collective</b> (consensus, all conform), <b>Authoritative</b> (few with power/status — fastest, often circumvented), + <b>Contingent</b> (combined).",
            ru: "<b>Время (3 аспекта):</b><br>• <b>5 стадий решения:</b> Knowledge (знание) → Persuasion (убеждение) → Decision (принятие/отказ) → Implementation (внедрение, тут происходит <i>re-invention</i>) → Confirmation (подтверждение, возможен отказ — <i>discontinuance</i>).<br>• <b>5 категорий принимающих (Adopters):</b> Innovators → Early Adopters → Early Majority → Late Majority → Laggards.<br>• <b>Скорость принятия:</b> следует <b>S-образной кривой</b>.<br>• <b>Типы решений:</b> <b>Optional</b> (личное), <b>Collective</b> (консенсус, все обязаны следовать), <b>Authoritative</b> (принимает узкий круг власти — быстрее всех, но часто саботируется) + <b>Contingent</b> (комбинированное).",
          },
          {
            en: "<b>Social System:</b> <b>Structure</b> (patterned arrangements), <b>System Norms</b> (range of tolerable behavior serving as a standard — <b>NOT legally binding!</b>), <b>Opinion Leaders</b> (<i>informal</i> influence; more exposed to external comm, more cosmopolite, higher status, more innovative within norms) & <b>Change Agents</b>. Consequences: Desirable/Undesirable, Anticipated/Unanticipated, Direct/Indirect.",
            ru: "<b>Социальная система:</b> <b>структура</b> (упорядоченные связи элементов), <b>нормы системы (System Norms)</b> (диапазон допустимого поведения как стандарт — <b>НЕ имеют юридической силы!</b>), <b>лидеры мнений (Opinion Leaders)</b> (<i>неформальное</i> влияние; больше внешних контактов, более космополитичны, выше статус, инновационнее в рамках норм) и <b>агенты перемен (Change Agents)</b>. Последствия бывают: желательные/нежелательные, ожидаемые/неожиданные, прямые/косвенные.",
          },
        ],
        trap_en:
          "REAL EXAM Q6 & Q10: (1) Diffusion = special kind of COMMUNICATION (do NOT pick the TAM option about PU & PEOU!). (2) System's norms = tolerable behavior standard, NOT legally binding! (3) Complexity is the ONLY attribute negatively related to adoption!",
        trap_ru:
          "ЭКЗАМЕН Q6 и Q10: (1) Диффузия = особый вид КОММУНИКАЦИИ (НЕ выбирай вариант про PU и PEOU — это TAM!). (2) System's norms = стандарт допустимого поведения, НЕ юридический закон! (3) Complexity — ЕДИНСТВЕННОЕ свойство, замедляющее диффузию!",
      },
    ],
  },
  {
    id: "w7-tam",
    week: "Week 7",
    badge: "TAM & UTAUT",
    title_en: "Technology Acceptance: TAM (Davis) & UTAUT (Venkatesh et al.)",
    title_ru: "Принятие технологий: модели TAM и UTAUT",
    cards: [
      {
        title_en:
          "Diffusion (Macro) vs. Acceptance (Micro) & Original TAM (Davis, 1989 / '1981')",
        title_ru:
          "Диффузия (макро) vs Принятие (микро) + оригинальная TAM (Davis, 1989 / «1981»)",
        items: [
          {
            en: "<b>Connection:</b> <b>Rogers (DoI)</b> explains the <i>macro/social</i> spread of an innovation across a social system over time. <b>TAM (Davis)</b> zooms into the <i>micro/individual</i> psychological decision to accept and use a specific IT system.",
            ru: "<b>Связь моделей:</b> <b>Rogers (DoI)</b> объясняет <i>макро/социальное</i> распространение инновации в обществе во времени. <b>TAM (Davis)</b> фокусируется на <i>микро/индивидуальном</i> психологическом решении принять и использовать конкретную IT-систему.",
          },
          {
            en: "<b>Perceived Usefulness (PU):</b> <i>'The degree to which a person believes that using a particular system would <b>enhance his or her job performance</b>.'</i>",
            ru: "<b>Воспринимаемая полезность (PU):</b> <i>«степень, в которой человек верит, что использование конкретной системы <b>улучшит его рабочую эффективность</b>».</i>",
          },
          {
            en: "<b>Perceived Ease of Use (PEOU):</b> <i>'The degree to which a person believes that using a particular system would be <b>free of effort</b>.'</i>",
            ru: "<b>Воспринимаемая простота использования (PEOU):</b> <i>«степень, в которой человек верит, что использование конкретной системы будет <b>свободным от усилий (лёгким)</b>».</i>",
          },
          {
            en: "<b>Key Empirical Finding (Davis 1989, 152 users, 2 studies):</b> Both PU and PEOU correlate with usage, but <b>PU is a SIGNIFICANTLY STRONGER predictor</b> (r = .63 / .85) than PEOU (r = .45 / .59). Moreover, <b>PEOU acts as a causal antecedent to PU</b> (an easier system feels more useful — no amount of ease-of-use saves a useless tool!).",
            ru: "<b>Главный эмпирический вывод (Davis 1989, 152 пользователя, 2 исследования):</b> и PU, и PEOU коррелируют с использованием, но <b>PU — ЗНАЧИТЕЛЬНО БОЛЕЕ СИЛЬНЫЙ предиктор</b> (r = .63 / .85), чем PEOU (r = .45 / .59). Более того, <b>PEOU выступает причинной предпосылкой для PU</b> (более простая система кажется полезнее — но никакое удобство не спасёт бесполезный инструмент!).",
          },
        ],
        trap_en:
          "REAL EXAM Q9 TRAP: They swap the definitions of PU and PEOU! Memorize: PU = job PERFORMANCE; PEOU = FREE OF EFFORT (NOT 'fun', NOT 'meets expectations'). Note: syllabus calls the file Davis (1981), actual MISQ publication is Davis (1989) — same paper!",
        trap_ru:
          "ЛОВУШКА ЭКЗАМЕНА Q9: определения PU и PEOU меняют местами! Запомни: PU = job PERFORMANCE (польза в работе), PEOU = FREE OF EFFORT (без усилий — НЕ «весело» и НЕ «оправдывает ожидания»). Файл в силлабусе назван Davis (1981), реальный год публикации — 1989!",
      },
      {
        title_en:
          "UTAUT — Unified Theory of Acceptance & Use of Technology (Venkatesh et al., 2003)",
        title_ru:
          "UTAUT — объединённая теория принятия технологий (Venkatesh et al., 2003)",
        items: [
          {
            en: "<b>Why UTAUT?</b> Reviewed & compared <b>8 competing models</b> (TRA, TAM, Motivational Model, TPB, C-TAM-TPB, MPCU, IDT [Rogers], Social Cognitive Theory) which individually explained 17–53% of variance. Unified them into <b>UTAUT</b> → explains <b>~70% of variance</b> (adjusted R² = 69–70%)!",
            ru: "<b>Зачем создали UTAUT?</b> Авторы сравнили <b>8 конкурирующих моделей</b> (TRA, TAM, MM, TPB, C-TAM-TPB, MPCU, IDT Роджерса, SCT), каждая из которых объясняла лишь 17–53% дисперсии, и объединили их в <b>UTAUT</b>, объясняющую <b>~70% дисперсии</b> (adjusted R² = 69–70%)!",
          },
          {
            en: "<b>4 Core Determinants:</b><br>1. <b>Performance Expectancy (PE)</b> (≈ PU / Relative advantage) → strongest predictor of <b>Behavioral Intention</b>.<br>2. <b>Effort Expectancy (EE)</b> (≈ PEOU / Complexity) → drives <b>Behavioral Intention</b> (stronger early on, fades with experience).<br>3. <b>Social Influence (SI)</b> (important others think you should use it) → drives <b>Behavioral Intention</b> (mainly in <b>mandatory</b> settings, early experience!).<br>4. <b>Facilitating Conditions (FC)</b> (org & technical infrastructure supports use) → drives <b>USE BEHAVIOR DIRECTLY</b> (does <b>NOT</b> significantly affect Behavioral Intention!).",
            ru: "<b>4 ключевых детерминанта:</b><br>1. <b>Performance Expectancy (PE — ожидаемая польза)</b> (≈ PU / Relative advantage) → сильнейший предиктор <b>намерения (Behavioral Intention)</b>.<br>2. <b>Effort Expectancy (EE — ожидаемая лёгкость)</b> (≈ PEOU / Complexity) → влияет на <b>намерение</b> (сильнее вначале, угасает с опытом).<br>3. <b>Social Influence (SI — социальное влияние)</b> (значимые люди считают, что надо пользоваться) → влияет на <b>намерение</b> (главным образом в <b>обязательных / mandatory</b> условиях и на раннем этапе!).<br>4. <b>Facilitating Conditions (FC — поддерживающая инфраструктура)</b> (организационная и тех. поддержка) → влияет <b>НАПРЯМУЮ на реальное использование (Use Behavior)</b> и <b>НЕ</b> влияет значимо на намерение!",
          },
          {
            en: "<b>4 Moderators:</b> <b>Gender</b> (PE, EE, SI), <b>Age</b> (all 4), <b>Experience</b> (EE↓, SI↓, FC↑), and <b>Voluntariness of Use</b> (ONLY Social Influence!). Attitude, Self-Efficacy, and Anxiety were explicitly <b>dropped</b> as direct predictors of Behavioral Intention.",
            ru: "<b>4 модератора:</b> <b>Пол</b> (PE, EE, SI), <b>Возраст</b> (все 4), <b>Опыт</b> (снижает EE и SI, но повышает FC!) и <b>Добровольность (Voluntariness)</b> (модерирует ТОЛЬКО Social Influence!). Attitude, Self-Efficacy и Anxiety официально <b>исключены</b> из прямых предикторов намерения.",
          },
        ],
        trap_en:
          "CLASSIC UTAUT MCQ TRAPS: (1) Facilitating Conditions affects USE BEHAVIOR directly, NOT Behavioral Intention! (2) Social Influence matters mainly in MANDATORY settings (not voluntary). (3) Attitude, Self-Efficacy, and Anxiety are NOT direct BI determinants in UTAUT!",
        trap_ru:
          "КЛАССИЧЕСКИЕ ЛОВУШКИ UTAUT: (1) Facilitating Conditions влияет напрямую на Use Behavior, а НЕ на Behavioral Intention! (2) Social Influence напрямую работает в MANDATORY-среде. (3) Attitude, Self-Efficacy и Anxiety ИСКЛЮЧЕНЫ из прямых предикторов намерения!",
      },
    ],
  },
  {
    id: "w8-platforms",
    week: "Week 8",
    badge: "Platforms & Cases",
    title_en:
      "AS-IS vs. TO-BE Case Analysis, Pipelines → Platforms & Network Effects",
    title_ru:
      "Анализ кейсов (AS-IS vs TO-BE), переход от конвейеров к платформам и сетевые эффекты",
    cards: [
      {
        title_en:
          "Pipelines vs. Platforms & 3 Strategic Shifts (Van Alstyne et al. 2016; Parker et al. 2016)",
        title_ru:
          "Конвейеры (Pipelines) vs Платформы и 3 стратегических сдвига",
        items: [
          {
            en: "<b>Pipeline business:</b> Linear value chain (inputs → transform → push product to customer). Driven by <b>supply-side economies of scale</b> (lower unit cost at scale). Examples: traditional hotel (Marriott), taxi fleet, Nokia.",
            ru: "<b>Конвейерный бизнес (Pipeline):</b> линейная цепочка ценности (сырьё → переработка → продажа продукта клиенту). Двигатель — <b>экономия от масштаба со стороны предложения (supply-side)</b> (ниже себестоимость). Примеры: отели Marriott, таксопарки, Nokia.",
          },
          {
            en: "<b>Platform business:</b> Connects external <b>producers</b> and <b>consumers</b> in high-value exchanges (two-sided / multi-sided markets). Chief assets = <b>information, interactions & community</b>. Driven by <b>demand-side economies of scale = Network Effects</b>. Examples: Apple iPhone + App Store (captured 92% of mobile industry profits by 2015!), Airbnb, Uber, Alibaba.",
            ru: "<b>Платформенный бизнес (Platform):</b> связывает внешних <b>производителей</b> и <b>потребителей</b> в ценных обменах (двусторонние/многосторонние рынки). Главные активы — <b>информация, взаимодействия и сообщество</b>. Двигатель — <b>экономия от масштаба со стороны спроса = сетевые эффекты</b>. Примеры: Apple iPhone + App Store (забрал 92% прибыли мобильной индустрии к 2015!), Airbnb, Uber, Alibaba.",
          },
          {
            en: "<b>3 Key Shifts (Pipeline → Platform):</b><br>1. <b>From Resource Control → Resource Orchestration</b> (network of users & their cars/rooms/apps is the hard-to-copy asset, not owned inventory).<br>2. <b>From Internal Optimization → External Interaction</b> (value comes from facilitating external exchanges; <b>'Networks invert the firm'</b> — turning the firm inside out!).<br>3. <b>From Customer Value → Ecosystem Value</b> (maximize total circular ecosystem value, sometimes subsidizing one side to attract the other).",
            ru: "<b>3 ключевых сдвига (Pipeline → Platform):</b><br>1. <b>От контроля ресурсов → к оркестрации ресурсов</b> (труднокопируемый актив — это сообщество и ресурсы участников [машины, квартиры, приложения], а не собственные склады).<br>2. <b>От внутренней оптимизации → к внешним взаимодействиям</b> (ценность создаётся через организацию внешних обменов; <b>«сети выворачивают фирму наизнанку»</b>!).<br>3. <b>От ценности одного клиента → к ценности всей экосистемы</b> (максимизация общей ценности циклической экосистемы, иногда субсидируя одну сторону ради привлечения другой).",
          },
          {
            en: "<b>4 Ecosystem Roles:</b> <b>Owners</b> (control IP & governance), <b>Providers</b> (user interface, e.g., Android phone makers), <b>Producers</b> (create offerings), <b>Consumers</b> (use offerings). Roles can swap (<i>accretive</i>, e.g., Uber rider becomes driver) or turn hostile (<i>depletive</i>, e.g., Zynga leaving Facebook, Netflix extracting value from telecoms).",
            ru: "<b>4 роли в экосистеме:</b> <b>Владельцы (Owners)</b> (контролируют IP и правила/governance), <b>Провайдеры (Providers)</b> (интерфейс с пользователями, например производители Android-смартфонов), <b>Производители (Producers)</b> (создают предложения), <b>Потребители (Consumers)</b> (используют их). Участники могут меняться ролями (<i>accretive</i> — добавляют ценность, как пассажир Uber, ставший водителем) или начать конкурировать (<i>depletive</i> — отбирают ценность, как Zynga на Facebook или Netflix у телекомов).",
          },
        ],
        trap_en:
          "Firms CAN be BOTH pipeline and platform (e.g., Apple sells iPhone hardware [pipeline] + runs App Store [platform]). Porter's 5 Forces treats external actors as depletive; on platforms they can be ACCRETIVE (value-adding)!",
        trap_ru:
          "Фирма МОЖЕТ совмещать pipeline и platform (пример: Apple продаёт iPhone как pipeline и управляет App Store как platform). У Портера внешние силы всегда отбирают ценность (depletive), а на платформах они часто ДОБАВЛЯЮТ её (accretive)!",
      },
      {
        title_en: "Core Interaction, 4 Network Effects, Governance & Metrics",
        title_ru:
          "Ядро взаимодействия, 4 типа сетевых эффектов, управление и метрики",
        items: [
          {
            en: "<b>Core Interaction (Parker Ch. 3):</b> The #1 exchange creating value — defined by <b>3 elements</b>: <b>Participants</b> + <b>Value Unit</b> (most crucial!) + <b>Filter</b> (delivers right value unit to right user). Platform performs <b>3 functions</b>: <b>Pull</b> (attract users, solve chicken-and-egg), <b>Facilitate</b> (tools/rules lowering friction), <b>Match</b> (data-driven pairing).",
            ru: "<b>Ключевое взаимодействие (Core Interaction, Parker гл. 3):</b> главный обмен, создающий ценность, состоит из <b>3 элементов</b>: <b>Участники</b> + <b>Единица ценности (Value Unit — главная!)</b> + <b>Фильтр</b> (доставляет нужную единицу нужному пользователю). Платформа выполняет <b>3 функции</b>: <b>Pull</b> (привлечь стороны, решить проблему «курицы и яйца»), <b>Facilitate</b> (инструменты и правила для снижения трения), <b>Match</b> (точное сведение сторон на основе данных).",
          },
          {
            en: "<b>4 Types of Network Effects:</b><br>• <b>Positive same-side:</b> more users on Side A help Side A (WhatsApp, Xbox gamers).<br>• <b>Negative same-side:</b> too many sellers/drivers compete with each other → congestion.<br>• <b>Positive cross-side:</b> more drivers → shorter wait for riders → more riders → more earnings for drivers (Uber, Airbnb).<br>• <b>Negative cross-side:</b> too many ads/spam/bad listings drive consumers away (e.g., <b>Chatroulette</b> collapsed from unfettered access / noise!).",
            ru: "<b>4 типа сетевых эффектов:</b><br>• <b>Позитивный односторонний (same-side +):</b> рост пользователей на стороне A помогает стороне A (WhatsApp, игроки Xbox).<br>• <b>Негативный односторонний (same-side −):</b> слишком много продавцов/водителей конкурируют друг с другом → перегрузка.<br>• <b>Позитивный перекрёстный (cross-side +):</b> больше водителей → меньше ожидание для пассажиров → больше пассажиров → выше доход водителей (Uber, Airbnb).<br>• <b>Негативный перекрёстный (cross-side −):</b> избыток рекламы, спама или плохого поведения отпугивает пользователей (пример: крах <b>Chatroulette</b> из-за отсутствия правил и «шума»!).",
          },
          {
            en: "<b>Cure for Negative Network Effects = Curation & Governance:</b> Balance <b>Open Architecture</b> (access to tools/APIs) vs. <b>Open Governance</b> (who sets rules & shares rewards). Too open = noise/collapse; too closed = no innovation. (Note: Rupert Murdoch killed <b>Myspace</b> by managing it top-down like a pipeline newspaper!)",
            ru: "<b>Лекарство от негативных сетевых эффектов = Курирование (Curation) и Governance:</b> нужен баланс между <b>открытой архитектурой</b> (доступ к API/инструментам) и <b>открытым управлением</b> (кто задаёт правила и делит доходы). Слишком открыто = шум и крах; слишком закрыто = нет инноваций. (Пример: Руперт Мёрдок погубил <b>Myspace</b>, управляя им сверху вниз как традиционной газетой-конвейером!)",
          },
          {
            en: "<b>4 Platform Metrics:</b> (1) <b>Interaction failure</b> ('no cars available' triggers downward spiral!), (2) <b>Engagement</b> (DAU/MAU), (3) <b>Match quality</b>, (4) <b>Negative network effects</b>.",
            ru: "<b>4 метрики платформ:</b> (1) <b>Сбой взаимодействия (Interaction failure)</b> («нет свободных машин» запускает нисходящую спираль!), (2) <b>Вовлечённость (Engagement)</b> (DAU/MAU), (3) <b>Качество мэтчинга (Match quality)</b>, (4) <b>Негативные сетевые эффекты</b>.",
          },
          {
            en: "<b>AS-IS vs. TO-BE Case Method:</b> Map current business model/processes (AS-IS: linear bottlenecks, fixed assets, poor match) → redesign into TO-BE (core interaction, curation, network effects, data spillovers, clear governance).",
            ru: "<b>Метод анализа кейсов AS-IS vs TO-BE:</b> сначала описать текущую модель и процессы (AS-IS: линейные узкие места, тяжёлые активы, плохой мэтчинг) → затем перепроектировать в целевую модель TO-BE (core interaction, курирование, сетевые эффекты, спилловеры данных, чёткий governance).",
          },
        ],
        trap_en:
          "Ensure VALUE of core interactions BEFORE chasing VOLUME! Launch narrow (like Facebook at Harvard) then expand. And remember: Network effects ≠ brand effects or price cuts.",
        trap_ru:
          "Сначала обеспечь ЦЕННОСТЬ ключевого взаимодействия, и только потом гонись за ОБЪЁМОМ! Запускайся узко (как Facebook в Гарварде), потом расширяйся. И помни: сетевые эффекты ≠ эффект бренда или скидки.",
      },
    ],
  },
  {
    id: "w9-11-game",
    week: "Weeks 9 & 11",
    badge: "Prototyping & Applied",
    title_en:
      "Gamification, Prototyping, Cost of Late Failures, MVP, Double Diamond & HR/AI",
    title_ru:
      "Геймификация, прототипирование, цена поздних ошибок, MVP, Double Diamond и HR/ИИ",
    cards: [
      {
        title_en:
          "Prototyping, Cost of Late Failures & Managerial Game (Week 9)",
        title_ru:
          "Прототипирование, цена поздних ошибок и управленческая игра (Неделя 9)",
        items: [
          {
            en: "<b>Why Gamification?</b> Managerial games simulate real organizational pressure (scarce time, scarce materials, coordination, leadership, communication) in a safe environment to expose hidden biases and group dynamics.",
            ru: "<b>Зачем геймификация?</b> Управленческие игры моделируют реальное давление в организации (дефицит времени и ресурсов, координация, лидерство, коммуникация) в безопасной среде, чтобы наглядно вскрыть скрытые искажения и групповую динамику.",
          },
          {
            en: "<b>The Cost of Late Failures:</b> Fixing a mistake during early sketching/prototyping is cheap; discovering a flaw right before launch (or after building a full product) is <b>exponentially more expensive</b> and often fatal.",
            ru: "<b>Цена поздних ошибок:</b> исправить ошибку на этапе раннего наброска или прототипа почти бесплатно; обнаружить фатальный изъян перед самым запуском (или после полной разработки продукта) <b>экспоненциально дороже</b> и часто смертельно для проекта.",
          },
          {
            en: "<b>Classic Lesson (Marshmallow Challenge / Iterative Prototyping):</b> Teams that spend 90% of their scarce time debating one 'perfect plan' and test only at the last second usually collapse when putting the real constraint (the marshmallow) on top. Teams that build fast, crude prototypes from minute 1 fail cheaply, learn early, and win!",
            ru: "<b>Классический урок (Marshmallow Challenge / итеративное прототипирование):</b> команды, которые тратят 90% ограниченного времени на обсуждение одного «идеального плана» и проверяют его в последнюю секунду, обычно рушатся под реальной нагрузкой (зефиркой наверху). Команды, строящие быстрые грубые прототипы с первой минуты, ошибаются дёшево, учатся рано и побеждают!",
          },
          {
            en: "<b>Group Dynamics under Scarcity:</b> Clear role coordination beats status-fighting ('invisible power struggles' waste time); psychological safety encourages testing assumptions early.",
            ru: "<b>Групповая динамика при дефиците ресурсов:</b> чёткая координация ролей побеждает борьбу за статус («невидимая борьба за лидерство» сжигает время); психологическая безопасность помогает раньше проверять гипотезы.",
          },
        ],
        trap_en:
          "Connect Week 9 directly to Lean Startup (MVP) and Design Thinking (Double Diamond) if asked an open question on prototyping or innovation process!",
        trap_ru:
          "Если попадётся открытый вопрос про прототипирование или инновационный процесс — обязательно свяжи Неделю 9 с MVP (Lean Startup) и Double Diamond!",
      },
      {
        title_en:
          "Lean Startup (MVP), Double Diamond & Strategic Alignment (Past Exam Classics)",
        title_ru:
          "Lean Startup (MVP), Double Diamond и Strategic Alignment (классика прошлых экзаменов)",
        items: [
          {
            en: "<b>MVP — Minimum Viable Product (Eric Ries, Lean Startup):</b> <i>'A version of a new product that allows a team to collect the <b>maximum amount of validated learning</b> about customers with the <b>least effort</b>.'</i> Works through the <b>Build → Measure → Learn</b> loop (test hypotheses cheaply before big investment!).",
            ru: "<b>MVP — минимально жизнеспособный продукт (Эрик Рис, Lean Startup):</b> <i>«версия нового продукта, которая позволяет команде собрать <b>максимум подтверждённого знания (validated learning)</b> о клиентах с <b>наименьшими усилиями</b>».</i> Работает через цикл <b>Build → Measure → Learn</b> (дёшево проверять гипотезы до крупных инвестиций!).",
          },
          {
            en: "<b>Double Diamond (Design Thinking):</b> 4 alternating stages: <b>1. Discover (Diverge — explore problem)</b> → <b>2. Define (Converge — narrow problem)</b> → <b>3. Develop (Diverge — explore solutions)</b> → <b>4. Deliver (Converge — narrow to final solution)</b>. Notice: <b>Divergence = 1st & 3rd stages</b>; <b>Convergence = 2nd & 4th stages</b>!",
            ru: "<b>Double Diamond (Дизайн-мышление):</b> 4 чередующихся этапа: <b>1. Discover (Дивергенция — исследование проблемы)</b> → <b>2. Define (Конвергенция — сужение и формулировка проблемы)</b> → <b>3. Develop (Дивергенция — поиск вариантов решений)</b> → <b>4. Deliver (Конвергенция — выбор финального решения)</b>. Запомни: <b>Дивергенция = 1-й и 3-й этапы</b>; <b>Конвергенция = 2-й и 4-й этапы</b>!",
          },
          {
            en: "<b>Strategic Alignment / Business Ecosystem Framework:</b> The <b>first divergent phase</b> aims to let actors <b>share perspectives to identify/create shared ideas</b> (NOT to force immediate consensus or create manipulative coalitions!).",
            ru: "<b>Strategic Alignment / Business Ecosystem Framework:</b> <b>первая дивергентная фаза</b> нужна для того, чтобы акторы <b>обменялись взглядами и выявили/создали общие идеи</b> (а НЕ навязали мгновенный консенсус и НЕ создавали манипулятивные коалиции!).",
          },
          {
            en: "<b>Applied AI & HR in Real Organizations (Week 11):</b> Real business AI projects fail when treated as pure IT rather than organizational redesign. Managers must align AI to specific high-value workflows, keep human oversight/accountability, redesign junior career paths to avoid deskilling, and manage change transparently.",
            ru: "<b>Прикладной ИИ и управление HR в реальных компаниях (Неделя 11):</b> реальные ИИ-проекты проваливаются, когда их считают чисто IT-внедрением вместо перепроектирования организации. Менеджеры должны встраивать ИИ в конкретные ценные рабочие процессы, сохранять контроль и ответственность человека, перестраивать обучение джуниоров против deskilling и прозрачно управлять изменениями.",
          },
        ],
        trap_en:
          "REAL EXAM Q8, Q10, Q11: (1) Double Diamond: Divergence = 1st & 3rd stages (NOT 1st for solutions!). (2) MVP: watch carefully if ALL options say 'sketch' or 'fully functional' → then answer is F/E (None of the other answers)! If one option has Eric Ries' exact 'validated learning + least effort' → pick THAT one!",
        trap_ru:
          "ЭКЗАМЕН Q8, Q10, Q11: (1) В Double Diamond дивергенция — 1-й (проблема!) и 3-й (решения!) шаги. (2) В вопросе про MVP проверяй каждый вариант: если все варианты говорят «просто эскиз» или «полностью готовый продукт» → правильный ответ E/F (None of the other answers)! Если есть точная формулировка про validated learning + least effort → выбирай её!",
      },
    ],
  },
];

window.DI_AUTHORS = [
  {
    id: "dumas2018",
    week: "Week 2–3",
    author: "Dumas et al. (2018)",
    title: "Fundamentals of Business Process Management (Ch. 1)",
    idea_en:
      "BPM is a continuous 6-phase discipline (Identify → Discover → Analyze → Redesign → Implement → Monitor) combining management and IT to optimize end-to-end processes.",
    idea_ru:
      "BPM — это непрерывная 6-фазная дисциплина (Identify → Discover → Analyze → Redesign → Implement → Monitor), объединяющая менеджмент и IT для оптимизации сквозных процессов.",
    terms: [
      "6 BPM Lifecycle Phases",
      "5 Core Processes",
      "Ford–Mazda (500→120)",
      "BPR ⊂ BPM",
      "Change Mgmt + Automation",
    ],
    trap_en:
      "Events have 0 duration; customers can be internal; Implementation = Change Mgmt + Automation (not IT alone); BPR is a subset of BPM.",
    trap_ru:
      "События имеют нулевую длительность; клиент может быть внутренним; Implementation = управление изменениями + автоматизация (не только IT); BPR — подмножество BPM.",
  },
  {
    id: "vombrocke2011",
    week: "Week 2–3",
    author: "vom Brocke & Schmiedel (2011)",
    title: "Towards a Conceptualisation of BPM-Culture",
    idea_en:
      "BPM requires cultural fit with a supportive BPM culture — conceptualized via Schein's Culture Triad: 7 invisible BPM values + 8 visible structures + 4 visible actions.",
    idea_ru:
      "Для успеха BPM нужно культурное соответствие с поддерживающей BPM-культурой, описанной через Триаду культуры Шейна: 7 невидимых ценностей BPM + 8 видимых структур + 4 видимых действия.",
    terms: [
      "Culture Triad",
      "7 BPM Values",
      "Customer = Effectiveness",
      "Leanness = Efficiency",
      "Cultural Fit",
    ],
    trap_en:
      "The 2011 paper derives 7 BPM values (NOT CERT — CERT appeared in 2013/14!). Process automation is classified as an Action, not a Structure.",
    trap_ru:
      "В статье 2011 года ровно 7 ценностей BPM (НЕ CERT — CERT вышли в 2013/14!). Process automation отнесена к Actions, а не к Structures.",
  },
  {
    id: "dooley1997",
    week: "Week 2",
    author: "Dooley (1997)",
    title: "A Complex Adaptive Systems Model of Organization Change",
    idea_en:
      "Complex Adaptive Organizations (self-organizing, diverse semi-autonomous agents) fit turbulent, unpredictable environments with high actor numerosity and high actor diversity.",
    idea_ru:
      "Сложные адаптивные организации (самоорганизующиеся, разнообразные полуавтономные агенты) подходят для турбулентной, непредсказуемой среды с высокой численностью и высоким разнообразием акторов.",
    terms: [
      "Complex Adaptive Org",
      "Turbulent Environment",
      "High Diversity & Numerosity",
    ],
    trap_en:
      "Real Exam Q3: if options say 'stable' or 'turbulent with LOW diversity/numerosity' → pick E (None of the other answers)!",
    trap_ru:
      "Реальный экзамен Q3: если варианты пишут «стабильная» или «турбулентная с НИЗКИМ разнообразием/численностью» → ответ E (None of the other answers)!",
  },
  {
    id: "dellacqua2026",
    week: "Week 4",
    author: "Dell'Acqua et al. (2026)",
    title:
      "Navigating the Jagged Technological Frontier (Org Science; 2023 WP)",
    idea_en:
      "BCG field experiment (758 consultants, GPT-4): AI boosts tasks (+12.2%), speed (+25.1%), and quality (+32%) INSIDE the jagged frontier, but DROPS correctness (-19 pp) OUTSIDE due to overreliance.",
    idea_ru:
      "Полевой эксперимент в BCG (758 консультантов, GPT-4): ВНУТРИ «рваной границы» ИИ повышает число задач (+12.2%), скорость (+25.1%) и качество (+32%), а ЗА границей точность ПАДАЕТ на 19 п.п. из-за слепого доверия.",
    terms: [
      "Jagged Frontier",
      "Inside (+32% qual)",
      "Outside (-19 pp)",
      "Centaurs vs Cyborgs*",
      "Falling Asleep at the Wheel",
    ],
    trap_en:
      "Prompt training ('GPT+overview') made accuracy WORSE outside the frontier (60% vs. 70.6%), and wrong answers looked MORE persuasive! (*Centaurs/Cyborgs moved to footnote citing Randazzo 2025).",
    trap_ru:
      "Тренинг промптов (GPT+overview) УХУДШИЛ точность за границей (60% vs 70.6%), а ошибочные ответы выглядели БОЛЕЕ убедительными! (*Термины Centaurs/Cyborgs в версии 2026 вынесены в сноску на Randazzo 2025).",
  },
  {
    id: "crowston2019",
    week: "Week 4",
    author: "Crowston & Bolici (2019) ⭐",
    title: "Impacts of Machine Learning on Work (HICSS)",
    idea_en:
      "'Automation of tasks ≠ automation of work.' Maps 5 patterns (L1–L2 non-auto; L3–4 Decision Support, L6 Blended, L10 Complete Automation) + Perrow's analyzability/exceptions + coordination dependencies.",
    idea_ru:
      "«Автоматизация задач ≠ автоматизация всей работы.» Выделяет 5 паттернов (L1–L2 без автоматизации; L3–4 Decision Support, L6 Blended, L10 Complete Automation) + матрицу анализируемости/исключений Перроу и зависимости координации.",
    terms: [
      "Task ≠ Work",
      "Decision Support / Blended / Complete",
      "Analyzability × Exceptions",
      "Peripheralization",
      "Automation Surprises",
    ],
    trap_en:
      "FIXED OLD NOTES ERROR: This paper is NOT about HCI/usability! It is about ML's impact on work and coordination. ML fits low analyzability + FEW exceptions.",
    trap_ru:
      "ИСПРАВЛЕНИЕ СТАРЫХ КОНСПЕКТОВ: эта статья НЕ про HCI/удобство интерфейса! Она про влияние ML на работу и координацию. ML подходит для низкой анализируемости и МАЛОГО числа исключений.",
  },
  {
    id: "crowston2025",
    week: "Week 4",
    author: "Crowston & Bolici (2025) ⭐",
    title: "Deskilling and Upskilling with AI Systems (iConf)",
    idea_en:
      "Reviews 12 empirical studies: explicitly interprets the levelling effect as DESKILLING. Critical output evaluation & editing (NOT prompting!) preserved expert advantage ('skill maintaining').",
    idea_ru:
      "Обзор 12 эмпирических исследований: авторы прямо трактуют эффект выравнивания как DESKILLING. Преимущество экспертов («skill maintaining») сохранялось благодаря критической оценке и редактированию вывода, а НЕ за счёт промптинга (0 из 12 статей!).",
    terms: [
      "Levelling = Deskilling",
      "Skill Maintaining",
      "Output Evaluation > Prompting",
      "Amdahl's Law",
      "Over-delegation Paradox",
    ],
    trap_en:
      "FIXED OLD NOTES ERROR: Focuses on deskilling vs. upskilling (not merely coordination). The ONLY clear upskilling study (Jia 2024) came from complete automation of a routine subtask.",
    trap_ru:
      "ИСПРАВЛЕНИЕ СТАРЫХ КОНСПЕКТОВ: статья именно про deskilling и upskilling. Единственный чистый пример upskilling (Jia 2024) возник благодаря полной автоматизации рутинной подзадачи.",
  },
  {
    id: "handa2025",
    week: "Week 4",
    author: "Handa et al. (2025)",
    title:
      "Which Economic Tasks are Performed with AI? (Anthropic Economic Index)",
    idea_en:
      "Analyzes 4M+ Claude Free/Pro chats: 37.2% coding/IT, 10.3% media/writing; peaks in Job Zone 4 (Bachelor's, 1.50×), drops in Zone 5 (0.58×); 57% Augmentative vs. 43% Automative.",
    idea_ru:
      "Анализ 4+ млн чатов Claude (только Free/Pro): 37.2% программирование/IT, 10.3% тексты/медиа; пик в Job Zone 4 (бакалавры, 1.50×), спад в Zone 5 (0.58×); 57% аугментация vs 43% автоматизация.",
    terms: [
      "4M+ Claude Chats",
      "57% Augmentative",
      "43% Automative",
      "Feedback Loop = Automative!",
      "Job Zone 4 Peak",
    ],
    trap_en:
      "FIXED OLD NOTES ERROR: NOT a paper about hallucinations! Biggest traps: 'Feedback Loop' is AUTOMATIVE (43%), Validation is the SMALLEST pattern, and API/Enterprise are excluded!",
    trap_ru:
      "ИСПРАВЛЕНИЕ СТАРЫХ КОНСПЕКТОВ: это НЕ статья про галлюцинации! Главные ловушки: Feedback Loop относится к AUTOMATIVE (43%), Validation — самая маленькая категория, а API и Enterprise не входят в выборку!",
  },
  {
    id: "dellermann2019",
    week: "Week 4",
    author: "Dellermann et al. (2019)",
    title: "Hybrid Intelligence (BISE)",
    idea_en:
      "Hybrid Intelligence combines HETEROGENEOUS agents (human intuitive System 1 + AI analytic System 2) to reach superior results neither gets alone AND continuously learn from each other (e.g., AlphaGo).",
    idea_ru:
      "Гибридный интеллект объединяет РАЗНОРОДНЫХ агентов (интуитивная Система 1 человека + аналитическая Система 2 ИИ), чтобы достигать результатов выше каждого по отдельности И непрерывно учиться друг у друга (пример: AlphaGo).",
    terms: [
      "Heterogeneous Agents",
      "Superior Results",
      "Bidirectional Co-Learning",
      "Moravec's Paradox",
      "Calibrate Trust",
    ],
    trap_en:
      "Collective Intelligence = homogeneous agents; Hybrid Intelligence = heterogeneous agents. Agent goals do NOT need to be aligned; trust must be CALIBRATED (not maximized)!",
    trap_ru:
      "Collective Intelligence = однородные агенты; Hybrid Intelligence = разнородные (человек + ИИ). Цели агентов НЕ обязаны совпадать; доверие надо КАЛИБРОВАТЬ, а не максимизировать!",
  },
  {
    id: "nakamoto2008",
    week: "Week 5",
    author: "Nakamoto (2008)",
    title: "Bitcoin: A Peer-to-Peer Electronic Cash System",
    idea_en:
      "Solves double-spending without banks using digital signature chains, public broadcasts, timestamp chains, Proof-of-Work (SHA-256, one-CPU-one-vote, longest chain), Merkle trees & SPV.",
    idea_ru:
      "Решает проблему двойной траты без банков через цепочку цифровых подписей, публичную рассылку, цепочку таймстемпов, Proof-of-Work (SHA-256, один CPU — один голос, самая длинная цепь), деревья Меркла и SPV.",
    terms: [
      "Double-Spending",
      "Proof-of-Work",
      "One-CPU-One-Vote",
      "Longest Chain",
      "Merkle Tree & SPV",
    ],
    trap_en:
      "Even a >50% CPU attacker CANNOT mint illegal coins or steal others' coins — they can ONLY reverse their own recent payment! Limited supply = inflation-free.",
    trap_ru:
      "Даже атакующий с >50% мощности CPU НЕ может напечатать новые монеты или украсть чужие — он может ТОЛЬКО отменить свой недавний платёж! Ограниченная эмиссия = без инфляции.",
  },
  {
    id: "zheng2018",
    week: "Week 5",
    author: "Zheng et al. (2018)",
    title: "Blockchain Challenges and Opportunities: A Survey",
    idea_en:
      "Defines 4 blockchain traits (decentralisation, persistency, anonymity, auditability), 3 types (public/consortium/private), 6 consensus protocols, and 3 technical challenges (scalability, privacy, selfish mining).",
    idea_ru:
      "Определяет 4 свойства блокчейна (децентрализация, персистентность, анонимность, аудитируемость), 3 типа (public/consortium/private), 6 алгоритмов консенсуса и 3 технические проблемы (масштабируемость, приватность, selfish mining).",
    terms: [
      "4 Traits",
      "Public / Consortium / Private",
      "PoW <25% Selfish Mining",
      "PBFT / Tendermint Permissioned",
      "Zerocash zk-SNARKs",
    ],
    trap_en:
      "In Zheng Table 2: PoW tolerates <25% (due to selfish mining), PoS/DPOS energy saving is 'Partial', and ONLY PBFT & Tendermint are permissioned.",
    trap_ru:
      "В Таблице 2 Zheng: PoW выдерживает <25% (из-за selfish mining), экономия энергии у PoS/DPOS = «Partial», и permissioned являются только PBFT и Tendermint.",
  },
  {
    id: "varone2025",
    week: "Week 5",
    author: "Varone, Bolici & Crowston (2025) ⭐",
    title:
      "Short-Term Gain, Long-Term Pain? AI's Impact on Human Skill Development",
    idea_en:
      "Integrates Skill Acquisition Theory & Dreyfus's 5 stages to model 3 AI phenomena: AI-Performance Leveling Effect (AI-PLE), Augmentation–Deskilling Paradox (ADP), and AI Capability Loss.",
    idea_ru:
      "Главная статья самих преподавателей курса! Объединяет теорию освоения навыков и 5 стадий Дрейфуса, моделируя 3 феномена: AI-PLE (выравнивание результатов), ADP (парадокс аугментации и deskilling) и AI Capability Loss (потерю потенциала ИИ).",
    terms: [
      "AI-PLE",
      "Augmentation–Deskilling Paradox",
      "AI Capability Loss",
      "Dreyfus 5 Stages",
      "Declarative → Procedural → Auto",
    ],
    trap_en:
      "Novices get the LARGEST leveling boost (AI-PLE), yet ALSO face the HIGHEST skill development failure risk (ADP) and LARGEST AI Capability Loss!",
    trap_ru:
      "Новички получают САМЫЙ большой буст от выравнивания (AI-PLE), но именно они больше всех рискуют не развить базовые навыки (ADP) и несут САМУЮ большую потерю потенциала ИИ (AI Capability Loss)!",
  },
  {
    id: "stabell1998",
    week: "Week 6",
    author: "Stabell & Fjeldstad (1998)",
    title:
      "Configuring Value for Competitive Advantage: On Chains, Shops, and Networks",
    idea_en:
      "Extends Porter using Thompson's 3 technologies into 3 value configurations: Value Chain (transform inputs), Value Shop (solve customer problems), and Value Network (link customers).",
    idea_ru:
      "Расширяет модель Портера на основе 3 технологий Томпсона до 3 конфигураций ценности: Value Chain (преобразование сырья), Value Shop (решение проблем клиента) и Value Network (связывание клиентов).",
    terms: [
      "Value Chain (Long-linked)",
      "Value Shop (Intensive)",
      "Value Network (Mediating)",
      "Reputation (Shop)",
      "Parallel (Network)",
    ],
    trap_en:
      "Real Exam Q4 & Q9: Solving customer problems = Value Shop! Linking customers = Value Network! In a bank, BOTH depositors and borrowers are customers.",
    trap_ru:
      "Экзамен Q4 и Q9: решение проблем клиента = Value Shop! Связывание клиентов = Value Network! В банке и вкладчики, и заёмщики являются клиентами.",
  },
  {
    id: "fjeldstad2018",
    week: "Week 6",
    author: "Fjeldstad & Snow (2018)",
    title: "Business Models and Organization Design (Long Range Planning)",
    idea_en:
      "Clarifies 5 business model elements (customers, VP, offerings, value creation, value appropriation), operational vs. dynamic discourses, and links value configurations directly to organization design.",
    idea_ru:
      "Уточняет 5 элементов бизнес-модели (клиенты, ЦП, продуктовые предложения, создание ценности, присвоение ценности), операционный и динамический дискурсы и напрямую связывает конфигурации ценности с дизайном организации.",
    terms: [
      "5 BM Elements",
      "Operational vs Dynamic",
      "Value Config → Org Design",
      "Drucker & Forrester",
    ],
    trap_en:
      "Focuses on Drucker's 5 BM elements + Operational/Dynamic views + Value configuration as a contingency variable shaping organization design.",
    trap_ru:
      "В центре внимания — 5 элементов БМ по Друкеру + операционный и динамический подходы + конфигурация ценности как ситуационная переменная, определяющая дизайн организации.",
  },
  {
    id: "osterwalder",
    week: "Week 6",
    author: "Osterwalder & Pigneur (2010 / s.d.)",
    title: "Business Model Generation (Business Model Canvas)",
    idea_en:
      "Visual 9-block framework describing how an organization creates, delivers, and captures value (CS, VP, CH, CR, R$, KR, KA, KP, C$).",
    idea_ru:
      "Наглядный инструмент из 9 блоков (Business Model Canvas), описывающий, как организация создаёт, доставляет и монетизирует ценность (CS, VP, CH, CR, R$, KR, KA, KP, C$).",
    terms: [
      "9 Building Blocks",
      "Value Propositions",
      "Customer Segments",
      "Revenue vs Cost Structure",
    ],
    trap_en:
      "Right side = Value/Market (CS, VP, CH, CR, R$); Left side = Efficiency/Cost (KR, KA, KP, C$). Own stores = Owned + Indirect; volume pricing = Fixed Pricing!",
    trap_ru:
      "Правая часть = ценность и рынок (CS, VP, CH, CR, R$); левая = эффективность и издержки (KR, KA, KP, C$). Собственные магазины = Owned + Indirect; скидка за объём = Fixed Pricing!",
  },
  {
    id: "leng2022",
    week: "Week 6",
    author: "Leng et al. (2022)",
    title: "Industry 5.0: Prospect and Retrospect",
    idea_en:
      "Reviews Industry 5.0 as a value-driven evolution beyond tech-driven Industry 4.0, anchored on 3 pillars: Human-centricity, Sustainability, and Resiliency (symbiotic human–machine systems).",
    idea_ru:
      "Рассматривает Индустрию 5.0 как ценностно-ориентированную эволюцию технократичной Индустрии 4.0 на 3 опорах: человекоцентричность, устойчивость (экология) и резильентность (симбиоз человека и машин).",
    terms: [
      "Human-Centricity",
      "Sustainability",
      "Resiliency",
      "Human-Cyber-Physical",
      "Tri-Dimension Architecture",
    ],
    trap_en:
      "Industry 5.0 is an evolution—NOT a replacement of Industry 4.0—and balances all 3 sustainability pillars (economy, environment, society).",
    trap_ru:
      "Индустрия 5.0 — это эволюция, а НЕ замена Индустрии 4.0, и она сохраняет баланс всех 3 опор устойчивости (экономика, экология, общество).",
  },
  {
    id: "rogers1983",
    week: "Week 6",
    author: "Rogers (1983, Ch. 1)",
    title: "Diffusion of Innovations (3rd ed.)",
    idea_en:
      "Diffusion is a special kind of communication of a perceived-new innovation through channels over time in a social system. Defined by 4 elements, 5 attributes, 5 decision stages, 5 adopter categories & system norms.",
    idea_ru:
      "Диффузия — особый вид коммуникации о субъективно новой инновации через каналы во времени в социальной системе. Определяется 4 элементами, 5 свойствами, 5 стадиями решения, 5 категориями adopters и нормами системы.",
    terms: [
      "Special Communication",
      "5 Attributes (Complexity = −)",
      "Homophily vs Heterophily",
      "System Norms ≠ Law",
      "Opinion Leaders",
    ],
    trap_en:
      "Real Exam Q6 & Q10: Don't confuse Rogers (social communication) with Davis/TAM (PU & PEOU). System norms are NOT legally binding, and opinion leaders ≠ innovators!",
    trap_ru:
      "Экзамен Q6 и Q10: не путай Rogers (социальная коммуникация) с Davis/TAM (PU и PEOU). Нормы системы НЕ являются законом, а opinion leaders ≠ innovators!",
  },
  {
    id: "davis1989",
    week: "Week 7",
    author: "Davis (1989) [file: Davis 1981]",
    title:
      "Perceived Usefulness, Perceived Ease of Use, and User Acceptance of IT",
    idea_en:
      "Technology Acceptance Model (TAM): individual IT acceptance depends on Perceived Usefulness (enhances job performance — STRONGER!) and Perceived Ease of Use (free of effort — causal antecedent to PU).",
    idea_ru:
      "Модель принятия технологий (TAM): индивидуальное принятие IT зависит от Perceived Usefulness (улучшает работу — СИЛЬНЕЕ!) и Perceived Ease of Use (без усилий — действует как предпосылка PU).",
    terms: [
      "TAM",
      "PU = Job Performance",
      "PEOU = Free of Effort",
      "PU > PEOU",
      "PEOU → PU",
    ],
    trap_en:
      "Real Exam Q9: They swap PU and PEOU definitions! PEOU = free of effort, PU = job performance. Ease of learning is a substratum of PEOU.",
    trap_ru:
      "Экзамен Q9: вечно меняют местами определения PU и PEOU! PEOU = free of effort (без усилий), PU = job performance (эффективность работы). Ease of learning — часть PEOU.",
  },
  {
    id: "venkatesh2003",
    week: "Week 7",
    author: "Venkatesh et al. (2003)",
    title: "User Acceptance of IT: Toward a Unified View (UTAUT)",
    idea_en:
      "Synthesizes 8 acceptance models into UTAUT (R² ≈ 70%) with 4 determinants (Performance Expectancy, Effort Expectancy, Social Influence → Intention; Facilitating Conditions → Use directly) and 4 moderators.",
    idea_ru:
      "Объединяет 8 моделей принятия в UTAUT (R² ≈ 70%): 4 фактора (Performance Expectancy, Effort Expectancy, Social Influence → Намерение; Facilitating Conditions → напрямую Использование!) и 4 модератора.",
    terms: [
      "UTAUT",
      "8 Models Unified",
      "R² ≈ 70%",
      "FC → Use (not Intention!)",
      "4 Moderators",
    ],
    trap_en:
      "Facilitating Conditions predicts USE BEHAVIOR directly (NOT Intention)! Attitude, Self-Efficacy, and Anxiety are dropped as direct BI predictors.",
    trap_ru:
      "Facilitating Conditions влияет НАПРЯМУЮ на Use Behavior (а НЕ на Intention)! Attitude, Self-Efficacy и Anxiety исключены как прямые предикторы намерения.",
  },
  {
    id: "alstyne2016",
    week: "Week 8",
    author: "Van Alstyne, Parker & Choudary (2016)",
    title: "Pipelines, Platforms, and the New Rules of Strategy (HBR)",
    idea_en:
      "Explains the shift from linear pipelines (supply scale) to platforms (demand scale / network effects) via 3 shifts (resource orchestration, external interaction, ecosystem value), 4 roles, governance & new metrics.",
    idea_ru:
      "Объясняет переход от линейных конвейеров (supply-масштаб) к платформам (demand-масштаб / сетевые эффекты) через 3 сдвига (оркестрация ресурсов, внешние взаимодействия, ценность экосистемы), 4 роли, governance и новые метрики.",
    terms: [
      "3 Strategic Shifts",
      "Demand Economies of Scale",
      "Networks Invert the Firm",
      "Accretive vs Depletive",
      "4 Platform Metrics",
    ],
    trap_en:
      "A firm can be BOTH pipeline and platform (Apple). External forces on platforms can be accretive (value-adding), not only depletive.",
    trap_ru:
      "Фирма может совмещать pipeline и platform (Apple). Внешние силы на платформах могут быть accretive (добавлять ценность), а не только depletive.",
  },
  {
    id: "parker2016",
    week: "Week 8",
    author: "Parker, Van Alstyne & Choudary (2016)",
    title: "Platform Revolution (Ch. 1–4)",
    idea_en:
      "Details platform architecture around the Core Interaction (Participants + Value Unit + Filter; Pull–Facilitate–Match), 4 types of network effects (same/cross-side +/-), curation, and structural disruption.",
    idea_ru:
      "Раскрывает архитектуру платформы вокруг Core Interaction (Участники + Value Unit + Фильтр; функции Pull–Facilitate–Match), 4 типа сетевых эффектов (односторонние и перекрёстные +/-), курирование и структурный дизрапт.",
    terms: [
      "Core Interaction",
      "Pull / Facilitate / Match",
      "4 Network Effects",
      "Curation",
      "Re-intermediation",
    ],
    trap_en:
      "Ensure Core Interaction VALUE before chasing volume! Quality curation is the key cure for negative network effects.",
    trap_ru:
      "Сначала обеспечь ценность Core Interaction, потом гонись за объёмом! Качественное курирование (curation) — главное лекарство от негативных сетевых эффектов.",
  },
  {
    id: "floridi2015",
    week: "Bonus (Past Exam)",
    author: "Floridi (2015) & Eric Ries",
    title: "The Onlife Manifesto & The Lean Startup (MVP)",
    idea_en:
      "Floridi: 'Onlife' = real and digital worlds are inseparable inside the infosphere. Eric Ries: MVP = version giving maximum validated learning about customers with least effort (Build–Measure–Learn).",
    idea_ru:
      "Флориди: «Onlife» — реальный и цифровой мир неразделимы внутри инфосферы. Эрик Рис: MVP — версия продукта, дающая максимум подтверждённого знания о клиентах с минимумом усилий (Build–Measure–Learn).",
    terms: [
      "Onlife",
      "Infosphere",
      "MVP",
      "Validated Learning",
      "Build–Measure–Learn",
    ],
    trap_en:
      "Real Exam Q10 & Q14: Onlife ≠ living only in VR! MVP ≠ just a paper sketch and ≠ a fully functional product after huge investment!",
    trap_ru:
      "Экзамен Q10 и Q14: Onlife ≠ жизнь только в VR! MVP ≠ просто бумажный эскиз и ≠ полностью готовый продукт после огромных вложений!",
  },
];

window.DI_EPC = {
  rules: [
    {
      num: 1,
      en: "<b>Strict Alternation (Event → Function → Event):</b> A Function NEVER connects directly to another Function, and an Event NEVER connects directly to another Event. Connectors may sit between them, but the logical alternation MUST hold.",
      ru: "<b>Строгое чередование (Событие → Функция → Событие):</b> Функция НИКОГДА не соединяется напрямую с другой Функцией, и Событие НИКОГДА не соединяется напрямую с другим Событием. Между ними могут стоять коннекторы, но логическое чередование ОБЯЗАНО сохраняться.",
    },
    {
      num: 2,
      en: "<b>Start and End with an Event:</b> Every EPC starts with a Start Event (hexagon) and ends with at least one End Event (hexagon). NEVER start or end with a Function!",
      ru: "<b>Начало и конец — всегда Событие (шестиугольник):</b> любая схема EPC начинается со стартового События и заканчивается как минимум одним конечным Событием. НИКОГДА не начинай и не заканчивай Функцией!",
    },
    {
      num: 3,
      en: "<b>One Arrow In, One Arrow Out:</b> Every Event and every Function can have at most ONE incoming arrow and ONE outgoing arrow. Need to split or merge? You MUST use a Logical Connector (circle)!",
      ru: "<b>Одна стрелка на вход, одна на выход:</b> у каждого События и каждой Функции может быть максимум ОДНА входящая и ОДНА исходящая стрелка. Нужно разветвить или соединить потоки? ОБЯЗАТЕЛЬНО ставь логический коннектор (кружок)!",
    },
    {
      num: 4,
      en: "<b>Events CANNOT Make Decisions (NO Event → XOR/OR Split!):</b> An Event is passive — it cannot choose a branch! Every <b>XOR split (×)</b> and <b>OR split (∨)</b> MUST come directly after a <b>Function</b> (e.g., 'Check availability' → XOR → 'Available' / 'Unavailable'). Only an <b>AND split (∧)</b> can follow an Event!",
      ru: "<b>События НЕ могут принимать решения (ЗАПРЕЩЕНО Event → XOR/OR split!):</b> Событие пассивно — оно не может выбрать ветку! Каждое <b>XOR-разветвление (×)</b> и <b>OR-разветвление (∨)</b> ОБЯЗАНО идти сразу после <b>Функции</b> (например, «Проверить наличие» → XOR → «Доступно» / «Недоступно»). После События разрешено ТОЛЬКО <b>AND-разветвление (∧)</b>!",
    },
    {
      num: 5,
      en: "<b>Balanced Connectors (Same Open = Same Close):</b> A branch opened by an XOR split closes with an XOR join; AND split closes with AND join; OR split closes with OR join. Also label cleanly: <b>Event = Object + Past Tense</b> ('Room reserved'), <b>Function = Verb + Object</b> ('Reserve room').",
      ru: "<b>Сбалансированность коннекторов (чем открыл — тем и закрывай):</b> ветка, открытая XOR-split, закрывается XOR-join; AND-split закрывается AND-join; OR-split закрывается OR-join. Подписывай чётко: <b>Событие = Объект + прошедшее время</b> («Room reserved»), <b>Функция = Глагол + объект</b> («Reserve room»).",
    },
  ],
  signalWords: [
    {
      phrase: '"If not / unavailable / incomplete, ... checked again"',
      connector: "XOR Join (before Check) + XOR Split (after Check)",
      ru: "Цикл повтора (Loop): XOR-слияние ДО функции проверки + XOR-разветвление ПОСЛЕ проверки.",
    },
    {
      phrase: '"At the same time / while / both must be completed before..."',
      connector: "AND Split (∧) ... AND Join (∧)",
      ru: "Строгий параллелизм: оба пути запускаются вместе, и процесс ЖДЁТ завершения ОБОИХ.",
    },
    {
      phrase: '"May need A, B, C, or both / a combination of these"',
      connector: "OR Split (∨) ... OR Join (∨)",
      ru: "Выбор 1, нескольких или всех опций сразу (инклюзивное ИЛИ). Перед OR-split ставь Функцию «Determine needed items»!",
    },
    {
      phrase: '"...or none of these extras are needed"',
      connector: "XOR Split ('No extras' vs 'Extras needed' → OR Split)",
      ru: "Самый чистый способ (как в E3, E5, E6): сначала XOR («Нужны допы?» → Нет / Да), и только в ветке «Да» — OR на список допов!",
    },
    {
      phrase: '"Either Option A or Option B" (mutually exclusive)',
      connector: "XOR Split (×) ... XOR Join (×)",
      ru: "Строго ОДИН вариант из двух или более (например, оплата наличными ИЛИ картой).",
    },
    {
      phrase: '"If customer declines, customer leaves and process ends"',
      connector:
        "XOR Split → early branch → End Event (or XOR Join to final End)",
      ru: "Ранний выход: либо отдельное финальное Событие («Customer left»), либо свести в общий конец через XOR Join.",
    },
  ],
  exercises: [
    {
      id: "e0",
      label: "E0 · Study Room (Starter)",
      img: "E0 study_room_game_night.png",
      text_en:
        "A student club wants to book a study room for a board game night. The club sends a request to the campus office. The office checks whether the requested room is available. <b>[LOOP]</b> If the room is not available, the club must choose another date. If the room is available, the office reserves it. <b>[OR]</b> Depending on the event setup, the club may need snacks, extra chairs, or both. <b>[AND]</b> After that, the office prepares the access code and the club prepares the participant list. When both are ready, the office confirms the event.",
      text_ru:
        "Студенческий клуб хочет забронировать учебную комнату для вечера настольных игр. Клуб отправляет запрос в офис кампуса. Офис проверяет, свободна ли запрошенная комната. <b>[ЦИКЛ]</b> Если комната занята, клуб должен выбрать другую дату. Если комната свободна, офис её бронирует. <b>[OR]</b> В зависимости от формата мероприятия клубу могут понадобиться снэки, дополнительные стулья или и то, и другое. <b>[AND]</b> После этого офис готовит код доступа, а клуб готовит список участников. Когда готовы оба, офис подтверждает мероприятие.",
      breakdown_en:
        "1) Loop: XOR-join (merges 'Room request sent' + 'Another date chosen') → 'Check room availability' → XOR-split ('Room available' / 'Room unavailable' → 'Choose another date' → 'Another date chosen' → back to XOR-join).<br>2) Optional setup: 'Determine setup needs' → OR-split (snacks / extra chairs) → OR-join → 'Setup arrangements completed'.<br>3) Parallel: AND-split → 'Prepare access code' || 'Prepare participant list' → AND-join → 'Confirm event' → 'Event confirmed'.",
      breakdown_ru:
        "1) Цикл: XOR-join (объединяет «Room request sent» + «Another date chosen») → «Check room availability» → XOR-split («Room available» / «Room unavailable» → «Choose another date» → «Another date chosen» → возврат в XOR-join).<br>2) Опциональная подготовка: «Determine setup needs» → OR-split (снэки / доп. стулья) → OR-join → «Setup arrangements completed».<br>3) Параллельно: AND-split → «Prepare access code» || «Prepare participant list» → AND-join → «Confirm event» → «Event confirmed».",
    },
    {
      id: "e1",
      label: "E1 · Movie Night (OR + Neither)",
      img: "E1 organizing_movie_night.png",
      text_en:
        "A student association wants to organize a movie night on campus. The association sends a request to the student activities office. The office checks whether the auditorium is available on the proposed evening. <b>[LOOP]</b> If it is not available, the association must propose another date. If it is available, the office reserves the auditorium. <b>[AND]</b> After the reservation, two preparations start: the association selects the movie, while the technical office checks the projector and sound system (both must be completed). <b>[OR + NEITHER]</b> Depending on the movie and audience, the association may need a screening license, subtitles, or both — or neither if freely available and understood by everyone. Once all required preparations are complete, the office publishes the event announcement; the process ends when student registration opens.",
      text_ru:
        "Студенческая ассоциация хочет организовать киновечер в кампусе. Ассоциация отправляет запрос в офис студенческих мероприятий. Офис проверяет, свободен ли зал в предложенный вечер. <b>[ЦИКЛ]</b> Если зал занят, ассоциация должна предложить другую дату. Если свободен — офис бронирует зал. <b>[AND]</b> После бронирования начинаются две подготовки: ассоциация выбирает фильм, а техотдел проверяет проектор и звуковую систему (оба должны завершиться). <b>[OR + НИЧЕГО]</b> В зависимости от фильма и аудитории могут понадобиться лицензия на показ, субтитры, оба варианта — или ни один (если фильм в открытом доступе и язык понятен всем). Когда вся нужная подготовка готова, офис публикует объявление; процесс завершается открытием регистрации студентов.",
      breakdown_en:
        "1) Loop: XOR-join before 'Check auditorium availability' + XOR-split after it.<br>2) 3-branch AND: 'Auditorium reserved' → AND-split ('Select movie' || 'Check projector' || 'Check sound system') → AND-join → 'Initial preparations completed'.<br>3) 'Neither' via OR: 'Determine license and subtitle needs' → OR-split with 3 paths ('Screening license needed', middle direct Event 'No license or subtitles needed', 'Subtitles needed') → OR-join → 'Publish event announcement' → 'Open student registration' → 'Student registration opened'.",
      breakdown_ru:
        "1) Цикл: XOR-join до «Check auditorium availability» + XOR-split после.<br>2) Тройной AND: «Auditorium reserved» → AND-split («Select movie» || «Check projector» || «Check sound system») → AND-join → «Initial preparations completed».<br>3) «Ничего не нужно» через OR: «Determine license and subtitle needs» → OR-split на 3 ветки (лицензия, среднее прямое Событие «No license or subtitles needed», субтитры) → OR-join → «Publish event announcement» → «Open student registration» → «Student registration opened».",
    },
    {
      id: "e2",
      label: "E2 · Treasure Hunt (2 Loops + Parallel Loops)",
      img: "E2 campus_mystery_treasure_hunt.png",
      text_en:
        "The student union wants to organize a mystery treasure hunt across campus. The coordinator submits the idea; the office records it and <b>[LOOP 1]</b> checks whether route, number of teams, duration, and checkpoints are included (if missing, complete and recheck). <b>[LOOP 2]</b> Next, the office checks whether the date conflicts with teaching activities (if conflict, propose a new date and recheck). <b>[AND + 2 INDEPENDENT LOOPS]</b> After the date is accepted, two reviews begin: security checks route safety while facilities checks checkpoints; if unsafe/unsuitable, revise and repeat ONLY the relevant review (both must pass). <b>[OR]</b> Depending on design, organizers may need printed maps, QR codes, marshals, prizes, or basic instructions. Once ready, team registration opens → <b>[XOR]</b> if too many teams register, create time slots; otherwise all start together. Ends when final instructions are sent.",
      text_ru:
        "Студсоюз хочет организовать квест-охоту за сокровищами по кампусу. Координатор подаёт идею; офис регистрирует её и <b>[ЦИКЛ 1]</b> проверяет полноту (маршрут, число команд, длительность, контрольные точки — если чего-то нет, дополняют и проверяют снова). <b>[ЦИКЛ 2]</b> Затем офис проверяет конфликты даты с занятиями (при конфликте предлагают новую дату и перепроверяют). <b>[AND + 2 НЕЗАВИСИМЫХ ЦИКЛА]</b> После одобрения даты начинаются две проверки: служба безопасности проверяет маршрут, а хозотдел — точки; если маршрут небезопасен или точки не подходят, их переделывают и повторяют ТОЛЬКО соответствующую проверку (обе должны пройти). <b>[OR]</b> В зависимости от формата могут понадобиться печатные карты, QR-коды, волонтёры, призы или базовые инструкции. Когда всё готово, открывается регистрация → <b>[XOR]</b> если команд слишком много, создают временные слоты; иначе все стартуют вместе. Процесс завершается отправкой финальных инструкций.",
      breakdown_en:
        "1) Two sequential XOR retry loops (completeness check → date conflict check).<br>2) Key exam pattern: 'Begin reviews' → AND-split → TWO parallel branches, EACH with its own independent XOR-join + check + XOR-split retry loop! Only the two passing events ('Checkpoints are suitable' + 'Route is safe') enter the closing AND-join → 'Approve treasure hunt'.<br>3) OR-split/join for optional materials → open registration → final XOR ('Too many teams' → 'Create time slots' vs 'All teams can start together') → 'Send final instructions' → 'Final instructions sent'.",
      breakdown_ru:
        "1) Два последовательных цикла повтора на XOR (проверка полноты → проверка конфликтов даты).<br>2) Ключевой экзаменационный приём: «Begin reviews» → AND-split → ДВЕ параллельные ветки, и у КАЖДОЙ свой независимый цикл XOR-join + проверка + XOR-split! В закрывающий AND-join входят только два успешных события («Checkpoints are suitable» + «Route is safe») → «Approve treasure hunt».<br>3) OR-split/join для материалов → открытие регистрации → финальный XOR («слишком много команд» → «создать слоты» vs «стартуют вместе») → «Send final instructions» → «Final instructions sent».",
    },
    {
      id: "e3",
      label: "E3 · Food Festival (XOR → OR Clean Pattern)",
      img: "E3 campus_food_festival.png",
      text_en:
        "A student association wants to organize a campus food festival. The president submits a request; the office records it and <b>[LOOP]</b> checks courtyard availability (if unavailable, propose a new date and recheck). When available, the office opens a file and asks for the food stand list and participant estimate (<b>AND</b>). <b>[AND + 2 LOOPS]</b> Next, safety checks crowd management while finance checks the budget (both must pass). If safety rejects, revise layout; if budget is insufficient, <b>[NESTED XOR]</b> reduce stands OR find an additional sponsor, then resubmit and repeat the relevant check. <b>[XOR + OR]</b> Depending on stands, they may need temporary electricity, food safety certificate, waste collection, or none if packaged food only. Once ready, confirm event → publish announcement → food festival officially scheduled.",
      text_ru:
        "Студенческая ассоциация хочет провести гастрофестиваль в кампусе. Президент подаёт заявку; офис регистрирует её и <b>[ЦИКЛ]</b> проверяет доступность двора (если занят — предлагают новую дату и перепроверяют). Если дата свободна, офис открывает дело и запрашивает список фуд-стендов и оценку числа участников (<b>AND</b>). <b>[AND + 2 ЦИКЛА]</b> Затем служба безопасности проверяет управление толпой, а финансовый отдел — бюджет (обе проверки должны пройти). При отказе безопасности переделывают план; при нехватке бюджета <b>[ВЛОЖЕННЫЙ XOR]</b> сокращают число стендов ИЛИ ищут доп. спонсора, затем подают снова и повторяют нужную проверку. <b>[XOR + OR]</b> В зависимости от стендов могут понадобиться временное электричество, сертификат безопасности еды, вывоз мусора — или ничего, если только упакованная еда. Когда всё готово, офис подтверждает событие → ассоциация публикует анонс → фестиваль официально запланирован.",
      breakdown_en:
        "1) Courtyard availability XOR loop → open file → AND for submitting stand list + participant estimate.<br>2) Parallel AND checks with independent loops + nested XOR inside the budget loop ('Reduce number of stands' OR 'Find additional sponsor').<br>3) Super-clean 'none needed' pattern: 'Determine arrangement needs' → XOR-split ('No extra arrangements needed' vs 'Extra arrangements required' → 'Identify required arrangements' → OR-split across 3 items → OR-join → 'Required arrangements completed') → closing XOR-join → 'Confirm event' → 'Publish announcement' → 'Food festival officially scheduled'.",
      breakdown_ru:
        "1) Цикл доступности двора на XOR → открытие дела → AND для списка стендов и числа участников.<br>2) Параллельные проверки на AND с независимыми циклами + вложенный XOR в цикле бюджета (сократить стенды ИЛИ найти спонсора).<br>3) Идеальный чистый паттерн для «или ничего не нужно»: «Determine arrangement needs» → XOR-split («No extra arrangements needed» vs «Extra arrangements required» → «Identify required arrangements» → OR-split на 3 пункта → OR-join → «Required arrangements completed») → закрывающий XOR-join → «Confirm event» → «Publish announcement» → «Food festival officially scheduled».",
    },
    {
      id: "e4",
      label: "E4 · Escape Room Night",
      img: "E4 student_escape_room_night.png",
      text_en:
        "A group of students proposes an escape room night. The office receives the proposal and records group name, preferred evening, and expected participants (<b>AND</b>). <b>[LOOP]</b> It checks room availability after teaching hours (if unavailable, choose another date or room and recheck). If available, it opens a file and requests the game plan. <b>[AND + 2 LOOPS]</b> Two evaluations start: building manager checks evening safety while officer checks content appropriateness (both must pass; if either fails, revise and repeat the relevant check). <b>[OR]</b> Depending on game design, they may need padlocks, printed clues, projector, sound equipment, or no technical equipment if paper-only. Once ready, confirm event → open registration → <b>[XOR]</b> if places are filled, create waiting list; if places remain, keep registration open until deadline. Ends when participant list is finalized.",
      text_ru:
        "Группа студентов предлагает вечер квест-комнаты (escape room). Офис получает заявку и записывает название группы, желаемый вечер и ожидаемое число участников (<b>AND</b>). <b>[ЦИКЛ]</b> Проверяет доступность аудитории после занятий (если занята — выбирают другую дату или комнату и перепроверяют). Если свободна — открывает дело и запрашивает план игры. <b>[AND + 2 ЦИКЛА]</b> Запускаются две оценки: менеджер здания проверяет безопасность вечером, а сотрудник офиса — уместность контента (обе должны пройти; при отказе дорабатывают и повторяют нужную проверку). <b>[OR]</b> В зависимости от дизайна игры могут понадобиться замки, печатные подсказки, проектор, звук — или без техники, если всё бумажное. Когда материалы готовы, событие подтверждают → открывают регистрацию → <b>[XOR]</b> если места заполнены, создают лист ожидания; если остались — держат регистрацию открытой до дедлайна. Процесс заканчивается финализацией списка участников.",
      breakdown_en:
        "1) Initial 3-way AND recording (group name || preferred evening || expected participants) → room availability XOR loop.<br>2) Open file → submit game plan → parallel AND with 2 independent evaluation loops (content vs evening safety).<br>3) Multi-item OR ('Padlocks', 'Printed clues', 'Projector', 'Sound equipment', plus 'No technical equipment needed') → confirm event → open registration → final XOR ('Create waiting list' vs 'Keep registration open until deadline') → 'Finalize participant list' → 'Participant list finalized'.",
      breakdown_ru:
        "1) Стартовый тройной AND для записи данных (название || вечер || число участников) → цикл доступности комнаты на XOR.<br>2) Открытие дела → подача плана → параллельный AND с 2 независимыми циклами проверки (контент и безопасность).<br>3) Многоветвевой OR (замки, подсказки, проектор, звук + ветка «No technical equipment needed») → подтверждение → регистрация → финальный XOR (лист ожидания vs открыта до дедлайна) → «Finalize participant list» → «Participant list finalized».",
    },
    {
      id: "e5",
      label: "E5 · Campus E-Sports Tournament",
      img: "E5 campus_esports_tournament.png",
      text_en:
        "The gaming club wants to run a campus e-sports tournament. The coordinator submits a request; the office records it and <b>[LOOP 1]</b> checks whether game, team count, and date are specified (if missing, complete and recheck). <b>[LOOP 2]</b> Next, it checks gaming room availability (if unavailable, pick another date and recheck). After reserving the room, <b>[AND + 2 LOOPS]</b> IT tests network support (if fail: <b>[NESTED XOR]</b> propose technical fix OR reduce teams) while the office verifies game compliance with campus rules (if fail: choose another game); both must pass. <b>[XOR + OR]</b> Depending on format, they may need live stream, projector, commentator mics, extra controllers, or none if small. Once ready, approve tournament → open registration → create & send final bracket to registered teams.",
      text_ru:
        "Игровой клуб хочет провести киберспортивный турнир в кампусе. Координатор подаёт заявку; офис регистрирует её и <b>[ЦИКЛ 1]</b> проверяет, указаны ли игра, число команд и дата (если чего-то нет — дополняют и перепроверяют). <b>[ЦИКЛ 2]</b> Затем проверяет доступность игровой комнаты (если занята — выбирают другую дату и перепроверяют). После бронирования комнаты <b>[AND + 2 ЦИКЛА]</b> IT тестирует сеть (при сбое: <b>[ВЛОЖЕННЫЙ XOR]</b> технический фикс ИЛИ сокращение числа команд), а офис проверяет соответствие игры правилам кампуса (при отказе выбирают другую игру); обе проверки должны пройти. <b>[XOR + OR]</b> В зависимости от формата могут понадобиться стрим, проектор, микрофоны комментаторов, доп. контроллеры — или ничего, если турнир небольшой. Когда всё готово, турнир одобряют → открывают регистрацию → создают и отправляют финальную сетку зарегистрированным командам.",
      breakdown_en:
        "1) Two sequential XOR loops (request completeness → gaming room availability) → reserve room.<br>2) Parallel AND checks with 2 independent loops + nested XOR remedy inside the IT network loop ('Technical fix proposed' OR 'Team reduction suggested').<br>3) Clean XOR → OR for optional tournament equipment ('No additional resources required' vs 'Additional resources required' → OR across 4 items → OR-join) → 'Approve tournament' → 'Open team registration' → 'Create final bracket' → 'Send final bracket to teams' → End Event.",
      breakdown_ru:
        "1) Два последовательных XOR-цикла (полнота заявки → доступность игровой комнаты) → бронь комнаты.<br>2) Параллельные проверки на AND с 2 независимыми циклами + вложенный XOR в IT-ветке (технический фикс ИЛИ сокращение команд).<br>3) Чистый паттерн XOR → OR для доп. оборудования («No additional resources required» vs «Additional resources required» → OR на 4 пункта → OR-join) → «Approve tournament» → «Open team registration» → «Create final bracket» → «Send final bracket to teams» → Конечное событие.",
    },
    {
      id: "e6",
      label: "E6 · Student Podcast Episode (End Quality Loop)",
      img: "E6 student_podcast_episode.png",
      text_en:
        "A student media group wants to produce a podcast episode. The producer sends a proposal; the coordinator records it and <b>[LOOP 1]</b> checks topic, guests, date, and duration (if incomplete, provide missing info and review again). <b>[LOOP 2]</b> Next, checks studio availability (if unavailable, choose another date and recheck). After reserving the studio, <b>[AND + 2 LOOPS]</b> technician checks mics/software/backup (if fail: fix problem OR move room) while producer confirms guests (if decline: invite replacement OR revise format); both must finish. <b>[XOR + OR]</b> Depending on format, they may need background music, audio clips, teasers, subtitles, or none if simple audio-only. <b>[END QUALITY LOOP]</b> Once ready, record episode and review file: if quality is poor, repeat recording; if acceptable, publish. Ends when episode is online.",
      text_ru:
        "Студенческая медиагруппа хочет записать выпуск подкаста. Продюсер отправляет заявку; координатор регистрирует её и <b>[ЦИКЛ 1]</b> проверяет наличие темы, гостей, даты и длительности (если неполно — дополняют и пересматривают). <b>[ЦИКЛ 2]</b> Затем проверяет доступность студии (если занята — выбирают другую дату и перепроверяют). После бронирования студии <b>[AND + 2 ЦИКЛА]</b> техник проверяет микрофоны/софт/резервную запись (при сбое: чинит ИЛИ переносит в другую комнату), а продюсер подтверждает гостей (при отказе: приглашает замену ИЛИ меняет формат); обе ветки должны завершиться. <b>[XOR + OR]</b> В зависимости от формата могут понадобиться фоновая музыка, аудиоклипы, тизеры, субтитры — или ничего, если простой аудиовыпуск. <b>[ФИНАЛЬНЫЙ ЦИКЛ КАЧЕСТВА]</b> Когда всё готово, записывают выпуск и проверяют файл: если качество плохое — запись повторяют; если приемлемое — публикуют. Процесс заканчивается выходом выпуска онлайн.",
      breakdown_en:
        "1) Completeness loop → Studio availability loop → Parallel AND where BOTH branches have nested XOR recovery options before looping back!<br>2) Clean XOR → OR for optional extras ('No extra materials needed' → 'Skip extra materials' vs 'Extra materials needed' → OR across 4 items → 'Extra materials prepared').<br>3) Final quality-check loop: ONE 3-input XOR-join merges 'Extra materials skipped', 'Extra materials prepared', AND loopback 'Recording quality poor' → 'Record episode' → 'Review recording file' → XOR-split ('Recording quality poor' loops back vs 'Recording quality acceptable' → 'Publish episode' → 'Episode online').",
      breakdown_ru:
        "1) Цикл полноты → цикл студии → параллельный AND, где ОБЕ ветки имеют вложенный XOR-выбор исправления перед возвратом в цикл!<br>2) Чистый XOR → OR для допов («No extra materials needed» → «Skip extra materials» vs «Extra materials needed» → OR на 4 пункта → «Extra materials prepared»).<br>3) Финальный цикл качества: ОДИН 3-входовый XOR-join объединяет «Extra materials skipped», «Extra materials prepared» И возврат «Recording quality poor» → «Record episode» → «Review recording file» → XOR-split (плохое качество в цикл vs приемлемое → «Publish episode» → «Episode online»).",
    },
    {
      id: "car",
      label: "Process #4 · Car Rental (Classic Exam Text)",
      img: "car_rental_process.png",
      text_en:
        "A customer wants to rent a car. The agent verifies if the customer is existing or new (<b>XOR</b>: if new, <b>AND</b> insert personal data and driver's license). The customer specifies the rental period, then chooses vehicle class and features (<b>AND</b>). <b>[LOOP + EARLY EXIT]</b> The agent checks suitable car availability: if none is available, asks customer to pick another class → <b>XOR</b> if customer declines, customer leaves shop and process ends; if customer opts for another class, recheck availability. Once a car is found, customer chooses insurance. <b>[AND with nested XOR]</b> Then the agent prints the invoice (which the customer signs), while at the same time the customer pays a deposit in cash OR by credit card. When BOTH invoice is signed and deposit paid (<b>AND-join</b>), agent gives keys, documents, and car info (<b>AND</b>). Customer goes to parking area and picks up the car; transaction completed, process ends.",
      text_ru:
        "Клиент хочет арендовать автомобиль. Агент проверяет, существующий это клиент или новый (<b>XOR</b>: если новый — <b>AND</b> вводятся личные данные и права). Клиент указывает срок аренды, затем выбирает класс авто и опции (<b>AND</b>). <b>[ЦИКЛ + РАННИЙ ВЫХОД]</b> Агент проверяет наличие подходящей машины: если нет — просит выбрать другой класс → <b>XOR</b> если клиент отказывается, он уходит из офиса и процесс заканчивается; если выбирает другой класс — наличие проверяют снова. Когда машина найдена, клиент выбирает страховку. <b>[AND с вложенным XOR]</b> Затем агент печатает счёт (клиент подписывает его), и одновременно клиент вносит депозит наличными ИЛИ картой. Когда И счёт подписан, И депозит оплачен (<b>AND-join</b>), агент передаёт ключи, документы и информацию о машине (<b>AND</b>). Клиент идёт на парковку и забирает автомобиль; сделка завершена, процесс заканчивается.",
      breakdown_en:
        "1) Customer status XOR (new customer branches into 2-way AND for personal data + driver's license, then rejoins via XOR-join).<br>2) Availability loop + Early Exit: explicit Function 'Decide whether to choose another class' BEFORE the XOR split! Declining goes to 'Leave shop' → 'Customer has left shop' → merges at the bottom XOR-join with 'Transaction completed' into 'Close process' → 'Process ends'.<br>3) Parallel AND with nested XOR: Left branch = 'Print invoice → Sign invoice → Invoice signed'; Right branch = 'Select deposit payment method' → XOR ('Cash' vs 'Credit card') → XOR-join → 'Deposit paid'. Both meet at AND-join → 3-way AND handover (keys || docs || info) → pick up car.",
      breakdown_ru:
        "1) Статус клиента на XOR (для нового клиента — AND на личные данные и права, затем слияние через XOR-join).<br>2) Цикл наличия + ранний выход: явная Функция «Decide whether to choose another class» ПЕРЕД XOR-split! Отказ ведёт к «Leave shop» → «Customer has left shop» → в самом низу сливается через XOR-join с «Transaction completed» в «Close process» → «Process ends».<br>3) Параллельный AND с вложенным XOR: слева «Print invoice → Sign invoice → Invoice signed»; справа «Select deposit payment method» → XOR (наличные vs карта) → XOR-join → «Deposit paid». Обе ветки сходятся в AND-join → тройной AND выдачи (ключи || документы || инфо) → получение авто.",
    },
  ],
};
