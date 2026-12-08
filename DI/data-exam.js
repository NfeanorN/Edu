// Digital Innovation — Bilingual Exam Bank (70 5-Option MCQs + 12 Model Open Questions)
// 100% sentence-complete EN + RU translations (zero omitted sentences, zero option spoilers).

const NONE_OPT = {
  id: "e",
  en: "None of the other answers is correct",
  ru: "Ни один из других ответов не верен",
};

window.DI_MCQ = [
  // ==================== PAST EXAM EXACT (14 QUESTIONS) ====================
  {
    id: "p1",
    week: "Week 4",
    topic: "AI Basics",
    past: true,
    en: "Currently, Artificial Intelligence is at the stage of:",
    ru: "В настоящее время искусственный интеллект находится на стадии:",
    options: [
      {
        id: "a",
        en: "Artificial General Intelligence",
        ru: "Искусственный общий интеллект (Artificial General Intelligence)",
      },
      {
        id: "b",
        en: "Artificial Narrow Intelligence",
        ru: "Искусственный узкий интеллект (Artificial Narrow Intelligence)",
      },
      {
        id: "c",
        en: "Artificial Super Intelligence",
        ru: "Искусственный сверхинтеллект (Artificial Super Intelligence)",
      },
      {
        id: "d",
        en: "Artificial Natural Intelligence",
        ru: "Искусственный естественный интеллект (Artificial Natural Intelligence)",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "All currently applied AI systems—including ChatGPT, LLMs, and MarI/O—remain within Artificial Narrow Intelligence (ANI / NAI), excelling at bounded tasks.",
    why_ru:
      "Все применяемые сегодня системы ИИ — включая ChatGPT, большие языковые модели (LLM) и MarI/O — остаются в рамках искусственного узкого интеллекта (ANI / NAI), решая ограниченные задачи.",
  },
  {
    id: "p2",
    week: "Week 4",
    topic: "AI Basics",
    past: true,
    en: "AI (Artificial Intelligence) is:",
    ru: "ИИ (искусственный интеллект) — это:",
    options: [
      {
        id: "a",
        en: "A disruptive technology that emerged in November 2022, when OpenAI released ChatGPT",
        ru: "Прорывная технология, появившаяся в ноябре 2022 года, когда компания OpenAI выпустила ChatGPT",
      },
      {
        id: "b",
        en: "Able to recognize patterns and self-learn only if a developer constantly checks and guides its progress",
        ru: "Способен распознавать паттерны и самообучаться только при условии, что разработчик постоянно проверяет его работу и направляет прогресс",
      },
      {
        id: "c",
        en: "Never going to evolve further",
        ru: "Технология, которая никогда больше не будет развиваться дальше",
      },
      {
        id: "d",
        en: "Any device that perceives its environment and takes actions that maximize its chance of success at some goal",
        ru: "Любое устройство, которое воспринимает окружающую среду и предпринимает действия, максимизирующие шансы на достижение некоторой цели",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "Classic functional definition of AI (rational agent perceiving its environment and acting toward a goal). AI began in the 1950s (Dartmouth 1956), NOT in 2022.",
    why_ru:
      "Это классическое функциональное определение ИИ (рациональный агент, воспринимающий среду и действующий ради цели). ИИ зародился в 1950-х годах (Дартмутская конференция 1956), а НЕ в 2022 году.",
  },
  {
    id: "p3",
    week: "Week 2",
    topic: "Org & Networks",
    past: true,
    en: "According to Dooley (1997), what environment is a complex adaptive organization best suited for?",
    ru: "Согласно Dooley (1997), для какой среды лучше всего подходит сложная адаптивная организация?",
    options: [
      {
        id: "a",
        en: "Turbulent, that is one characterized by low actor numerosity and low actor diversity",
        ru: "Для турбулентной среды, то есть среды с низкой численностью акторов и низким разнообразием акторов",
      },
      {
        id: "b",
        en: "One with infrequent technological changes",
        ru: "Для среды с редкими технологическими изменениями",
      },
      {
        id: "c",
        en: "Stable and predictable",
        ru: "Для стабильной и предсказуемой среды",
      },
      {
        id: "d",
        en: "A stable and analyzable environment",
        ru: "Для стабильной и хорошо анализируемой среды",
      },
      NONE_OPT,
    ],
    correct: "e",
    why_en:
      "CLASSIC EXAM TRAP = E! A CAO fits a turbulent environment with HIGH actor numerosity and HIGH actor diversity. Option A slyly flips 'high' to 'low'!",
    why_ru:
      "КЛАССИЧЕСКАЯ ЛОВУШКА ЭКЗАМЕНА = E! Сложная адаптивная организация (CAO) подходит для турбулентной среды с ВЫСОКОЙ численностью акторов и ВЫСОКИМ разнообразием акторов. Вариант A хитро подменяет «высокие» на «низкие»!",
  },
  {
    id: "p4",
    week: "Week 6",
    topic: "Business Models",
    past: true,
    en: "The activity of solving and resolving customer problems is a key activity in the:",
    ru: "Деятельность по решению и урегулированию проблем клиентов является ключевой в:",
    options: [
      {
        id: "a",
        en: "Value network business model",
        ru: "Бизнес-модели Value Network (сеть ценности)",
      },
      {
        id: "b",
        en: "Value shop business model",
        ru: "Бизнес-модели Value Shop (мастерская ценности)",
      },
      {
        id: "c",
        en: "Value chain business model",
        ru: "Бизнес-модели Value Chain (цепочка ценности)",
      },
      {
        id: "d",
        en: "Value co-creation business model",
        ru: "Бизнес-модели Value Co-creation (совместное создание ценности)",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Stabell & Fjeldstad (1998): Value Shop (intensive technology) creates value by resolving unique customer problems (e.g., hospitals, consulting).",
    why_ru:
      "Stabell & Fjeldstad (1998): Value Shop (интенсивная технология) создаёт ценность путём решения уникальных проблем клиентов (например, больницы и консалтинг).",
  },
  {
    id: "p5",
    week: "Week 5",
    topic: "Blockchain",
    past: true,
    en: "A Blockchain is:",
    ru: "Блокчейн — это:",
    options: [
      {
        id: "a",
        en: "Based on the concept of Bitcoin; the two phenomena are not divisible",
        ru: "Система, основанная на концепции Bitcoin; эти два явления неделимы",
      },
      {
        id: "b",
        en: "Built on independent blocks (not related among themselves)",
        ru: "Система, построенная на независимых блоках, не связанных между собой",
      },
      {
        id: "c",
        en: "A ledger of facts replicated across several computers in a peer-to-peer structure",
        ru: "Реестр фактов, реплицированный на нескольких компьютерах в одноранговой (P2P) структуре",
      },
      {
        id: "d",
        en: "Less robust when the number of its nodes increases",
        ru: "Система, которая становится менее устойчивой при увеличении числа её узлов",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Blockchain is a distributed P2P ledger of cryptographically linked blocks. It is NOT limited to Bitcoin, blocks ARE linked via parent hashes, and more nodes make it MORE robust.",
    why_ru:
      "Блокчейн — это распределённый P2P-реестр криптографически связанных блоков. Он НЕ ограничен одним Bitcoin, блоки связаны между собой через хеши родительских блоков, а рост числа узлов делает его БОЛЕЕ устойчивым.",
  },
  {
    id: "p6",
    week: "Week 6",
    topic: "Diffusion (Rogers)",
    past: true,
    en: "According to Rogers (1983), innovation diffusion:",
    ru: "Согласно Rogers (1983), диффузия инноваций:",
    options: [
      {
        id: "a",
        en: "Is a special kind of communication",
        ru: "Является особым видом коммуникации",
      },
      {
        id: "b",
        en: "Is the process through which individuals autonomously decide whether to adopt a new technology based on perceived usefulness and perceived ease of use",
        ru: "Является процессом, в котором индивиды автономно решают, принимать ли новую технологию, основываясь на воспринимаемой полезности и простоте использования",
      },
      {
        id: "c",
        en: "Is socially determined, with negligible or no influence of innovation characteristics",
        ru: "Является социально предопределённой, при этом характеристики самой инновации почти или совсем не влияют",
      },
      {
        id: "d",
        en: "Spreads faster in networks characterized by structural equivalence",
        ru: "Распространяется быстрее в сетях, характеризующихся структурной эквивалентностью",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Rogers defines diffusion as 'a special kind of communication, in that the messages are concerned with new ideas.' Option B is a classic TAM (Davis) distractor!",
    why_ru:
      "Rogers определяет диффузию как «особый вид коммуникации, в котором сообщения касаются новых идей». Вариант B — классическая ловушка из модели TAM (Davis)!",
  },
  {
    id: "p7",
    week: "Week 6",
    topic: "Business Models",
    past: true,
    en: "Considering Value Configuration Models (Stabell & Fjeldstad), the Value Network:",
    ru: "В моделях конфигурации ценности (Stabell & Fjeldstad) модель Value Network:",
    options: [
      {
        id: "a",
        en: "Aims to investigate and analyze customers' problems in order to propose solutions",
        ru: "Нацелена на исследование и анализ проблем клиентов для того, чтобы предложить решения",
      },
      {
        id: "b",
        en: "Its main aim is to facilitate relationships among customers, requiring a broad user base and stable/safe connection flow",
        ru: "Её главная цель — облегчать связи между клиентами; для этого важны широкая база пользователей и стабильный, безопасный поток соединений/информации",
      },
      {
        id: "c",
        en: "Is based on the Internet: every digital business is automatically a Value Network model",
        ru: "Основана на возможностях Интернета: каждый цифровой бизнес автоматически является моделью Value Network",
      },
      {
        id: "d",
        en: "Has 'problem solving' as the core of its model",
        ru: "Имеет «решение проблем» в качестве ядра своей модели",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Value Network uses mediating technology to link interdependent customers. Not every digital firm is a Value Network (e.g., an online factory/retailer can still be a Chain). Options A and D describe Value Shop.",
    why_ru:
      "Value Network использует посредническую (mediating) технологию для связывания взаимозависимых клиентов. Не каждая цифровая фирма является Value Network (например, онлайн-производитель остаётся Value Chain). Варианты A и D описывают Value Shop.",
  },
  {
    id: "p8",
    week: "Week 6",
    topic: "Diffusion (Rogers)",
    past: true,
    en: "In the context of Rogers's theory of innovation diffusion, system's norms refer to:",
    ru: "В контексте теории диффузии инноваций Rogers нормы системы (system's norms) означают:",
    options: [
      {
        id: "a",
        en: "The range of legally accepted behavior that guides the members of a social system",
        ru: "Диапазон юридически разрешённого поведения, который направляет членов социальной системы",
      },
      {
        id: "b",
        en: "The degree to which an individual can influence others' attitudes with relative frequency",
        ru: "Степень, в которой индивид способен относительно часто влиять на установки других людей в желаемом направлении",
      },
      {
        id: "c",
        en: "The patterned arrangements of the units in a system",
        ru: "Упорядоченное расположение и структуру связей элементов в системе",
      },
      {
        id: "d",
        en: "The range of tolerable behavior that represents a standard for members of a social system, although not legally binding",
        ru: "Диапазон допустимого поведения, представляющий собой стандарт для членов социальной системы, хотя и не являющийся юридически обязательным",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "Exact slide definition: System norms = established range of tolerable behavior serving as a guide/standard (NOT law!). Option B is opinion leadership, and Option C is system structure.",
    why_ru:
      "Точное определение со слайдов: нормы системы — это установленный диапазон допустимого поведения, служащий ориентиром/стандартом (но НЕ закон!). Вариант B — это opinion leadership, а вариант C — структура системы.",
  },
  {
    id: "p9",
    week: "Week 7",
    topic: "TAM & UTAUT",
    past: true,
    en: "According to the original Technology Acceptance Model (TAM), 'Perceived Ease of Use' is defined as:",
    ru: "Согласно оригинальной модели принятия технологий (TAM), «воспринимаемая простота использования» (Perceived Ease of Use) определяется как:",
    options: [
      {
        id: "a",
        en: "The degree to which a person believes that using a particular system would enhance his or her job performance",
        ru: "Степень, в которой человек верит, что использование конкретной системы улучшит его рабочую эффективность",
      },
      {
        id: "b",
        en: "The degree to which a person believes that using a particular system would be free of effort",
        ru: "Степень, в которой человек верит, что использование конкретной системы не потребует лишних усилий (будет свободным от усилий)",
      },
      {
        id: "c",
        en: "The degree to which a person believes that using a particular system would be fun",
        ru: "Степень, в которой человек верит, что использование конкретной системы будет весёлым и приятным",
      },
      {
        id: "d",
        en: "The degree to which a system meets users' expectations with minimum errors",
        ru: "Степень, в которой система отвечает ожиданиям пользователей при минимальном количестве ошибок",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Davis (1989): Perceived Ease of Use (PEOU) = 'free of effort'. Option A is the exact definition of Perceived Usefulness (PU)!",
    why_ru:
      "Davis (1989): Perceived Ease of Use (PEOU) = «без усилий» (free of effort). Вариант A — это точное определение Perceived Usefulness (PU)!",
  },
  {
    id: "p10",
    week: "Week 2",
    topic: "Org & Networks",
    past: true,
    en: "The Internet is based on which communication protocol?",
    ru: "На каком коммуникационном протоколе основан Интернет?",
    options: [
      {
        id: "a",
        en: "The World Wide Web (WWW) protocol",
        ru: "Протокол World Wide Web (WWW)",
      },
      { id: "b", en: "The SHA-256 protocol", ru: "Протокол SHA-256" },
      { id: "c", en: "The TCP/IP protocol", ru: "Протокол TCP/IP" },
      {
        id: "d",
        en: "Many different protocols because web pages use different SEO algorithms",
        ru: "Множество разных протоколов, так как веб-страницы используют разные алгоритмы SEO для видимости",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "The Internet runs on TCP/IP. The World Wide Web (WWW) is a service running on top of the Internet; SHA-256 is a cryptographic hash function.",
    why_ru:
      "Интернет работает на протоколе TCP/IP. World Wide Web (WWW) — это сервис, работающий поверх Интернета; SHA-256 — криптографическая хеш-функция.",
  },
  {
    id: "p11",
    week: "Week 2",
    topic: "Org & Networks",
    past: true,
    en: "Which of the following is NOT an advantage of using cloud computing services?",
    ru: "Что из перечисленного НЕ является преимуществом использования облачных вычислений (cloud computing)?",
    options: [
      { id: "a", en: "Instant scalability", ru: "Мгновенная масштабируемость" },
      {
        id: "b",
        en: "Pay per use",
        ru: "Оплата по факту использования (pay per use)",
      },
      {
        id: "c",
        en: "Lower initial investment in hardware",
        ru: "Более низкие первоначальные инвестиции в оборудование",
      },
      {
        id: "d",
        en: "Low dependence on the service provider",
        ru: "Низкая зависимость от поставщика облачных услуг",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "Cloud computing actually creates HIGH dependence on the service provider (vendor lock-in), NOT low dependence.",
    why_ru:
      "Облачные вычисления на самом деле создают ВЫСОКУЮ зависимость от поставщика услуг (vendor lock-in), а НЕ низкую зависимость.",
  },
  {
    id: "p12",
    week: "Week 5",
    topic: "Blockchain",
    past: true,
    en: "Encryption is the process of:",
    ru: "Шифрование (Encryption) — это процесс:",
    options: [
      {
        id: "a",
        en: "Sending a message through a very trusted communication channel or messenger",
        ru: "Отправки сообщения через очень надёжный канал связи или доверенного курьера",
      },
      {
        id: "b",
        en: "Using a VPN in order to avoid data sniffing",
        ru: "Использования VPN (виртуальной частной сети) для защиты от перехвата данных",
      },
      {
        id: "c",
        en: "Scrambling the contents of a text/file so that it cannot be read without the proper decryption key",
        ru: "Перемешивания содержимого текста или файла таким образом, чтобы его нельзя было прочитать без правильного ключа расшифровки",
      },
      {
        id: "d",
        en: "An ancient technique no longer used in digital systems",
        ru: "Скрытия сообщения с помощью древнего метода, который больше не используется в современных цифровых системах",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Encryption transforms readable plaintext into scrambled ciphertext that requires a decryption key to read. VPN is a network tunnel, not the definition of encryption.",
    why_ru:
      "Шифрование преобразует читаемый текст в перемешанный шифротекст, для чтения которого требуется ключ расшифровки. VPN — это сетевой туннель, а не определение шифрования.",
  },
  {
    id: "p13",
    week: "Week 5",
    topic: "Blockchain",
    past: true,
    en: "Bitcoins are:",
    ru: "Биткоины:",
    options: [
      {
        id: "a",
        en: "Inflationary by design, as provided in a limited supply",
        ru: "Инфляционные по своей конструкции, поскольку имеют ограниченное предложение",
      },
      {
        id: "b",
        en: "Based on a decentralized system",
        ru: "Основаны на децентрализованной системе",
      },
      {
        id: "c",
        en: "Unlimited in supply, as they only exist digitally",
        ru: "Неограничены по предложению, так как существуют только в цифровом виде",
      },
      {
        id: "d",
        en: "A cryptocurrency backed in gold by the UN",
        ru: "Криптовалюта, обеспеченная золотом со стороны ООН",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Bitcoin runs on a decentralized peer-to-peer network with a capped (non-inflationary) supply. Note that Option A contradicts itself: a limited supply is deflationary/inflation-free, not inflationary!",
    why_ru:
      "Bitcoin работает в децентрализованной P2P-сети и имеет ограниченную (неинфляционную) эмиссию. Обрати внимание, что вариант A противоречит сам себе: ограниченное предложение дефляционно/без инфляции, а не инфляционно!",
  },
  {
    id: "p14",
    week: "Week 9",
    topic: "Prototyping & Design",
    past: true,
    en: "In Design Thinking, within the Double Diamond design framework:",
    ru: "В дизайн-мышлении (Design Thinking) в рамках модели Double Diamond:",
    options: [
      {
        id: "a",
        en: "Convergence is the first stage, aligning stakeholders on the problem",
        ru: "Конвергенция является первым этапом, выравнивающим всех стейкхолдеров по сути проблемы",
      },
      {
        id: "b",
        en: "Divergence occurs first to identify potential solutions to a problem",
        ru: "Дивергенция происходит на первом этапе, чтобы выявить потенциальные решения проблемы",
      },
      {
        id: "c",
        en: "Convergence occurs as both the first and third stage",
        ru: "Конвергенция происходит одновременно на первом и на третьем этапах процесса",
      },
      {
        id: "d",
        en: "Divergence is the first and third step, allowing stakeholders to explore different perspectives on the problem and possible solutions",
        ru: "Дивергенция является первым и третьим шагами, позволяя стейкхолдерам исследовать разные взгляды на проблему и возможные решения",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "The four stages are: 1) Discover (Diverge problem) → 2) Define (Converge problem) → 3) Develop (Diverge solutions) → 4) Deliver (Converge solution). Trap B says the 1st stage explores solutions—no, the 1st stage explores the PROBLEM!",
    why_ru:
      "Четыре этапа идут так: 1) Discover (дивергенция — проблема) → 2) Define (конвергенция — проблема) → 3) Develop (дивергенция — решения) → 4) Deliver (конвергенция — решение). Ловушка B утверждает, что на 1-м этапе ищут решения — нет, на 1-м этапе исследуют ПРОБЛЕМУ!",
  },

  // ==================== WEEK 2–3: ORG, BPM, CULTURE & EPC ====================
  {
    id: "q15",
    week: "Week 2",
    topic: "Org & Networks",
    en: "Which of the following is a CONTINGENCY factor (not a structural dimension) of an organization?",
    ru: "Что из перечисленного является ситуационным (contingency) фактором, а НЕ структурным измерением организации?",
    options: [
      { id: "a", en: "Formalization", ru: "Формализация (Formalization)" },
      { id: "b", en: "Centralization", ru: "Централизация (Centralization)" },
      { id: "c", en: "Environment", ru: "Внешняя среда (Environment)" },
      {
        id: "d",
        en: "Hierarchy of authority",
        ru: "Иерархия власти (Hierarchy of authority)",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Environment, Size, Technology, Goals & Strategy, and Culture are contingency factors. Formalization, Centralization, Specialization, and Hierarchy of authority are internal structural dimensions.",
    why_ru:
      "Внешняя среда, размер, организационная технология, цели/стратегия и культура — это ситуационные (contingency) факторы. Формализация, централизация, специализация и иерархия власти — это внутренние структурные измерения.",
  },
  {
    id: "q16",
    week: "Week 2",
    topic: "Org & Networks",
    en: "Which network topology has NO central hub and offers the highest fault tolerance against single-node failure?",
    ru: "Какая топология сети НЕ имеет центрального хаба и обеспечивает максимальную отказоустойчивость при сбое одного узла?",
    options: [
      {
        id: "a",
        en: "Centralized (Star) network",
        ru: "Централизованная сеть (звезда)",
      },
      {
        id: "b",
        en: "Distributed (Mesh / P2P) network",
        ru: "Распределённая (Mesh / P2P) сеть",
      },
      {
        id: "c",
        en: "Strict hierarchical tree",
        ru: "Строгое иерархическое дерево",
      },
      {
        id: "d",
        en: "Single-hub pipeline",
        ru: "Конвейер с одним центральным узлом",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "In a distributed network, peers connect via multiple redundant paths with no central point of failure (though coordination and governance are harder).",
    why_ru:
      "В распределённой сети узлы соединены множеством резервных путей без единой точки отказа (хотя координация и управление в ней сложнее).",
  },
  {
    id: "q17",
    week: "Week 2",
    topic: "BPM & EPC",
    en: "According to Dumas et al. (2018), which statement about a business process is FALSE?",
    ru: "Согласно Dumas et al. (2018), какое утверждение о бизнес-процессе является НЕВЕРНЫМ?",
    options: [
      {
        id: "a",
        en: "Events happen atomically and have zero duration",
        ru: "События происходят атомарно (мгновенно) и имеют нулевую длительность",
      },
      {
        id: "b",
        en: "A process customer can be an internal actor inside the same organization",
        ru: "Клиентом процесса может быть внутренний актор внутри той же организации",
      },
      {
        id: "c",
        en: "BPR is a broader discipline that encompasses the entire BPM lifecycle",
        ru: "BPR является более широкой дисциплиной, охватывающей весь жизненный цикл BPM",
      },
      {
        id: "d",
        en: "Process implementation involves both organizational change management and process automation",
        ru: "Внедрение процесса включает одновременно управление организационными изменениями и автоматизацию процессов",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "It is the exact opposite: BPR (radical redesign) is a SUBSET of BPM, not broader than BPM.",
    why_ru:
      "Всё ровно наоборот: BPR (радикальный редизайн) является ПОДМНОЖЕСТВОМ (частью) BPM, а не более широкой дисциплиной.",
  },
  {
    id: "q18",
    week: "Week 2",
    topic: "BPM & EPC",
    en: "In the BPM lifecycle (Dumas et al., 2018), what is the primary output of the Process Discovery phase?",
    ru: "В жизненном цикле BPM (Dumas et al., 2018) что является главным результатом этапа Process Discovery (выявления процесса)?",
    options: [
      {
        id: "a",
        en: "An executable BPMS workflow",
        ru: "Исполняемый рабочий процесс (workflow) в BPMS",
      },
      {
        id: "b",
        en: "An AS-IS process model",
        ru: "Модель процесса AS-IS («как есть»)",
      },
      {
        id: "c",
        en: "A TO-BE redesigned process model",
        ru: "Перепроектированная модель процесса TO-BE («как будет»)",
      },
      {
        id: "d",
        en: "A live performance monitoring dashboard",
        ru: "Дашборд живого мониторинга производительности",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Identify → process architecture; Discover → AS-IS model; Analyze → root causes and issues; Redesign → TO-BE model; Implement → executed workflow; Monitor → conformance and performance insights.",
    why_ru:
      "Identify → архитектура процессов; Discover → модель AS-IS; Analyze → корневые причины и проблемы; Redesign → модель TO-BE; Implement → исполняемый процесс; Monitor → данные о соответствии и производительности.",
  },
  {
    id: "q19",
    week: "Week 2",
    topic: "BPM & EPC",
    en: "According to the BPM_EPC_Handout, which technique directly helps REDUCE the temporal cycle time of a process?",
    ru: "Согласно хендауту BPM_EPC, какой приём напрямую помогает СОКРАТИТЬ временной цикл (cycle time) процесса?",
    options: [
      {
        id: "a",
        en: "Converting parallel tasks into strictly sequential steps",
        ru: "Перевод параллельных задач в строго последовательные шаги",
      },
      {
        id: "b",
        en: "Adding extra hierarchical sign-off copies",
        ru: "Добавление дополнительных копий и иерархических подписей",
      },
      {
        id: "c",
        en: "Executing independent activities in parallel, reducing interruptions, and calibrating task durations",
        ru: "Выполнение независимых активностей параллельно, сокращение прерываний и калибровка длительности задач",
      },
      {
        id: "d",
        en: "Increasing the number of handovers between departments",
        ru: "Увеличение числа передач работы между отделами",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Privileging parallel activities over sequential ones (when independent), reordering steps, minimizing interruptions/waits, and calibrating task durations directly reduce cycle time.",
    why_ru:
      "Приоритет параллельных активностей над последовательными (если они независимы), оптимизация порядка шагов, минимизация прерываний/ожиданий и калибровка длительностей напрямую сокращают время цикла.",
  },
  {
    id: "q20",
    week: "Week 2",
    topic: "BPM & EPC",
    en: "According to vom Brocke & Schmiedel (2011), how do 'Customer orientation' and 'Leanness' differ among the 7 BPM values?",
    ru: "Согласно vom Brocke & Schmiedel (2011), чем отличаются ценности «Customer orientation» и «Leanness» среди 7 ценностей BPM?",
    options: [
      {
        id: "a",
        en: "Customer orientation targets process effectiveness, while Leanness targets process efficiency",
        ru: "Customer orientation нацелена на результативность процесса (effectiveness), а Leanness — на его экономичность (efficiency)",
      },
      {
        id: "b",
        en: "Both refer exclusively to cutting software costs",
        ru: "Обе относятся исключительно к сокращению затрат на программное обеспечение",
      },
      {
        id: "c",
        en: "Leanness targets fundamental radical innovation, while Customer orientation targets consistency",
        ru: "Leanness нацелена на фундаментальные радикальные инновации, а Customer orientation — на постоянство",
      },
      {
        id: "d",
        en: "Neither is included among the 7 BPM values",
        ru: "Ни одна из них не включена в 7 ценностей BPM",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Exact distinction from vom Brocke & Schmiedel (2011): Customer orientation = effectiveness; Leanness = efficiency; Continuous improvement = incremental change; Innovation = fundamental renewal.",
    why_ru:
      "Точное разграничение из vom Brocke & Schmiedel (2011): Customer orientation = результативность (effectiveness); Leanness = экономичность (efficiency); Continuous improvement = инкрементальные изменения; Innovation = фундаментальное обновление.",
  },
  {
    id: "q21",
    week: "Week 2",
    topic: "BPM & EPC",
    en: "In vom Brocke & Schmiedel's (2011) BPM Culture Triad, a supportive BPM culture is:",
    ru: "В модели BPM Culture Triad (vom Brocke & Schmiedel, 2011) поддерживающая BPM-культура является:",
    options: [
      {
        id: "a",
        en: "Both necessary and sufficient on its own to guarantee BPM success",
        ru: "Одновременно необходимым и достаточным условием сама по себе для гарантии успеха BPM",
      },
      {
        id: "b",
        en: "Irrelevant once an organization buys an ERP or BPMS tool",
        ru: "Неважной, как только организация покупает ERP- или BPMS-инструмент",
      },
      {
        id: "c",
        en: "A necessary, yet not sufficient, condition for BPM success",
        ru: "Необходимым, но НЕ достаточным условием успеха BPM",
      },
      {
        id: "d",
        en: "Comprised solely of visible IT structures without underlying values",
        ru: "Состоящей исключительно из видимых IT-структур без глубинных ценностей",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Verbatim from p. 10 of vom Brocke & Schmiedel (2011): BPM culture is 'a necessary, yet not sufficient means to obtain BPM success' (you also need strategy, governance, methods, IT, and people).",
    why_ru:
      "Дословно со стр. 10 статьи vom Brocke & Schmiedel (2011): BPM-культура — это «необходимое, но не достаточное средство достижения успеха BPM» (нужны также стратегия, governance, методы, IT и люди).",
  },
  {
    id: "q22",
    week: "Week 3",
    topic: "BPM & EPC",
    en: "In an Event-driven Process Chain (EPC) diagram, which sequence is STRICTLY ILLEGAL?",
    ru: "В диаграмме Event-driven Process Chain (EPC) какая последовательность СТРОГО ЗАПРЕЩЕНА?",
    options: [
      {
        id: "a",
        en: "Start Event → Function → End Event",
        ru: "Начальное событие → Функция → Конечное событие",
      },
      {
        id: "b",
        en: "Function → XOR split → two mutually exclusive Events",
        ru: "Функция → XOR-разветвление → два взаимоисключающих События",
      },
      {
        id: "c",
        en: "Event → AND split → two parallel Functions",
        ru: "Событие → AND-разветвление → две параллельные Функции",
      },
      {
        id: "d",
        en: "Event → XOR split → two alternative Functions",
        ru: "Событие → XOR-разветвление → две альтернативные Функции",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "Events are PASSIVE states and CANNOT make decisions! An XOR split or OR split MUST follow a Function, never an Event. Only an AND split can directly follow an Event.",
    why_ru:
      "События — это ПАССИВНЫЕ состояния, и они НЕ МОГУТ принимать решения! XOR-разветвление или OR-разветвление ОБЯЗАНЫ идти после Функции, но никогда не после События. Напрямую после События может идти только AND-разветвление.",
  },
  {
    id: "q23",
    week: "Week 3",
    topic: "BPM & EPC",
    en: "Which EPC connector is required when 'depending on setup, the club may need snacks, extra chairs, or both'?",
    ru: "Какой коннектор EPC требуется, когда «в зависимости от формата клубу могут понадобиться снэки, дополнительные стулья или оба варианта»?",
    options: [
      {
        id: "a",
        en: "XOR split followed by XOR join",
        ru: "XOR-разветвление (split), за которым следует XOR-слияние (join)",
      },
      {
        id: "b",
        en: "AND split followed by AND join",
        ru: "AND-разветвление (split), за которым следует AND-слияние (join)",
      },
      {
        id: "c",
        en: "OR split (after a Function) followed by OR join",
        ru: "OR-разветвление (после Функции), за которым следует OR-слияние (join)",
      },
      {
        id: "d",
        en: "Two direct outgoing arrows from the preceding Event",
        ru: "Две прямые исходящие стрелки из предшествующего События",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "'A, B, or both' = inclusive OR (one, several, or all branches). Remember: put a Function ('Determine setup needs') before the OR split, and close it with an OR join!",
    why_ru:
      "«A, B или оба» = инклюзивное OR (одна, несколько или все ветки). Помни: ставь Функцию («Determine setup needs») перед OR-split и закрывай ветки таким же OR-join!",
  },
  {
    id: "q24",
    week: "Week 3",
    topic: "BPM & EPC",
    en: "In EPC notation, how should an Event and a Function be drawn and labeled?",
    ru: "В нотации EPC как следует рисовать и подписывать Событие и Функцию?",
    options: [
      {
        id: "a",
        en: "Event = Rectangle (Verb + Object); Function = Hexagon (Object + Past Tense)",
        ru: "Событие = прямоугольник (глагол + объект); Функция = шестиугольник (объект + прошедшее время)",
      },
      {
        id: "b",
        en: "Event = Hexagon (Object + Past Tense, passive state); Function = Rounded Rectangle (Verb + Object, active task)",
        ru: "Событие = шестиугольник (объект + прошедшее время, пассивное состояние); Функция = скруглённый прямоугольник (глагол + объект, активная задача)",
      },
      {
        id: "c",
        en: "Both are drawn as circles and can connect directly to each other without alternation",
        ru: "Оба рисуются в виде кружков и могут соединяться друг с другом напрямую без чередования",
      },
      {
        id: "d",
        en: "Events consume time and resources, whereas Functions do not",
        ru: "События потребляют время и ресурсы, тогда как Функции — нет",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "BPM_EPC_Handout: Event = Hexagon, passive state, 0 time/resources, 'Object + past participle' (e.g., 'Room reserved'). Function = Rounded Rectangle, active work, consumes time/resources, 'Verb + object' (e.g., 'Reserve room').",
    why_ru:
      "BPM_EPC_Handout: Событие = шестиугольник, пассивное состояние, 0 времени и ресурсов, «Объект + прошедшее время» (например, «Room reserved»). Функция = скруглённый прямоугольник, активная работа, тратит время/ресурсы, «Глагол + объект» (например, «Reserve room»).",
  },

  // ==================== WEEK 4: AI, DELL'ACQUA, C&B, HANDA, DELLERMANN ====================
  {
    id: "q25",
    week: "Week 4",
    topic: "AI Papers",
    en: "In Dell'Acqua et al. (2026 — BCG field experiment with GPT-4), what happened on the task OUTSIDE the jagged technological frontier?",
    ru: "В исследовании Dell'Acqua et al. (2026 — полевой эксперимент в BCG с GPT-4) что произошло с задачей ЗА пределами «рваной технологической границы»?",
    options: [
      {
        id: "a",
        en: "Correctness dropped by ~19 percentage points, and the 'GPT + prompt overview' group actually had LOWER accuracy (60%) than 'GPT only' (70.6%)",
        ru: "Точность упала примерно на 19 процентных пунктов, причём группа «GPT + обучение промптам» показала БОЛЕЕ НИЗКУЮ точность (60%), чем группа «только GPT» (70.6%)",
      },
      {
        id: "b",
        en: "Prompt engineering training eliminated errors and raised accuracy above the control group",
        ru: "Обучение промпт-инжинирингу полностью устранило ошибки и подняло точность выше контрольной группы",
      },
      {
        id: "c",
        en: "Wrong AI-assisted recommendations were easily spotted because graders rated them less coherent",
        ru: "Неверные рекомендации с ИИ легко выявлялись, так как оценщики ставили им более низкую оценку за связность",
      },
      {
        id: "d",
        en: "Consultants refused to use GPT-4 outside the frontier",
        ru: "Консультанты отказались использовать GPT-4 за пределами границы",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Outside the frontier: Control 84.5% → GPT-only 70.6% → GPT+overview 60.0%! Worse still, blind graders rated the WRONG AI answers as MORE coherent and persuasive (+18–25%)!",
    why_ru:
      "За границей: контроль 84.5% → только GPT 70.6% → GPT+тренинг 60.0%! Более того, слепые оценщики оценивали НЕВЕРНЫЕ ответы с ИИ как БОЛЕЕ связные и убедительные (+18–25%)!",
  },
  {
    id: "q26",
    week: "Week 4",
    topic: "AI Papers",
    en: "In Dell'Acqua et al. (2026), INSIDE the jagged technological frontier, how did AI affect top-half vs. bottom-half performers?",
    ru: "В Dell'Acqua et al. (2026) ВНУТРИ «рваной технологической границы» как ИИ повлиял на более сильных и более слабых сотрудников?",
    options: [
      {
        id: "a",
        en: "Only top-half performers gained; bottom-half performers were harmed",
        ru: "Выиграли только более сильные сотрудники; более слабым был нанесён вред",
      },
      {
        id: "b",
        en: "Bottom-half performers gained, while top-half performers suffered a severe quality drop",
        ru: "Более слабые улучшили результат, тогда как у более сильных качество резко упало",
      },
      {
        id: "c",
        en: "Both groups improved meaningfully, with bottom-half performers gaining the most (skill equalizer)",
        ru: "Обе группы значимо улучшили результат, причём нижняя половина получила наибольший прирост (эффект выравнивания)",
      },
      {
        id: "d",
        en: "Neither group improved in speed or quality",
        ru: "Ни одна из групп не улучшила ни скорость, ни качество",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Inside the frontier: +12.2% tasks, 25.1% faster, +32% quality; BOTH top-half and bottom-half consultants benefited significantly, with bottom-half improving the most.",
    why_ru:
      "Внутри границы: +12.2% задач, на 25.1% быстрее и +32% качества; значимую выгоду получили ОБЕ половины консультантов (и сильные, и слабые), но нижняя половина выросла сильнее всего.",
  },
  {
    id: "q27",
    week: "Week 4",
    topic: "AI Papers",
    en: "According to Crowston & Bolici (2019 — Impacts of Machine Learning on Work), Machine Learning expands automation especially to tasks with:",
    ru: "Согласно Crowston & Bolici (2019 — влияние машинного обучения на работу), ML расширяет автоматизацию особенно на задачи с:",
    options: [
      {
        id: "a",
        en: "Low analyzability and FEW exceptions",
        ru: "Низкой анализируемостью и МАЛЫМ числом исключений",
      },
      {
        id: "b",
        en: "Low analyzability and MANY exceptions (highly non-routine)",
        ru: "Низкой анализируемостью и МНОЖЕСТВОМ исключений (крайне нерутинные)",
      },
      {
        id: "c",
        en: "Unstable, constantly shifting input-output rules",
        ru: "Нестабильными, постоянно меняющимися правилами связи входа и выхода",
      },
      {
        id: "d",
        en: "Zero training data available",
        ru: "Полным отсутствием обучающих данных",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Traditional rule-based software needs high analyzability + few exceptions. ML learns patterns from data, conquering LOW analyzability + FEW exceptions—but high exceptions and unstable tasks remain hard to automate!",
    why_ru:
      "Традиционный софт на правилах требует высокой анализируемости и малого числа исключений. ML учит паттерны из данных и осваивает задачи с НИЗКОЙ анализируемостью и МАЛЫМ числом исключений, но множество исключений и нестабильные задачи всё равно трудно автоматизировать!",
  },
  {
    id: "q28",
    week: "Week 4",
    topic: "AI Papers",
    en: "In Crowston & Bolici's (2019) 3 automated task patterns, which risk is specifically tied to Level 6 (Blended Decision Making) vs. Level 10 (Complete Automation)?",
    ru: "В 3 автоматизированных паттернах Crowston & Bolici (2019) какой риск конкретно связан с Level 6 (Blended Decision Making) vs Level 10 (Complete Automation)?",
    options: [
      {
        id: "a",
        en: "Level 6 risks eroding the entry-level learning pipeline (AI takes easy cases juniors learn on); Level 10 carries the highest risk of automation surprises & peripheralization",
        ru: "Level 6 грозит разрушить обучение новичков (ИИ забирает простые кейсы, на которых учатся джуниоры); Level 10 несёт наибольший риск automation surprises и периферализации",
      },
      {
        id: "b",
        en: "Level 6 removes all human involvement completely; Level 10 keeps locus of control inside human hands",
        ru: "Level 6 полностью исключает участие человека; Level 10 оставляет локус контроля в руках человека",
      },
      {
        id: "c",
        en: "Level 10 eliminates all skill demands for human monitors",
        ru: "Level 10 полностью устраняет любые требования к навыкам операторов-наблюдателей",
      },
      {
        id: "d",
        en: "Level 2 (Digitization) is the highest level of AI automation",
        ru: "Level 2 (цифровизация) является высшим уровнем автоматизации ИИ",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "L3–4 = Decision Support (human in control); L6 = Blended (AI takes easy cases, defers exceptions → junior pipeline deskilling); L10 = Complete Automation → peripheralization (Adler: can deskill OR raise monitoring skill needs) & highest risk of automation surprises!",
    why_ru:
      "L3–4 = Decision Support (контроль у человека); L6 = Blended (ИИ берёт простые кейсы и передаёт исключения → разрушение обучения новичков); L10 = Complete Automation → периферализация (по Adler: может как десквалифицировать, так и повысить требования к навыкам мониторинга) и максимальный риск automation surprises!",
  },
  {
    id: "q29",
    week: "Week 4",
    topic: "AI Papers",
    en: "In Crowston & Bolici (2025 — Deskilling and Upskilling with AI), what empirically allowed experts to maintain their performance advantage across the 12 reviewed studies?",
    ru: "В Crowston & Bolici (2025 — Deskilling и Upskilling с ИИ) что эмпирически позволило экспертам сохранить преимущество в 12 проанализированных исследованиях?",
    options: [
      {
        id: "a",
        en: "Superior prompt engineering skills in every single study",
        ru: "Превосходные навыки промпт-инжиниринга в каждом отдельном исследовании",
      },
      {
        id: "b",
        en: "Using pre-formed, fixed prompts without editing outputs",
        ru: "Использование заранее заданных фиксированных промптов без редактирования вывода",
      },
      {
        id: "c",
        en: "Critically evaluating, verifying, and editing/integrating AI outputs (NOT prompting alone)",
        ru: "Критическая оценка, проверка и редактирование/интеграция результатов ИИ (а НЕ сам по себе промптинг)",
      },
      {
        id: "d",
        en: "Giving experts a more accurate (though still imperfect) AI, which always prevented over-delegation",
        ru: "Предоставление экспертам более точного (хотя всё ещё несовершенного) ИИ, что всегда предотвращало чрезмерное делегирование",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Crowston & Bolici (2025) highlight a striking finding: ZERO reviewed studies showed prompting skill gave experts an edge—output evaluation and integration preserved expert skill ('skill maintaining'). And in Dell'Acqua (2024), a MORE accurate (but imperfect) AI actually caused experienced recruiters to over-delegate and perform WORSE!",
    why_ru:
      "Crowston & Bolici (2025) отмечают поразительный факт: НОЛЬ рассмотренных исследований показали, что промптинг дал экспертам преимущество — их навык сохранялся («skill maintaining») за счёт оценки и интеграции вывода! А в исследовании Dell'Acqua (2024) БОЛЕЕ точный (но несовершенный) ИИ заставил опытных рекрутеров чрезмерно делегировать и сработать ХУЖЕ!",
  },
  {
    id: "q30",
    week: "Week 4",
    topic: "AI Papers",
    en: "According to Handa et al. (2025 — Anthropic Economic Index), how are the 5 collaboration patterns divided between Augmentation (57%) and Automation (43%)?",
    ru: "Согласно Handa et al. (2025 — индекс Anthropic), как 5 паттернов взаимодействия распределяются между Аугментацией (57%) и Автоматизацией (43%)?",
    options: [
      {
        id: "a",
        en: "Augmentative = Task Iteration, Learning, Validation; Automative = Directive, Feedback Loop",
        ru: "Аугментация = Task Iteration, Learning, Validation; Автоматизация = Directive, Feedback Loop",
      },
      {
        id: "b",
        en: "Augmentative = Directive, Feedback Loop; Automative = Task Iteration, Learning, Validation",
        ru: "Аугментация = Directive, Feedback Loop; Автоматизация = Task Iteration, Learning, Validation",
      },
      {
        id: "c",
        en: "Augmentative = Feedback Loop, Validation; Automative = Learning, Directive",
        ru: "Аугментация = Feedback Loop, Validation; Автоматизация = Learning, Directive",
      },
      {
        id: "d",
        en: "90% of Claude usage is pure Automation and only 10% is Augmentation",
        ru: "90% использования Claude составляет чистая автоматизация и лишь 10% — аугментация",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "HUGE TRAP! 'Feedback Loop' (human merely relaying compiler/environment errors back to Claude while coding) is classified under AUTOMATIVE (43%), NOT Augmentative (57%)!",
    why_ru:
      "КРУПНАЯ ЛОВУШКА! «Feedback Loop» (когда человек просто пересылает ошибки компилятора или среды обратно в Claude при отладке кода) отнесён к AUTOMATIVE (43%), а НЕ к Augmentative (57%)!",
  },
  {
    id: "q31",
    week: "Week 4",
    topic: "AI Papers",
    en: "In Handa et al. (2025 — Anthropic Economic Index), AI usage across O*NET Job Zones (barriers to entry) PEAKS in:",
    ru: "В Handa et al. (2025 — индекс Anthropic) использование ИИ по уровням подготовки O*NET (Job Zones) достигает ПИКА в:",
    options: [
      {
        id: "a",
        en: "Job Zone 1 (minimal preparation / manual jobs)",
        ru: "Job Zone 1 (минимальная подготовка / ручной труд)",
      },
      {
        id: "b",
        en: "Job Zone 5 (extensive preparation / advanced doctoral & medical degrees)",
        ru: "Job Zone 5 (максимальная подготовка / учёные степени и врачи)",
      },
      {
        id: "c",
        en: "Job Zone 4 (considerable preparation / typically Bachelor's degree, e.g., software developers)",
        ru: "Job Zone 4 (значительная подготовка / обычно степень бакалавра, например разработчики ПО)",
      },
      {
        id: "d",
        en: "Usage is completely flat and identical across all 5 Job Zones",
        ru: "Использование абсолютно одинаково и равномерно по всем 5 зонам",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Job Zone 4 has a 1.50× representation ratio (54.45% of convs vs 36.33% baseline), then DROPS sharply in Job Zone 5 (0.58×) due to regulations, sensitive data, and physical tasks (e.g., physicians).",
    why_ru:
      "В Job Zone 4 коэффициент представленности равен 1.50× (54.45% чатов против 36.33% базы), а в Job Zone 5 резко ПАДАЕТ до 0.58× из-за регуляций, чувствительных данных и физических задач (например, у врачей).",
  },
  {
    id: "q32",
    week: "Week 4",
    topic: "AI Papers",
    en: "According to Dellermann et al. (2019), how does Hybrid Intelligence differ from Collective Intelligence and standard Human-in-the-Loop ML?",
    ru: "Согласно Dellermann et al. (2019), чем Hybrid Intelligence отличается от Collective Intelligence и стандартного Human-in-the-Loop ML?",
    options: [
      {
        id: "a",
        en: "Hybrid Intelligence combines HETEROGENEOUS agents (humans + AI) to achieve superior results neither gets alone AND continuously learn from each other bidirectionally",
        ru: "Hybrid Intelligence объединяет РАЗНОРОДНЫХ агентов (людей + ИИ), чтобы достигать результатов выше каждого по отдельности И непрерывно взаимно учиться друг у друга",
      },
      {
        id: "b",
        en: "Hybrid Intelligence relies only on homogeneous crowds of humans (wisdom of crowds)",
        ru: "Hybrid Intelligence опирается только на однородные группы людей (мудрость толпы)",
      },
      {
        id: "c",
        en: "Hybrid Intelligence aims to MAXIMIZE human trust in AI so users never question outputs",
        ru: "Hybrid Intelligence стремится МАКСИМИЗИРОВАТЬ доверие человека к ИИ, чтобы пользователи никогда не ставили выводы под сомнение",
      },
      {
        id: "d",
        en: "Hybrid Intelligence requires all agents to always hold identical aligned goals",
        ru: "Hybrid Intelligence требует, чтобы все агенты всегда имели полностью совпадающие цели",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "3 traps avoided: (1) Collective Intelligence = homogeneous agents, Hybrid Intelligence = heterogeneous agents; (2) Trust should be CALIBRATED (balance trust and distrust), NOT maximized; (3) Agent goals need NOT always be aligned (e.g., adversarial game teaching).",
    why_ru:
      "Здесь разобраны 3 ловушки сразу: (1) Collective Intelligence = однородные агенты, Hybrid Intelligence = разнородные; (2) доверие нужно КАЛИБРОВАТЬ (баланс доверия и недоверия), а НЕ максимизировать; (3) цели агентов НЕ обязаны всегда совпадать (например, обучение через состязательную игру).",
  },
  {
    id: "q33",
    week: "Week 4",
    topic: "AI Handout",
    en: "In the AI Handout (Ch. 5), what does the 'Automation–Augmentation Paradox' state?",
    ru: "В AI Handout (гл. 5) что утверждает «парадокс автоматизации–аугментации» (Automation–Augmentation Paradox)?",
    options: [
      {
        id: "a",
        en: "Organizations must strictly choose either 100% automation or 100% augmentation forever",
        ru: "Организации должны жёстко выбрать раз и навсегда либо 100% автоматизацию, либо 100% аугментацию",
      },
      {
        id: "b",
        en: "Automation and augmentation are interdependent across TIME (sequential duality, e.g., concept drift) and SPACE (simultaneous duality within the same routine)",
        ru: "Автоматизация и аугментация взаимозависимы во ВРЕМЕНИ (последовательная дуальность, например при concept drift) и в ПРОСТРАНСТВЕ (одновременная дуальность внутри одной и той же рутины)",
      },
      {
        id: "c",
        en: "Automation always eliminates the need for human oversight permanently",
        ru: "Автоматизация навсегда и полностью устраняет необходимость контроля со стороны человека",
      },
      {
        id: "d",
        en: "Augmentation is only useful for simple, repetitive manual tasks",
        ru: "Аугментация полезна только для простых, повторяющихся ручных задач",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Sequential duality: augmentation trains AI → automation → when concept drift occurs, humans return to augment/retrain. Simultaneous duality: automating CV screening feeds directly into an AI-augmented human interview.",
    why_ru:
      "Последовательная дуальность: аугментация обучает ИИ → автоматизация → при смене условий (concept drift) люди возвращаются для аугментации и переобучения. Одновременная дуальность: автоматизированный отбор резюме напрямую питает аугментированное ИИ интервью с человеком.",
  },
  {
    id: "q34",
    week: "Week 4",
    topic: "AI Handout",
    en: "In the AI Handout (Ch. 5), what is 'Phantom Accountability'?",
    ru: "В AI Handout (гл. 5) что означает понятие «фантомная ответственность» (Phantom Accountability)?",
    options: [
      {
        id: "a",
        en: "AI systems are legally fined instead of human employees",
        ru: "Системы ИИ юридически штрафуются вместо сотрудников-людей",
      },
      {
        id: "b",
        en: "Opaque 'black-box' AI makes the real decision, yet legal/organizational frameworks hold the human operator fully accountable for outcomes they cannot comprehend or reverse-engineer",
        ru: "Непрозрачный ИИ («чёрный ящик») фактически принимает решение, однако правовые и организационные рамки возлагают полную ответственность на оператора-человека, который не может понять или проверить логику машины",
      },
      {
        id: "c",
        en: "Workers deliberately hide their tacit knowledge from colleagues",
        ru: "Сотрудники намеренно скрывают свои неявные знания от коллег",
      },
      {
        id: "d",
        en: "Auditing AI takes more effort than doing the task manually",
        ru: "Проверка работы ИИ требует больше усилий, чем ручное выполнение задачи",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Phantom accountability = mismatch between algorithmic decision power (black box) and human formal responsibility. Know the neighboring terms: C = knowledge hiding, D = overhead paradox.",
    why_ru:
      "Фантомная ответственность — это разрыв между реальной властью алгоритма («чёрного ящика») и формальной ответственностью человека. Соседние термины: C — сокрытие знаний (knowledge hiding), D — парадокс накладных расходов (overhead paradox).",
  },
  {
    id: "q35",
    week: "Week 4",
    topic: "AI Handout",
    en: "When an experienced professional rejects highly accurate AI advice after seeing the algorithm make one minor mistake, this is called:",
    ru: "Когда опытный профессионал отвергает высокоточные рекомендации ИИ после того, как увидел одну мелкую ошибку алгоритма, это называется:",
    options: [
      {
        id: "a",
        en: "Automation bias",
        ru: "Предвзятость в пользу автоматизации (Automation bias)",
      },
      {
        id: "b",
        en: "Algorithm aversion",
        ru: "Неприязнь/недоверие к алгоритмам (Algorithm aversion)",
      },
      { id: "c", en: "Ghost work", ru: "Призрачный труд (Ghost work)" },
      {
        id: "d",
        en: "Digital Taylorism",
        ru: "Цифровой тейлоризм (Digital Taylorism)",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Trust calibration fails at two extremes: Automation Bias (blind over-reliance / complacency) vs. Algorithm Aversion (irrational under-reliance / rejecting accurate AI after a minor error).",
    why_ru:
      "Калибровка доверия даёт сбой в двух крайностях: Automation Bias (слепое сверхдоверие и самоуспокоенность) против Algorithm Aversion (иррациональное недоверие и отказ от точного ИИ после мелкой ошибки).",
  },
  {
    id: "q36",
    week: "Week 4",
    topic: "AI Handout",
    en: "What are the three gaps inside the 'Gulf of Envisioning' when humans prompt Generative AI?",
    ru: "Из каких трёх разрывов состоит «Gulf of Envisioning» (пропасть замысла), когда люди пишут промпты генеративному ИИ?",
    options: [
      {
        id: "a",
        en: "Capability gap, instruction gap, and intentionality gap",
        ru: "Разрыв возможностей (capability gap), разрыв инструкций (instruction gap) и разрыв намерений (intentionality gap)",
      },
      {
        id: "b",
        en: "Hardware gap, network gap, and encryption gap",
        ru: "Разрыв железа, сетевой разрыв и разрыв шифрования",
      },
      {
        id: "c",
        en: "Discover gap, define gap, and deliver gap",
        ru: "Разрыв исследования (discover), определения (define) и доставки (deliver)",
      },
      {
        id: "d",
        en: "Scale gap, scope gap, and price gap",
        ru: "Разрыв масштаба, охвата и цены",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "AI Handout Sec. 5.5: Gulf of Envisioning = Capability gap (what AI can do) + Instruction gap (crafting precise prompts) + Intentionality gap (anticipating/evaluating probabilistic outputs).",
    why_ru:
      "AI Handout, разд. 5.5: Gulf of Envisioning состоит из Capability gap (понимание, что умеет ИИ) + Instruction gap (формулирование точного промпта) + Intentionality gap (предсказание и оценка вероятностного вывода).",
  },
  {
    id: "q37",
    week: "Week 4",
    topic: "AI Basics",
    en: "Why do Large Language Models (LLMs) suffer from 'hallucinations'?",
    ru: "Почему большие языковые модели (LLM) страдают от «галлюцинаций»?",
    options: [
      {
        id: "a",
        en: "Because they operate via System 1 statistical next-token prediction rather than verified factual truth or strict logical deduction",
        ru: "Потому что они работают через статистическое предсказание следующего токена (Система 1), а не через проверку фактической истинности или строгую логическую дедукцию",
      },
      {
        id: "b",
        en: "Because LLMs intentionally lie to hide data from competitors",
        ru: "Потому что LLM намеренно лгут, чтобы скрыть данные от конкурентов",
      },
      {
        id: "c",
        en: "Because LLMs have already reached Artificial Super Intelligence (ASI)",
        ru: "Потому что LLM уже достигли уровня искусственного сверхинтеллекта (ASI)",
      },
      {
        id: "d",
        en: "Because they use blockchain Proof-of-Work consensus",
        ru: "Потому что они используют блокчейн-консенсус Proof-of-Work",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Foundational LLMs predict fluent, statistically probable continuations (System 1), so they can output confident yet completely fabricated facts or citations.",
    why_ru:
      "Базовые LLM предсказывают беглое, статистически вероятное продолжение текста (Система 1), поэтому они способны выдавать уверенно звучащие, но полностью выдуманные факты и цитаты.",
  },

  // ==================== WEEK 5: CRYPTO, BLOCKCHAIN & VARONE (2025) ====================
  {
    id: "q38",
    week: "Week 5",
    topic: "Blockchain",
    en: "According to Nakamoto (2008), what can an attacker who controls >50% of Bitcoin's CPU power actually do?",
    ru: "Согласно Nakamoto (2008), что на самом деле МОЖЕТ сделать злоумышленник, контролирующий >50% вычислительной мощности (CPU) сети Bitcoin?",
    options: [
      {
        id: "a",
        en: "Create unlimited brand-new coins out of thin air",
        ru: "Создать неограниченное количество новых монет из воздуха",
      },
      {
        id: "b",
        en: "Steal bitcoins directly from other users' wallets without their private keys",
        ru: "Украсть биткоины напрямую с чужих кошельков без их приватных ключей",
      },
      {
        id: "c",
        en: "Only reverse / double-spend one of their OWN recent transactions (honest nodes still reject invalid transactions)",
        ru: "Только отменить / дважды потратить одну из СВОИХ собственных недавних транзакций (честные узлы всё равно отклонят невалидные транзакции)",
      },
      {
        id: "d",
        en: "Decrypt SHA-256 hashes backward to reveal all private keys",
        ru: "Расшифровать хеши SHA-256 в обратную сторону и узнать все приватные ключи",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Nakamoto Sec. 11: Honest nodes NEVER accept invalid transactions (stealing others' coins or printing illegal coins). A >50% attacker can only reorganize recent blocks to reverse their OWN spend!",
    why_ru:
      "Nakamoto, разд. 11: честные узлы НИКОГДА не примут невалидные транзакции (кражу чужих монет или незаконную эмиссию). Атакующий с >50% мощности может лишь переписать недавние блоки, чтобы отменить СВОЙ собственный платёж!",
  },
  {
    id: "q39",
    week: "Week 5",
    topic: "Blockchain",
    en: "In Nakamoto (2008), why does Proof-of-Work represent 'one-CPU-one-vote' instead of 'one-IP-address-one-vote'?",
    ru: "В работе Nakamoto (2008) почему Proof-of-Work реализует принцип «один CPU — один голос» вместо «один IP-адрес — один голос»?",
    options: [
      {
        id: "a",
        en: "Because one attacker could easily allocate many IP addresses (Sybil attack) to subvert consensus",
        ru: "Потому что один злоумышленник мог бы легко выделить себе множество IP-адресов (Sybil-атака) и подорвать консенсус",
      },
      {
        id: "b",
        en: "Because IP addresses did not exist in 2008",
        ru: "Потому что в 2008 году IP-адресов ещё не существовало",
      },
      {
        id: "c",
        en: "Because Proof-of-Work requires zero electricity",
        ru: "Потому что Proof-of-Work не требует никакой электроэнергии",
      },
      {
        id: "d",
        en: "Because Bitcoin is a private centralized bank ledger",
        ru: "Потому что Bitcoin является приватным централизованным банковским реестром",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Nakamoto Sec. 4: One-IP-one-vote fails because anyone able to allocate many IPs could subvert majority decision. PoW ties voting power to scarce real-world CPU work.",
    why_ru:
      "Nakamoto, разд. 4: схема «один IP — один голос» не работает, так как любой, кто способен получить много IP, захватит большинство. PoW привязывает вес голоса к дефицитной реальной вычислительной работе CPU.",
  },
  {
    id: "q40",
    week: "Week 5",
    topic: "Blockchain",
    en: "In Zheng et al. (2018), what are the FOUR key characteristics of blockchain?",
    ru: "В обзоре Zheng et al. (2018) какие ЧЕТЫРЕ ключевые характеристики блокчейна выделены?",
    options: [
      {
        id: "a",
        en: "Centralisation, Volatility, Speed, Secrecy",
        ru: "Централизация, волатильность, скорость и секретность",
      },
      {
        id: "b",
        en: "Decentralisation, Persistency, Anonymity, Auditability",
        ru: "Децентрализация, персистентность (неизменяемость), анонимность и аудитируемость",
      },
      {
        id: "c",
        en: "Scalability, Trialability, Compatibility, Observability",
        ru: "Масштабируемость, апробируемость, совместимость и наблюдаемость",
      },
      {
        id: "d",
        en: "Human-centricity, Sustainability, Resiliency, Agility",
        ru: "Человекоцентричность, устойчивость, резильентность и гибкость",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Exact 4 traits from Zheng et al. (2018) Sec. 2.3: Decentralisation, Persistency, Anonymity (pseudonymous—not perfect privacy!), and Auditability. Option C mixes in Rogers; Option D is Industry 5.0!",
    why_ru:
      "Точно 4 характеристики из Zheng et al. (2018), разд. 2.3: децентрализация, персистентность, анонимность (псевдонимность — не идеальная приватность!) и аудитируемость. Вариант C — свойства из Rogers; D — ценности Индустрии 5.0!",
  },
  {
    id: "q41",
    week: "Week 5",
    topic: "Blockchain",
    en: "In Zheng et al. (2018), why is PoW's tolerated adversary computing power listed as LESS THAN 25% (instead of 51%)?",
    ru: "В Zheng et al. (2018) почему допустимая вычислительная мощность злоумышленника для PoW указана как МЕНЕЕ 25% (вместо 51%)?",
    options: [
      {
        id: "a",
        en: "Because of Selfish Mining (Eyal & Sirer, 2014), where withholding private blocks becomes profitable at ~25% hash power",
        ru: "Из-за эгоистичного майнинга / Selfish Mining (Eyal & Sirer, 2014), при котором удержание приватных блоков становится выгодным примерно с 25% мощности сети",
      },
      {
        id: "b",
        en: "Because Bitcoin only allows 4 computers on the network",
        ru: "Потому что Bitcoin допускает не более 4 компьютеров в сети",
      },
      {
        id: "c",
        en: "Because PoW is a permissioned algorithm controlled by one bank",
        ru: "Потому что PoW — это закрытый (permissioned) алгоритм под контролем одного банка",
      },
      {
        id: "d",
        en: "Because Merkle trees delete 75% of all valid blocks",
        ru: "Потому что деревья Меркла удаляют 75% всех валидных блоков",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Important detail from Zheng et al. Table 2 & Sec. 5.3: Selfish mining lets colluding miners earn unfair rewards starting around 25% computing power, attracting rational miners until the pool exceeds 51%!",
    why_ru:
      "Важная деталь из Таблицы 2 и разд. 5.3 Zheng et al.: Selfish mining позволяет сговорившимся майнерам получать несправедливые награды уже примерно с 25% вычислительной мощности, переманивая рациональных майнеров, пока пул не превысит 51%!",
  },
  {
    id: "q42",
    week: "Week 5",
    topic: "Blockchain",
    en: "In Zheng et al. (2018), how does a CONSORTIUM blockchain differ from a PUBLIC blockchain?",
    ru: "По Zheng et al. (2018), чем консорциумный (Consortium) блокчейн отличается от публичного (Public)?",
    options: [
      {
        id: "a",
        en: "Consortium is permissioned, partially centralised, consensus is determined by a selected set of nodes, and efficiency is high (vs. permissionless, decentralised, low efficiency in Public)",
        ru: "Consortium является закрытым (permissioned), частично централизованным, консенсус определяется выбранной группой узлов, а эффективность высока (против открытого, децентрализованного и низкоэффективного Public)",
      },
      {
        id: "b",
        en: "Consortium is fully controlled by a single organization (no other participants)",
        ru: "Consortium полностью контролируется одной-единственной организацией без других участников",
      },
      {
        id: "c",
        en: "Public blockchain has much higher transaction throughput than Consortium",
        ru: "Публичный блокчейн имеет гораздо более высокую пропускную способность транзакций, чем консорциумный",
      },
      {
        id: "d",
        en: "Consortium blockchain is completely impossible to tamper with, while Public is easy to tamper with",
        ru: "Консорциумный блокчейн абсолютно невозможно подделать, а публичный легко подделать",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Table 1 (Zheng 2018): Public = all miners, permissionless, nearly impossible to tamper, low efficiency. Consortium = selected set of nodes, permissioned, partial centralization, high efficiency. Private = one organization.",
    why_ru:
      "Таблица 1 (Zheng 2018): Public = все майнеры, permissionless, почти невозможно подделать, низкая эффективность. Consortium = выбранная группа узлов, permissioned, частичная централизация, высокая эффективность. Private = одна организация.",
  },
  {
    id: "q43",
    week: "Week 5",
    topic: "AI Skills (Varone)",
    en: "In Varone, Bolici & Crowston (2025), what is the 'AI-Performance Leveling Effect (AI-PLE)'?",
    ru: "В статье Varone, Bolici & Crowston (2025) что такое «эффект выравнивания результатов ИИ» (AI-Performance Leveling Effect, AI-PLE)?",
    options: [
      {
        id: "a",
        en: "AI enables novices to perform closer to expert levels via 'AI-added expertise', narrowing the performance gap (short-term gain) while reducing incentives to build real skills",
        ru: "ИИ позволяет новичкам работать ближе к уровню экспертов за счёт «ИИ-добавленной экспертизы», сужая разрыв в результатах (краткосрочный выигрыш), но снижая стимулы развивать настоящие навыки",
      },
      {
        id: "b",
        en: "AI always widens the performance gap so only experts benefit",
        ru: "ИИ всегда расширяет разрыв в результатах, так что выигрывают только эксперты",
      },
      {
        id: "c",
        en: "AI lowers expert performance down to zero while keeping novices unchanged",
        ru: "ИИ снижает результаты экспертов до нуля, оставляя новичков без изменений",
      },
      {
        id: "d",
        en: "AI guarantees equal salaries across all departments",
        ru: "ИИ гарантирует одинаковые зарплаты во всех отделах",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Core thesis of Varone et al. (2025) — 'Short-Term Gain, Long-Term Pain?': AI-PLE lifts novices from P1 to P2, making performance look equal and masking long-term skill development failure!",
    why_ru:
      "Центральный тезис Varone et al. (2025) — «Short-Term Gain, Long-Term Pain?»: AI-PLE поднимает новичков с P1 до P2, создавая видимость равной эффективности и маскируя долгосрочный провал развития навыков!",
  },
  {
    id: "q44",
    week: "Week 5",
    topic: "AI Skills (Varone)",
    en: "In Varone, Bolici & Crowston (2025), which statement about 'AI Capability Loss' is CORRECT?",
    ru: "В Varone, Bolici & Crowston (2025) какое утверждение об «AI Capability Loss» (потере потенциала ИИ) является ВЕРНЫМ?",
    options: [
      {
        id: "a",
        en: "Only experts suffer from AI Capability Loss because they refuse to use AI",
        ru: "Только эксперты страдают от AI Capability Loss, потому что отказываются пользоваться ИИ",
      },
      {
        id: "b",
        en: "Novices are MORE exposed to AI Capability Loss than experts because they lack domain knowledge, problem-decomposition prompting, and critical evaluation skills to capture AI's full potential",
        ru: "Новички БОЛЬШЕ подвержены AI Capability Loss, чем эксперты, поскольку им не хватает доменных знаний, умения разбивать задачи в промптах и навыков критической оценки, чтобы раскрыть весь потенциал ИИ",
      },
      {
        id: "c",
        en: "AI Capability Loss means the AI's servers ran out of battery",
        ru: "AI Capability Loss означает, что у серверов ИИ разрядилась батарея",
      },
      {
        id: "d",
        en: "Once a worker uses AI, AI Capability Loss automatically drops to zero",
        ru: "Как только работник начинает использовать ИИ, AI Capability Loss автоматически падает до нуля",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Double twist in Varone et al. Fig. 4: Novices get the LARGEST leveling boost (AI-PLE), YET ALSO suffer the LARGEST AI Capability Loss (reaching suboptimal performance P3 instead of ideal P2)!",
    why_ru:
      "Двойной парадокс из Fig. 4 статьи Varone et al.: новички получают НАИБОЛЬШИЙ прирост от выравнивания (AI-PLE), НО при этом несут НАИБОЛЬШУЮ потерю потенциала ИИ (достигая субоптимального результата P3 вместо идеального P2)!",
  },
  {
    id: "q45",
    week: "Week 5",
    topic: "AI Skills (Varone)",
    en: "According to Skill Acquisition Theory in Varone et al. (2025), why are NOVICES more vulnerable to skill decay/development failure than EXPERTS?",
    ru: "Согласно теории освоения навыков в Varone et al. (2025), почему НОВИЧКИ более уязвимы к угасанию/неразвитию навыков, чем ЭКСПЕРТЫ?",
    options: [
      {
        id: "a",
        en: "Novices hold fragile declarative knowledge ('knowledge THAT') and skip deliberate practice/proceduralization when AI substitutes basic tasks, whereas experts have overlearned procedural memory and tackle tasks above AI's frontier",
        ru: "Новички обладают хрупким декларативным знанием («знаю ЧТО») и пропускают осознанную практику и процедурализацию, когда ИИ подменяет базовые задачи, тогда как у экспертов есть автоматизированная (overlearned) процедурная память и задачи выше границы ИИ",
      },
      {
        id: "b",
        en: "Because novices have already automatized all procedural skills",
        ru: "Потому что новички уже автоматизировали все процедурные навыки",
      },
      {
        id: "c",
        en: "Because experts only possess declarative knowledge",
        ru: "Потому что эксперты обладают исключительно декларативным знанием",
      },
      {
        id: "d",
        en: "Because AI cannot substitute low-complexity tasks",
        ru: "Потому что ИИ не способен замещать задачи низкой сложности",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "3 stages: Declarative (fragile) → Proceduralization (via deliberate practice) → Automatization/Overlearning (decay-resistant). AI substitutes low-complexity novice tasks (Human Substitution Area), causing the Augmentation–Deskilling Paradox (ADP).",
    why_ru:
      "3 стадии: Декларативная (хрупкая) → Процедурализация (через осознанную практику) → Автоматизация/Overlearning (устойчивая к угасанию). ИИ замещает простые задачи новичков (Human Substitution Area), порождая парадокс Augmentation–Deskilling (ADP).",
  },
  {
    id: "q46",
    week: "Week 5",
    topic: "AI Skills (Varone)",
    en: "In Dreyfus's (2004) 5 stages of expertise (cited in Varone et al., 2025), at which stage does EMOTIONAL INVOLVEMENT (feeling responsible for success/failure) first become crucial for growth?",
    ru: "В 5 стадиях мастерства Дрейфуса (2004, цит. в Varone et al., 2025) на какой стадии впервые ЭМОЦИОНАЛЬНАЯ ВОВЛЕЧЁННОСТЬ (чувство ответственности за успех/провал) становится решающей для дальнейшего роста?",
    options: [
      { id: "a", en: "Novice", ru: "Novice (Новичок)" },
      {
        id: "b",
        en: "Advanced Beginner",
        ru: "Advanced Beginner (Продвинутый новичок)",
      },
      { id: "c", en: "Competent", ru: "Competent (Компетентный)" },
      {
        id: "d",
        en: "Expert (only at the final stage)",
        ru: "Expert (только на самой финальной стадии)",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Novice & Advanced Beginner = detached, rule-based. Competent (Stage 3) = devises plans/perspectives, feels responsible → elation on success & remorse on failure. Proficient (4) = sees intuitively, still deliberates action. Expert (5) = intuitive what AND how.",
    why_ru:
      "Novice и Advanced Beginner работают отстранённо по правилам. На стадии Competent (3-я) человек выбирает план, чувствует ответственность → испытывает радость от успеха и сожаление от провала. Proficient (4) интуитивно видит главное, но ещё обдумывает действие. Expert (5) интуитивно знает и «что», и «как».",
  },

  // ==================== WEEK 6: BUSINESS MODELS, INDUSTRY 5.0 & ROGERS ====================
  {
    id: "q47",
    week: "Week 6",
    topic: "Business Models",
    en: "According to Stabell & Fjeldstad (1998), what is the main interactivity logic and key value driver of a VALUE SHOP?",
    ru: "Согласно Stabell & Fjeldstad (1998), какова главная логика взаимодействия и ключевой драйвер ценности у модели VALUE SHOP?",
    options: [
      {
        id: "a",
        en: "Sequential interactivity; key driver = economies of scale",
        ru: "Последовательное взаимодействие; ключевой драйвер = экономия от масштаба",
      },
      {
        id: "b",
        en: "Cyclical, spiralling interactivity; key value driver = Reputation",
        ru: "Циклическое, спиральное взаимодействие; ключевой драйвер ценности = репутация",
      },
      {
        id: "c",
        en: "Simultaneous, parallel interactivity; key driver = network capacity utilization",
        ru: "Одновременное, параллельное взаимодействие; ключевой драйвер = загрузка мощностей сети",
      },
      {
        id: "d",
        en: "Random interactivity with no customer interaction",
        ru: "Случайное взаимодействие без какого-либо контакта с клиентом",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Table 1 of Stabell & Fjeldstad (1998): Value Chain = Sequential (scale/capacity); Value Shop = Cyclical/spiralling (Reputation); Value Network = Simultaneous/parallel (scale & capacity utilization).",
    why_ru:
      "Таблица 1 Stabell & Fjeldstad (1998): Value Chain = последовательная логика (масштаб и загрузка); Value Shop = циклическая/спиральная логика (Репутация); Value Network = одновременная/параллельная логика (масштаб и загрузка сети).",
  },
  {
    id: "q48",
    week: "Week 6",
    topic: "Business Models",
    en: "In Fjeldstad & Snow (2018), what are the TWO discourses in business model research and what role does 'value configuration' play?",
    ru: "В статье Fjeldstad & Snow (2018) какие ДВА дискурса выделены в исследованиях бизнес-моделей и какую роль играет «конфигурация ценности»?",
    options: [
      {
        id: "a",
        en: "Operational (how the firm creates/appropriates value) and Dynamic (how it modifies the BM over time); value configuration is a contingency variable linking BM to organization design",
        ru: "Операционный (как фирма создаёт и присваивает ценность) и Динамический (как она изменяет БМ со временем); конфигурация ценности — ситуационная (contingency) переменная, связывающая БМ с дизайном организации",
      },
      {
        id: "b",
        en: "Hardware and Software; value configuration is irrelevant to organization design",
        ru: "Аппаратный (Hardware) и программный (Software); конфигурация ценности не имеет отношения к дизайну организации",
      },
      {
        id: "c",
        en: "Inbound and Outbound logistics only",
        ru: "Исключительно входящая и исходящая логистика",
      },
      {
        id: "d",
        en: "Public and Private blockchains",
        ru: "Публичные и приватные блокчейны",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Exact 3 contributions of Fjeldstad & Snow (2018): 5 BM elements (Drucker) + Operational vs. Dynamic discourses (Drucker/Forrester) + Value configuration as a contingency variable shaping BM and organization design.",
    why_ru:
      "Точно 3 вклада статьи Fjeldstad & Snow (2018): 5 элементов бизнес-модели (по Друкеру) + Операционный и Динамический дискурсы (Друкер/Форрестер) + Конфигурация ценности как ситуационная переменная, определяющая БМ и дизайн организации.",
  },
  {
    id: "q49",
    week: "Week 6",
    topic: "Business Models",
    en: "In Osterwalder & Pigneur's Business Model Canvas (9 building blocks), which set of blocks belongs strictly to the LEFT (efficiency/infrastructure) side?",
    ru: "В Business Model Canvas (9 блоков Osterwalder & Pigneur) какой набор блоков относится строго к ЛЕВОЙ стороне (эффективность / инфраструктура)?",
    options: [
      {
        id: "a",
        en: "Customer Segments, Channels, Customer Relationships, Revenue Streams",
        ru: "Сегменты клиентов, Каналы, Отношения с клиентами, Потоки доходов",
      },
      {
        id: "b",
        en: "Key Partnerships, Key Activities, Key Resources, Cost Structure",
        ru: "Ключевые партнёры, Ключевые активности, Ключевые ресурсы, Структура издержек",
      },
      {
        id: "c",
        en: "Value Propositions, Revenue Streams, Channels, Cost Structure",
        ru: "Ценностные предложения, Потоки доходов, Каналы, Структура издержек",
      },
      {
        id: "d",
        en: "Only Value Propositions and Customer Segments",
        ru: "Только Ценностные предложения и Сегменты клиентов",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Left side (Efficiency / Logic) = Key Partnerships (KP), Key Activities (KA), Key Resources (KR), Cost Structure (C$). Right side (Value / Emotion) = VP, CR, CH, CS, R$.",
    why_ru:
      "Левая сторона (Эффективность / Логика) = Ключевые партнёры (KP), Ключевые активности (KA), Ключевые ресурсы (KR), Структура издержек (C$). Правая сторона (Ценность / Эмоции) = VP, CR, CH, CS, R$.",
  },
  {
    id: "q50",
    week: "Week 6",
    topic: "Industry 5.0",
    en: "According to Leng et al. (2022), what are the THREE leading characteristics (core values) of Industry 5.0?",
    ru: "Согласно Leng et al. (2022), какие ТРИ ведущие характеристики (ключевые ценности) определяют Индустрию 5.0?",
    options: [
      {
        id: "a",
        en: "Full automation, zero human workers, and maximum short-term profit",
        ru: "Полная автоматизация, отсутствие работников-людей и максимальная краткосрочная прибыль",
      },
      {
        id: "b",
        en: "Human-centricity, Sustainability, and Resiliency",
        ru: "Человекоцентричность (Human-centricity), Устойчивость (Sustainability) и Резильентность (Resiliency)",
      },
      {
        id: "c",
        en: "Decentralisation, Anonymity, and Auditability",
        ru: "Децентрализация, анонимность и аудитируемость",
      },
      {
        id: "d",
        en: "Trialability, Observability, and Complexity",
        ru: "Апробируемость, наблюдаемость и сложность",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Leng et al. (2022): Industry 5.0 is a value-driven evolution (NOT replacement!) of Industry 4.0 centered on Human-centricity, Sustainability (balanced economy/environment/society), and Resiliency.",
    why_ru:
      "Leng et al. (2022): Индустрия 5.0 — это ценностно-ориентированная эволюция (а НЕ замена!) Индустрии 4.0 на 3 опорах: человекоцентричность, устойчивость (баланс экономики, экологии и общества) и резильентность.",
  },
  {
    id: "q51",
    week: "Week 6",
    topic: "Diffusion (Rogers)",
    en: "Among Rogers's (1983) 5 perceived attributes of innovations, which ONE is NEGATIVELY related to the rate of adoption?",
    ru: "Среди 5 воспринимаемых свойств инновации по Rogers (1983) какое ОДНО имеет ОТРИЦАТЕЛЬНУЮ связь со скоростью принятия?",
    options: [
      {
        id: "a",
        en: "Relative advantage",
        ru: "Относительное преимущество (Relative advantage)",
      },
      { id: "b", en: "Compatibility", ru: "Совместимость (Compatibility)" },
      { id: "c", en: "Complexity", ru: "Сложность (Complexity)" },
      {
        id: "d",
        en: "Trialability",
        ru: "Апробируемость / возможность попробовать (Trialability)",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Higher Relative advantage, Compatibility, Trialability, and Observability SPEED UP adoption; higher Complexity SLOWS IT DOWN!",
    why_ru:
      "Более высокие Relative advantage, Compatibility, Trialability и Observability УСКОРЯЮТ принятие; более высокая Complexity ЗАМЕДЛЯЕТ его!",
  },
  {
    id: "q52",
    week: "Week 6",
    topic: "Diffusion (Rogers)",
    en: "In Rogers (1983), why is some degree of HETEROPHILY necessary for innovation diffusion?",
    ru: "В работе Rogers (1983) почему некоторая степень ГЕТЕРОФИЛИИ необходима для диффузии инноваций?",
    options: [
      {
        id: "a",
        en: "Because if two people are 100% identical in what they know (pure homophily), neither has any new idea to share with the other",
        ru: "Потому что если два человека на 100% одинаковы в своих знаниях (чистая гомофилия), ни у одного из них нет никакой новой идеи, чтобы поделиться с другим",
      },
      {
        id: "b",
        en: "Because people who are completely different always communicate effortlessly without barriers",
        ru: "Потому что совершенно разные люди всегда общаются легко и без каких-либо барьеров",
      },
      {
        id: "c",
        en: "Because heterophily means everyone legally must adopt",
        ru: "Потому что гетерофилия означает юридическую обязанность всех принять инновацию",
      },
      {
        id: "d",
        en: "Rogers argues heterophily must be completely eliminated for diffusion",
        ru: "Rogers утверждает, что для диффузии гетерофилию нужно полностью устранить",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Rogers's paradox: Homophily makes communication smoother (risk: echo chambers), but some innovation-related heterophily MUST exist for new information to flow across groups (strength of weak ties).",
    why_ru:
      "Парадокс Роджерса: гомофилия делает общение более гладким (риск: эхо-камеры), но некоторая гетерофилия в отношении инновации ОБЯЗАНА существовать, чтобы новая информация вообще передавалась между группами (сила слабых связей).",
  },
  {
    id: "q53",
    week: "Week 6",
    topic: "Diffusion (Rogers)",
    en: "In Rogers's (1983) theory, which statement about Opinion Leaders vs. Innovators is TRUE?",
    ru: "В теории Rogers (1983) какое утверждение о лидерах мнений (Opinion Leaders) против новаторов (Innovators) является ВЕРНЫМ?",
    options: [
      {
        id: "a",
        en: "Opinion leaders and innovators are always the exact same people",
        ru: "Лидеры мнений и новаторы — это всегда одни и те же люди",
      },
      {
        id: "b",
        en: "Opinion leadership requires a formal legal title in the organizational hierarchy",
        ru: "Лидерство мнений требует официальной юридической должности в организационной иерархии",
      },
      {
        id: "c",
        en: "Opinion leaders always push for radical change regardless of system norms",
        ru: "Лидеры мнений всегда продвигают радикальные изменения вне зависимости от норм системы",
      },
      {
        id: "d",
        en: "Opinion leadership is INFORMAL influence earned via competence and conformity to system norms (whereas innovators are often seen as deviants with lower credibility)",
        ru: "Лидерство мнений — это НЕФОРМАЛЬНОЕ влияние, заработанное компетентностью и соответствием нормам системы (тогда как новаторов часто воспринимают как девиантов с более низким доверием)",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "Subtle Rogers Ch. 1 point: Opinion leaders are informal, cosmopolite, higher status, and innovative WITHIN norms—rarely extreme innovators! And if system norms are traditional, opinion leaders can actually oppose change.",
    why_ru:
      "Тонкий момент из 1-й главы Rogers: лидеры мнений — неформальные, более космополитичные, с более высоким статусом и инновационные В РАМКАХ норм (редко крайние новаторы!). А если нормы системы традиционные, лидеры мнений могут даже тормозить перемены.",
  },
  {
    id: "q54",
    week: "Week 6",
    topic: "Diffusion (Rogers)",
    en: "In Rogers (1983), what is the correct order of the 5 stages of the Innovation-Decision Process?",
    ru: "По Rogers (1983), каков правильный порядок 5 стадий процесса принятия решения об инновации (Innovation-Decision Process)?",
    options: [
      {
        id: "a",
        en: "Decision → Knowledge → Implementation → Persuasion → Confirmation",
        ru: "Decision (Решение) → Knowledge (Знание) → Implementation (Внедрение) → Persuasion (Убеждение) → Confirmation (Подтверждение)",
      },
      {
        id: "b",
        en: "Knowledge → Persuasion → Decision → Implementation → Confirmation",
        ru: "Knowledge (Знание) → Persuasion (Убеждение) → Decision (Решение) → Implementation (Внедрение) → Confirmation (Подтверждение)",
      },
      {
        id: "c",
        en: "Innovators → Early Adopters → Early Majority → Late Majority → Laggards",
        ru: "Innovators → Early Adopters → Early Majority → Late Majority → Laggards",
      },
      {
        id: "d",
        en: "Awareness → Purchase → Delivery → After-sales → Retention",
        ru: "Awareness → Purchase → Delivery → After-sales → Retention",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "1) Knowledge (mass media best) → 2) Persuasion (interpersonal near-peers best) → 3) Decision (adopt/reject) → 4) Implementation (re-invention happens here) → 5) Confirmation (may reverse/discontinue). Option C lists adopter categories, not stages!",
    why_ru:
      "1) Knowledge (лучше СМИ) → 2) Persuasion (лучше личное общение с равными) → 3) Decision (принять/отклонить) → 4) Implementation (здесь происходит re-invention) → 5) Confirmation (возможен отказ/discontinuance). Вариант C — это категории adopters, а не стадии!",
  },

  // ==================== WEEK 7: TAM & UTAUT ====================
  {
    id: "q55",
    week: "Week 7",
    topic: "TAM & UTAUT",
    en: "In Davis (1989 — TAM), what did regression analyses reveal about the relationship between PU, PEOU, and system usage?",
    ru: "В статье Davis (1989 — TAM) что показал регрессионный анализ о связи между PU, PEOU и использованием системы?",
    options: [
      {
        id: "a",
        en: "PEOU is a much stronger direct predictor of usage than PU",
        ru: "PEOU является намного более сильным прямым предиктором использования, чем PU",
      },
      {
        id: "b",
        en: "PU has a significantly stronger link to usage than PEOU, and PEOU acts mainly as a causal antecedent to PU (PEOU → PU → Usage)",
        ru: "PU имеет значительно более сильную связь с использованием, чем PEOU, а PEOU действует главным образом как причинная предпосылка для PU (PEOU → PU → Usage)",
      },
      {
        id: "c",
        en: "Neither PU nor PEOU correlated with actual usage",
        ru: "Ни PU, ни PEOU не показали корреляции с реальным использованием",
      },
      {
        id: "d",
        en: "Ease of learning was validated as a 3rd independent construct separate from PEOU",
        ru: "Лёгкость обучения (ease of learning) была подтверждена как 3-й независимый конструкт, отдельный от PEOU",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Davis (1989): PU (r=.63/.85) significantly beat PEOU (r=.45/.59). 'No amount of ease of use can compensate for a system that does not perform a useful function.' Ease of learning is a substratum of PEOU.",
    why_ru:
      "Davis (1989): PU (r=.63/.85) существенно превзошла PEOU (r=.45/.59). «Никакая простота использования не компенсирует отсутствие полезной функции». Лёгкость обучения (ease of learning) — это подслой (субстрат) PEOU.",
  },
  {
    id: "q56",
    week: "Week 7",
    topic: "TAM & UTAUT",
    en: "In UTAUT (Venkatesh et al., 2003), which core determinant directly predicts USE BEHAVIOR rather than Behavioral Intention?",
    ru: "В UTAUT (Venkatesh et al., 2003) какой из ключевых детерминантов напрямую предсказывает USE BEHAVIOR (реальное использование), а НЕ Behavioral Intention (намерение)?",
    options: [
      {
        id: "a",
        en: "Performance Expectancy (PE)",
        ru: "Ожидаемая производительность (Performance Expectancy)",
      },
      {
        id: "b",
        en: "Effort Expectancy (EE)",
        ru: "Ожидаемая лёгкость усилий (Effort Expectancy)",
      },
      {
        id: "c",
        en: "Social Influence (SI)",
        ru: "Социальное влияние (Social Influence)",
      },
      {
        id: "d",
        en: "Facilitating Conditions (FC)",
        ru: "Поддерживающие условия / инфраструктура (Facilitating Conditions)",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "CLASSIC UTAUT TRAP! PE, EE, and SI drive Behavioral Intention; Facilitating Conditions (H4a) has NO significant direct effect on Behavioral Intention—it directly predicts USE BEHAVIOR (moderated by age and experience)!",
    why_ru:
      "КЛАССИЧЕСКАЯ ЛОВУШКА UTAUT! PE, EE и SI определяют Behavioral Intention (намерение); Facilitating Conditions (гипотеза H4a) НЕ оказывает значимого прямого влияния на намерение — она напрямую предсказывает USE BEHAVIOR (при модерации возраста и опыта)!",
  },
  {
    id: "q57",
    week: "Week 7",
    topic: "TAM & UTAUT",
    en: "In UTAUT (Venkatesh et al., 2003), which of the following constructs is included as a DIRECT determinant of Behavioral Intention?",
    ru: "В UTAUT (Venkatesh et al., 2003) какой из перечисленных конструктов включён в модель как ПРЯМОЙ детерминант Behavioral Intention (намерения)?",
    options: [
      {
        id: "a",
        en: "Attitude Toward Using Technology",
        ru: "Отношение к использованию технологии (Attitude Toward Using Technology)",
      },
      {
        id: "b",
        en: "Computer Self-Efficacy",
        ru: "Компьютерная самоэффективность (Computer Self-Efficacy)",
      },
      {
        id: "c",
        en: "Computer Anxiety",
        ru: "Компьютерная тревожность (Computer Anxiety)",
      },
      {
        id: "d",
        en: "Facilitating Conditions",
        ru: "Поддерживающие условия (Facilitating Conditions)",
      },
      NONE_OPT,
    ],
    correct: "e",
    why_en:
      "PURE EXAM TRAP = E! Venkatesh et al. explicitly tested and DROPPED Attitude, Self-Efficacy, and Anxiety as direct predictors of Behavioral Intention (H5a–c), and Facilitating Conditions predicts Use Behavior directly (H4a), NOT Behavioral Intention!",
    why_ru:
      "ЧИСТАЯ ЛОВУШКА ЭКЗАМЕНА = E! Venkatesh et al. специально протестировали и ИСКЛЮЧИЛИ Attitude, Self-Efficacy и Anxiety как прямые предикторы намерения (H5a–c), а Facilitating Conditions предсказывает напрямую Use Behavior (H4a), а НЕ Behavioral Intention!",
  },
  {
    id: "q58",
    week: "Week 7",
    topic: "TAM & UTAUT",
    en: "In UTAUT (Venkatesh et al., 2003), the moderator 'Voluntariness of Use' moderates ONLY which relationship?",
    ru: "В UTAUT (Venkatesh et al., 2003) модератор «Добровольность использования» (Voluntariness of Use) модерирует ТОЛЬКО какую связь?",
    options: [
      {
        id: "a",
        en: "Social Influence → Behavioral Intention (significant mainly in mandatory settings)",
        ru: "Social Influence → Behavioral Intention (значима главным образом в обязательных/mandatory условиях)",
      },
      {
        id: "b",
        en: "Performance Expectancy → Behavioral Intention",
        ru: "Performance Expectancy → Behavioral Intention",
      },
      {
        id: "c",
        en: "Facilitating Conditions → Use Behavior",
        ru: "Facilitating Conditions → Use Behavior",
      },
      {
        id: "d",
        en: "Effort Expectancy → Use Behavior",
        ru: "Effort Expectancy → Use Behavior",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Full moderator map: Age → all 4; Gender → PE, EE, SI; Experience → EE (↓), SI (↓), FC (↑); Voluntariness → ONLY Social Influence (compliance operates directly in mandatory settings!).",
    why_ru:
      "Полная карта модераторов: Возраст → все 4; Пол → PE, EE, SI; Опыт → снижает EE и SI, но усиливает FC; Добровольность → ТОЛЬКО Social Influence (механизм подчинения напрямую работает в обязательных/mandatory условиях!).",
  },

  // ==================== WEEK 8: PLATFORMS & NETWORK EFFECTS ====================
  {
    id: "q59",
    week: "Week 8",
    topic: "Platforms",
    en: "According to Van Alstyne, Parker & Choudary (2016), what are the THREE strategic shifts when moving from a Pipeline to a Platform?",
    ru: "Согласно Van Alstyne, Parker & Choudary (2016), какие ТРИ стратегических сдвига происходят при переходе от конвейера (Pipeline) к платформе (Platform)?",
    options: [
      {
        id: "a",
        en: "Resource control → Resource orchestration; Internal optimization → External interaction; Customer value → Ecosystem value",
        ru: "Контроль ресурсов → Оркестрация ресурсов; Внутренняя оптимизация → Внешнее взаимодействие; Ценность клиента → Ценность экосистемы",
      },
      {
        id: "b",
        en: "External interaction → Internal silos; Ecosystem value → Single product margin; Openness → Total secrecy",
        ru: "Внешние взаимодействия → Внутренние силосы; Ценность экосистемы → Маржа одного продукта; Открытость → Полная секретность",
      },
      {
        id: "c",
        en: "Demand economies → Supply economies; Platforms → Pipelines; Decentralization → Bureaucracy",
        ru: "Экономия спроса → Экономия предложения; Платформы → Конвейеры; Децентрализация → Бюрократия",
      },
      {
        id: "d",
        en: "Hardware → Software → Blockchain",
        ru: "Оборудование → Программное обеспечение → Блокчейн",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Exact 3 shifts from the HBR article: (1) Resource control → Resource orchestration, (2) Internal optimization → External interaction ('networks invert the firm'), and (3) Customer value → Ecosystem value.",
    why_ru:
      "Точно 3 сдвига из статьи в HBR: (1) от контроля ресурсов к оркестрации ресурсов, (2) от внутренней оптимизации к внешнему взаимодействию («сети выворачивают фирму наизнанку») и (3) от ценности отдельного клиента к ценности экосистемы.",
  },
  {
    id: "q60",
    week: "Week 8",
    topic: "Platforms",
    en: "What economic force is the primary engine of digital platforms (as opposed to industrial-era pipeline giants)?",
    ru: "Какая экономическая сила является главным двигателем цифровых платформ (в отличие от конвейерных гигантов индустриальной эпохи)?",
    options: [
      {
        id: "a",
        en: "Supply-side economies of scale (building bigger factories)",
        ru: "Экономия от масштаба со стороны предложения (строительство более крупных заводов)",
      },
      {
        id: "b",
        en: "Demand-side economies of scale (network effects)",
        ru: "Экономия от масштаба со стороны спроса (сетевые эффекты)",
      },
      {
        id: "c",
        en: "Strict vertical ownership of all physical inventory",
        ru: "Строгое вертикальное владение всеми физическими запасами",
      },
      {
        id: "d",
        en: "Eliminating all third-party producers",
        ru: "Устранение всех сторонних производителей",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "Industrial pipelines rely on supply-side economies of scale (lower average cost). Platforms rely on demand-side economies of scale / network effects (higher average value per transaction as participants grow!).",
    why_ru:
      "Индустриальные конвейеры опираются на экономию масштаба со стороны предложения (снижение средней себестоимости). Платформы опираются на экономию масштаба со стороны спроса — сетевые эффекты (рост средней ценности каждой транзакции с ростом числа участников!).",
  },
  {
    id: "q61",
    week: "Week 8",
    topic: "Platforms",
    en: "In Parker et al. (2016 — Platform Revolution), what are the THREE elements that define a platform's Core Interaction?",
    ru: "В книге Parker et al. (2016 — Platform Revolution) какие ТРИ элемента определяют ключевое взаимодействие платформы (Core Interaction)?",
    options: [
      {
        id: "a",
        en: "Participants, Value Unit (most crucial), and Filter",
        ru: "Участники (Participants), Единица ценности (Value Unit — самый важный элемент) и Фильтр (Filter)",
      },
      {
        id: "b",
        en: "Inbound logistics, Operations, and Outbound logistics",
        ru: "Входящая логистика, Операции и Исходящая логистика",
      },
      {
        id: "c",
        en: "Events, Functions, and Connectors",
        ru: "События, Функции и Коннекторы",
      },
      {
        id: "d",
        en: "Miners, Nonces, and Timestamps",
        ru: "Майнеры, одноразовые числа (Nonces) и временные метки (Timestamps)",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Parker Ch. 3: Core interaction = Participants + Value Unit + Filter. To make the core interaction easy and inevitable, platforms perform 3 functions: Pull, Facilitate, and Match.",
    why_ru:
      "Parker, гл. 3: Core Interaction = Участники + Единица ценности + Фильтр. Чтобы сделать ключевое взаимодействие лёгким и неизбежным, платформы выполняют 3 функции: Pull (привлечение), Facilitate (облегчение) и Match (сведение).",
  },
  {
    id: "q62",
    week: "Week 8",
    topic: "Platforms",
    en: "Why did Chatroulette abruptly collapse despite explosive initial user growth (Van Alstyne et al., 2016)?",
    ru: "Почему платформа Chatroulette резко рухнула, несмотря на взрывной начальный рост пользователей (Van Alstyne et al., 2016)?",
    options: [
      {
        id: "a",
        en: "It had zero access rules and no curation, causing severe NEGATIVE network effects ('noise' and misbehavior) that drove users away",
        ru: "У неё не было никаких правил доступа и курирования, что вызвало мощные НЕГАТИВНЫЕ сетевые эффекты («шум» и неприемлемое поведение), оттолкнувшие пользователей",
      },
      {
        id: "b",
        en: "It charged $500 per month from day one",
        ru: "Она взимала $500 в месяц с самого первого дня",
      },
      {
        id: "c",
        en: "Its curation rules were too strict and closed",
        ru: "Её правила курирования и отбора были слишком жёсткими и закрытыми",
      },
      {
        id: "d",
        en: "It refused to run on TCP/IP",
        ru: "Она отказалась работать на протоколе TCP/IP",
      },
      NONE_OPT,
    ],
    correct: "a",
    why_en:
      "Unfettered openness creates noise and misbehavior (negative network effects). Quality curation and governance (filters, ratings, access rules) are essential to protect match quality.",
    why_ru:
      "Ничем не ограниченная открытость порождает «шум» и плохое поведение (негативные сетевые эффекты). Качественное курирование и governance (фильтры, рейтинги, правила доступа) критически важны для защиты качества мэтчинга.",
  },
  {
    id: "q63",
    week: "Week 8",
    topic: "Platforms",
    en: "Which statement about Pipeline vs. Platform firms (Van Alstyne et al., 2016) is CORRECT?",
    ru: "Какое утверждение о конвейерных (Pipeline) и платформенных (Platform) фирмах (Van Alstyne et al., 2016) является ВЕРНЫМ?",
    options: [
      {
        id: "a",
        en: "A company must strictly be EITHER a pipeline OR a platform—never both",
        ru: "Компания должна быть строго ЛИБО конвейером, ЛИБО платформой — никогда обоими сразу",
      },
      {
        id: "b",
        en: "On platforms, external participants are always 'depletive' (extracting value), just like in Porter's Five Forces",
        ru: "На платформах внешние участники всегда являются «depletive» (отбирающими ценность), точно как в пяти силах Портера",
      },
      {
        id: "c",
        en: "A firm can be BOTH a pipeline and a platform (e.g., Apple sells iPhone hardware + runs the App Store), and external participants can be 'accretive' (value-adding)",
        ru: "Фирма может быть одновременно И конвейером, И платформой (например, Apple продаёт iPhone и управляет App Store), а внешние участники могут быть «accretive» (добавляющими ценность)",
      },
      {
        id: "d",
        en: "Platforms should always maximize interaction volume first, even if interaction value is low",
        ru: "Платформы всегда должны сначала максимизировать объём взаимодействий, даже если их ценность низка",
      },
      NONE_OPT,
    ],
    correct: "c",
    why_en:
      "Apple combines pipeline (hardware) + platform (App Store). External forces can be accretive (adding value) OR depletive (e.g., Zynga/Netflix). Always ensure interaction VALUE before chasing volume!",
    why_ru:
      "Apple совмещает конвейер (железо) и платформу (App Store). Внешние силы могут быть как accretive (добавлять ценность), так и depletive (например, Zynga или Netflix). Всегда сначала обеспечивай ЦЕННОСТЬ взаимодействий, прежде чем гнаться за объёмом!",
  },

  // ==================== WEEK 9–11: PROTOTYPING, MVP & ALIGNMENT ====================
  {
    id: "q64",
    week: "Week 9",
    topic: "Prototyping & Design",
    en: "In the Lean Startup approach (Eric Ries), an MVP (Minimum Viable Product) is:",
    ru: "В подходе Lean Startup (Эрик Рис) MVP (минимально жизнеспособный продукт) — это:",
    options: [
      {
        id: "a",
        en: "Just a paper sketch never shown to customers",
        ru: "Просто бумажный эскиз, который никогда не показывают клиентам",
      },
      {
        id: "b",
        en: "A tool to ask competitors what they think of your product idea",
        ru: "Инструмент, чтобы спросить конкурентов, что они думают о вашей идее продукта",
      },
      {
        id: "c",
        en: "A fully functional final product released only after a huge initial investment",
        ru: "Полностью функциональный финальный продукт, выпускаемый только после огромных первоначальных вложений",
      },
      {
        id: "d",
        en: "A version of a new product that allows a team to collect the maximum amount of validated learning about customers with the least effort",
        ru: "Версия нового продукта, позволяющая команде собрать максимум подтверждённого знания (validated learning) о клиентах с наименьшими усилиями",
      },
      NONE_OPT,
    ],
    correct: "d",
    why_en:
      "Exact Eric Ries definition! Watch out on the real exam: if ALL options a–d say 'sketch' / 'competitors' / 'fully functional', then pick E (None of the other answers)!",
    why_ru:
      "Точное определение Эрика Риса! Будь внимателен на реальном экзамене: если ВСЕ варианты A–D говорят про «эскиз» / «конкурентов» / «полностью готовый продукт», выбирай E (None of the other answers)!",
  },
  {
    id: "q65",
    week: "Week 9",
    topic: "Prototyping & Design",
    en: "What is the main managerial lesson of early prototyping exercises (Week 9 managerial game / Marshmallow Challenge)?",
    ru: "Каков главный управленческий урок упражнений на раннее прототипирование (деловая игра 9-й недели / Marshmallow Challenge)?",
    options: [
      {
        id: "a",
        en: "Spend 95% of scarce time planning one 'perfect' blueprint and test only at the very end",
        ru: "Потратить 95% ограниченного времени на планирование одного «идеального» чертежа и проверить его только в самом конце",
      },
      {
        id: "b",
        en: "Late failures are exponentially more costly; rapid, cheap early prototyping exposes hidden assumptions and reduces failure cost under scarce time/resources",
        ru: "Поздние провалы обходятся экспоненциально дороже; быстрое и дешёвое раннее прототипирование вскрывает скрытые допущения и снижает цену ошибки при нехватке времени и ресурсов",
      },
      {
        id: "c",
        en: "Scarce time and physical constraints make group communication unnecessary",
        ru: "Дефицит времени и физические ограничения делают коммуникацию в команде ненужной",
      },
      {
        id: "d",
        en: "Prototyping only works for software, never for business models or physical products",
        ru: "Прототипирование работает только для ПО, но никогда не подходит для бизнес-моделей или физических продуктов",
      },
      NONE_OPT,
    ],
    correct: "b",
    why_en:
      "The cost of fixing a flawed assumption rises steeply over time. Testing early with cheap prototypes (Build–Measure–Learn) beats late big-bang testing.",
    why_ru:
      "Стоимость исправления ошибочного допущения резко растёт со временем. Ранняя проверка с помощью дешёвых прототипов (цикл Build–Measure–Learn) побеждает позднее тестирование «всё сразу».",
  },
  // ==================== EXTRA 'E = NONE' EXAM TRAP DRILLS ====================
  {
    id: "q66",
    week: "Week 9",
    topic: "Prototyping & Design",
    en: "In the Lean Startup approach (Exam Trap Version), an MVP:",
    ru: "В подходе Lean Startup (версия-ловушка с реального экзамена) MVP:",
    options: [
      {
        id: "a",
        en: "Is just a paper prototype sketch of the future product",
        ru: "Является просто бумажным эскизом-прототипом будущего продукта",
      },
      {
        id: "b",
        en: "Is used to ask competitors what they think of your product idea",
        ru: "Используется, чтобы спросить конкурентов, что они думают об идее вашего продукта",
      },
      {
        id: "c",
        en: "Exposes a fully functional finished product to customers",
        ru: "Представляет клиентам полностью функциональный готовый продукт",
      },
      {
        id: "d",
        en: "Is ready only after a huge initial financial investment",
        ru: "Готов только после огромных первоначальных финансовых вложений",
      },
      NONE_OPT,
    ],
    correct: "e",
    why_en:
      "REAL EXAM TRAP = E! None of a–d matches Eric Ries's true definition ('maximum validated learning about customers with the least effort'). Always check every word before clicking!",
    why_ru:
      "РЕАЛЬНАЯ ЛОВУШКА ЭКЗАМЕНА = E! Ни один из вариантов A–D не совпадает с настоящим определением Эрика Риса («максимум подтверждённого знания о клиентах с наименьшими усилиями»). Всегда проверяй каждое слово перед выбором!",
  },
  {
    id: "q67",
    week: "Week 5",
    topic: "AI Skills (Varone)",
    en: "According to Varone, Bolici & Crowston (2025), which group is LEAST exposed to AI-driven skill development failure and AI Capability Loss?",
    ru: "Согласно Varone, Bolici & Crowston (2025), какая группа НАИМЕНЕЕ подвержена риску провала развития навыков из-за ИИ и AI Capability Loss?",
    options: [
      {
        id: "a",
        en: "Novices who rely on AI for all routine tasks without deliberate practice",
        ru: "Новички, полагающиеся на ИИ во всех рутинных задачах без осознанной практики",
      },
      {
        id: "b",
        en: "Beginners who possess only fragile declarative knowledge",
        ru: "Начинающие, обладающие только хрупким декларативным знанием",
      },
      {
        id: "c",
        en: "Workers whose tasks lie entirely inside the Human Substitution Area (AI > Human)",
        ru: "Работники, чьи задачи полностью лежат в зоне замещения человека (AI > Human)",
      },
      {
        id: "d",
        en: "Users with zero prompting or critical evaluation skills",
        ru: "Пользователи с нулевыми навыками промптинга и критической оценки",
      },
      NONE_OPT,
    ],
    correct: "e",
    why_en:
      "TRAP = E! All four options describe NOVICES (the MOST exposed group!). EXPERTS—working in the Human Augmentation Area with overlearned procedural skills—are the least exposed!",
    why_ru:
      "ЛОВУШКА = E! Все четыре варианта описывают НОВИЧКОВ (самую уязвимую группу!). Наименее подвержены риску ЭКСПЕРТЫ, работающие в зоне Human Augmentation Area и обладающие автоматизированными (overlearned) процедурными навыками!",
  },
  {
    id: "q68",
    week: "Week 3",
    topic: "BPM & EPC",
    en: "In strict EPC syntax (BPM_EPC_Handout), which statement is CORRECT?",
    ru: "В строгом синтаксисе EPC (BPM_EPC_Handout) какое утверждение является ВЕРНЫМ?",
    options: [
      {
        id: "a",
        en: "An EPC diagram may begin and end with a Function whenever convenient",
        ru: "Диаграмма EPC может начинаться и заканчиваться Функцией, когда это удобно",
      },
      {
        id: "b",
        en: "Two Functions may connect directly to each other without an Event between them",
        ru: "Две Функции могут соединяться напрямую друг с другом без События между ними",
      },
      {
        id: "c",
        en: "An Event may directly trigger an XOR split to decide between two Functions",
        ru: "Событие может напрямую запускать XOR-разветвление для выбора между двумя Функциями",
      },
      {
        id: "d",
        en: "An XOR split can be closed by an AND join as long as all arrows merge",
        ru: "XOR-разветвление можно закрывать слиянием AND-join, если все стрелки сходятся",
      },
      NONE_OPT,
    ],
    correct: "e",
    why_en:
      "TRAP = E! Every single option A–D breaks one of the 5 ironclad EPC rules (must start/end with an Event; strict Event–Function alternation; Events cannot decide XOR/OR splits; connectors must be balanced)!",
    why_ru:
      "ЛОВУШКА = E! Каждый из вариантов A–D нарушает одно из 5 железных правил EPC (процесс должен начинаться и заканчиваться Событием; строгое чередование Событие–Функция; Событие не может решать XOR/OR-split; коннекторы обязаны быть парными)!",
  },
  {
    id: "q69",
    week: "Week 4",
    topic: "AI Papers",
    en: "According to Handa et al. (2025 — Anthropic Economic Index), which statement is TRUE?",
    ru: "Согласно Handa et al. (2025 — индекс Anthropic), какое утверждение является ВЕРНЫМ?",
    options: [
      {
        id: "a",
        en: "The dataset analyzes Enterprise and API corporate traffic exclusively",
        ru: "Выборка анализирует исключительно корпоративный трафик тарифов Enterprise и API",
      },
      {
        id: "b",
        en: "Usage peaks in Job Zone 5 (medical doctors and PhD-level roles)",
        ru: "Использование достигает пика в Job Zone 5 (врачи и специалисты уровня PhD)",
      },
      {
        id: "c",
        en: "Feedback Loop (coding/debugging error relay) is classified as an Augmentative behavior",
        ru: "Feedback Loop (пересылка ошибок при программировании и отладке) классифицирован как аугментация (Augmentative)",
      },
      {
        id: "d",
        en: "Validation is the largest single collaboration category in Claude conversations",
        ru: "Validation является самой крупной отдельной категорией взаимодействия в чатах Claude",
      },
      NONE_OPT,
    ],
    correct: "e",
    why_en:
      "TRAP = E! All 4 are flipped facts: (a) Free & Pro ONLY (excludes API and Enterprise!), (b) peaks in Job Zone 4 (drops in Zone 5!), (c) Feedback Loop = AUTOMATIVE!, (d) Validation is the SMALLEST category!",
    why_ru:
      "ЛОВУШКА = E! Все 4 факта перевёрнуты: (a) данные взяты ТОЛЬКО с Free и Pro (без API и Enterprise!), (b) пик приходится на Job Zone 4 (в Zone 5 спад!), (c) Feedback Loop относится к AUTOMATIVE!, (d) Validation — САМАЯ МАЛЕНЬКАЯ категория!",
  },
  {
    id: "q70",
    week: "Week 6",
    topic: "Business Models",
    en: "In Stabell & Fjeldstad (1998) and Osterwalder & Pigneur, which statement is TRUE?",
    ru: "В работах Stabell & Fjeldstad (1998) и Osterwalder & Pigneur какое утверждение является ВЕРНЫМ?",
    options: [
      {
        id: "a",
        en: "In a Value Network, bank depositors are 'suppliers' and borrowers are 'customers'",
        ru: "В модели Value Network вкладчики банка считаются «поставщиками», а заёмщики — «клиентами»",
      },
      {
        id: "b",
        en: "In the Business Model Canvas, 'own physical stores' are classified as a Direct channel",
        ru: "В Business Model Canvas «собственные физические магазины» классифицируются как прямой (Direct) канал",
      },
      {
        id: "c",
        en: "In a Value Chain, the primary interactivity logic is cyclical and spiralling",
        ru: "В модели Value Chain главная логика взаимодействия является циклической и спиральной",
      },
      {
        id: "d",
        en: "In the Business Model Canvas, volume-dependent pricing is classified as Dynamic Pricing",
        ru: "В Business Model Canvas ценообразование в зависимости от объёма классифицируется как динамическое (Dynamic Pricing)",
      },
      NONE_OPT,
    ],
    correct: "e",
    why_en:
      "TRAP = E! Every option flips a verified textbook fact: (a) BOTH depositors and borrowers are customers; (b) own stores = Owned + INDIRECT; (c) Value Chain = Sequential (Value Shop = cyclical); (d) volume-dependent pricing = Fixed Menu Pricing!",
    why_ru:
      "ЛОВУШКА = E! Каждый вариант переворачивает проверенный факт из учебников: (a) И вкладчики, И заёмщики являются клиентами; (b) собственные магазины = Owned + НЕПРЯМОЙ (Indirect) канал; (c) Value Chain = последовательная логика (циклическая у Value Shop); (d) ценообразование от объёма = фиксированное (Fixed Menu Pricing)!",
  },
];

window.DI_OPEN = [
  {
    id: "o1",
    tag: "🔥 Past Exam Q15",
    week: "Week 8",
    q_en: "Explain the concept of Network Externalities (Network Effects) and discuss how they shape platform business models compared to traditional pipelines.",
    q_ru: "Объясните концепцию сетевых экстерналий (сетевых эффектов) и обсудите, как они формируют платформенные бизнес-модели по сравнению с традиционными конвейерами (pipelines).",
    keywords: [
      "Demand-side economies of scale",
      "Same-side vs. Cross-side (+/-)",
      "Pipeline vs. Platform",
      "Curation / Negative effects",
      "Value Network (Stabell & Fjeldstad)",
    ],
    ans_en: `1. Definition: Network externalities (network effects) occur when the value of a product or service increases as more users adopt and participate in it. They represent demand-side economies of scale—unlike traditional pipelines, which rely on supply-side economies of scale (lowering unit production costs).

2. Four types on platforms (Parker et al., 2016): Two-sided platforms experience positive and negative same-side effects (e.g., WhatsApp users benefit from more users; too many competing sellers cause congestion) and positive and negative cross-side effects (e.g., more Uber drivers reduce wait times for riders, attracting more riders; excessive ads or bad behavior—like Chatroulette—drive users away).

3. Strategic impact (Van Alstyne et al., 2016): Because network effects create self-reinforcing winner-take-all loops, moving from pipeline to platform triggers three shifts: from resource control to resource orchestration, from internal optimization to external interaction ("networks invert the firm"), and from customer value to ecosystem value. To prevent negative network effects, platform owners must invest in quality curation and governance. This aligns with Stabell & Fjeldstad's (1998) Value Network model, where value comes from mediating relationships among customers.`,
    ans_ru: `1. Определение: Сетевые экстерналии (сетевые эффекты) возникают, когда ценность продукта или услуги растёт по мере того, как всё больше пользователей принимают их и участвуют в сети. Они представляют собой экономию от масштаба со стороны спроса (demand-side) — в отличие от традиционных конвейеров (pipelines), которые опираются на экономию от масштаба со стороны предложения (снижение себестоимости единицы продукции).

2. Четыре типа на платформах (Parker et al., 2016): Двусторонние платформы испытывают позитивные и негативные односторонние эффекты (например, пользователи WhatsApp выигрывают от новых пользователей, а слишком большое число конкурирующих продавцов создаёт перегрузку) и позитивные и негативные перекрёстные эффекты (например, больше водителей Uber сокращают время ожидания для пассажиров, что привлекает ещё больше пассажиров; а избыток рекламы или плохое поведение — как в Chatroulette — заставляют пользователей уходить).

3. Стратегическое влияние (Van Alstyne et al., 2016): Поскольку сетевые эффекты создают самоусиливающиеся циклы «победитель забирает всё», переход от конвейера к платформе запускает три сдвига: от контроля ресурсов к оркестрации ресурсов, от внутренней оптимизации к внешнему взаимодействию («сети выворачивают фирму наизнанку») и от ценности отдельного клиента к ценности всей экосистемы. Чтобы предотвратить негативные сетевые эффекты, владельцы платформ обязаны инвестировать в качественное курирование (curation) и правила управления (governance). Это напрямую согласуется с моделью Value Network (Stabell & Fjeldstad, 1998), где ценность возникает за счёт посредничества в связях между клиентами.`,
  },
  {
    id: "o2",
    tag: "🔥 Past Exam",
    week: "Week 6",
    q_en: "Using Rogers' (1983) Diffusion of Innovation theory, explain why launching a ChatGPT-like product ONLY as a $20/month Pro plan would slow adoption compared to starting with a free tier.",
    q_ru: "Используя теорию диффузии инноваций Rogers (1983), объясните, почему запуск ChatGPT-подобного продукта ТОЛЬКО в виде платного тарифа Pro за $20/мес замедлит принятие по сравнению со стартом с бесплатной версии.",
    keywords: [
      "Special kind of communication",
      "Uncertainty",
      "Trialability & Observability",
      "Relative Advantage",
      "Adopter categories & S-curve",
    ],
    ans_en: `According to Rogers (1983), diffusion is a special kind of communication through which a perceived-new innovation spreads through channels over time within a social system. Because newness creates uncertainty, potential adopters need information and peer validation before committing.

Launching only at $20/month damages key perceived innovation attributes:
• Low Trialability: Users cannot experiment on a limited basis to reduce uncertainty before paying.
• Low Relative Advantage (perceived): Without trying it, mainstream users cannot verify whether it is truly better than existing tools (e.g., Google Search).
• Low Observability & weak social contagion: Far fewer people adopt, so colleagues and friends do not see outputs or share word-of-mouth through interpersonal channels.

As a result, adoption stays trapped among a tiny group of Innovators and fails to cross into Early Adopters and the Early Majority (the S-curve never takes off). A free tier maximizes trialability and observability, accelerates interpersonal persuasion via near-peers, and lets users experience relative advantage—after which a $20 Pro upgrade converts already-convinced users.`,
    ans_ru: `Согласно Rogers (1983), диффузия — это особый вид коммуникации, посредством которого воспринимаемая как новая инновация распространяется по каналам во времени внутри социальной системы. Поскольку новизна порождает неопределённость, потенциальным пользователям нужны информация и подтверждение от окружения, прежде чем принять решение.

Запуск исключительно за $20/месяц бьёт по ключевым воспринимаемым свойствам инновации:
• Низкая апробируемость (Trialability): пользователи не могут поэкспериментировать в ограниченном режиме, чтобы снизить неопределённость до оплаты.
• Низкое воспринимаемое относительное преимущество (Relative Advantage): не попробовав продукт, массовые пользователи не могут убедиться, что он действительно лучше привычных инструментов (например, поиска Google).
• Низкая наблюдаемость (Observability) и слабое социальное «заражение»: продукт пробует намного меньше людей, поэтому коллеги и друзья не видят результатов и не делятся сарафанным радио через межличностные каналы.

В результате принятие застревает среди крошечной группы новаторов (Innovators) и не переходит к ранним последователям (Early Adopters) и раннему большинству (Early Majority) — S-образная кривая не взлетает. Бесплатный тариф максимизирует trialability и observability, ускоряет межличностное убеждение среди равных (near-peers) и позволяет людям лично ощутить относительное преимущество — после чего переход на Pro за $20 конвертирует уже убеждённых пользователей.`,
  },
  {
    id: "o3",
    tag: "⭐ Professors' Paper",
    week: "Week 5",
    q_en: "Explain Varone, Bolici & Crowston's (2025) 'Short-Term Gain, Long-Term Pain' model: define the AI-Performance Leveling Effect (AI-PLE), the Augmentation–Deskilling Paradox (ADP), and AI Capability Loss.",
    q_ru: "Объясните модель Varone, Bolici & Crowston (2025) «Short-Term Gain, Long-Term Pain»: дайте определения AI-Performance Leveling Effect (AI-PLE), парадоксу Augmentation–Deskilling (ADP) и AI Capability Loss.",
    keywords: [
      "Declarative → Procedural → Automatized",
      "AI-PLE (AI-added expertise)",
      "Augmentation–Deskilling Paradox",
      "AI Capability Loss",
      "Effective prompting & critical evaluation",
    ],
    ans_en: `Varone, Bolici & Crowston (2025) combine Skill Acquisition Theory (Declarative → Proceduralization via deliberate practice → Automatization/Overlearning) and Dreyfus's 5 expertise stages to explain why AI creates a strategic dilemma between immediate productivity and future expertise:

1. AI-Performance Leveling Effect (AI-PLE — Short-Term Gain): For tasks within AI's capabilities, AI provides "AI-added expertise" that boosts novices' performance close to expert levels, narrowing the novice–expert gap.

2. Augmentation–Deskilling Paradox (ADP — Long-Term Pain): Novices operate mostly in the Human Substitution Area (AI > human skill) and hold fragile declarative knowledge. When AI substitutes routine foundational tasks, novices skip deliberate practice and fail to proceduralize basic skills—creating skill development failure and threatening the pipeline of future experts. By contrast, experts work above AI's frontier (Augmentation Area) and hold overlearned skills resistant to decay.

3. AI Capability Loss: Fully exploiting AI requires domain expertise plus two meta-skills—effective prompting (problem decomposition) and critical output evaluation. Because novices lack these, they lose more of AI's potential (reaching suboptimal performance P3 instead of ideal P2) than experts. Organizations must therefore redesign learning pathways rather than chasing short-term leveling alone.`,
    ans_ru: `Varone, Bolici & Crowston (2025) объединяют теорию освоения навыков (Декларативные знания → Процедурализация через осознанную практику → Автоматизация/Overlearning) и 5 стадий мастерства Дрейфуса, чтобы объяснить, почему ИИ создаёт стратегическую дилемму между немедленной продуктивностью и будущей экспертизой:

1. Эффект выравнивания результатов ИИ (AI-PLE — краткосрочный выигрыш): в задачах, доступных ИИ, система предоставляет «ИИ-добавленную экспертизу», которая поднимает результаты новичков почти до уровня экспертов, сужая разрыв между новичками и профи.

2. Парадокс аугментации и десквалификации (ADP — долгосрочная боль): новички работают преимущественно в зоне замещения человека (AI > навыки человека) и обладают лишь хрупким декларативным знанием. Когда ИИ замещает рутинные базовые задачи, новички пропускают осознанную практику и не переводят базовые навыки в процедурную форму — возникает провал развития навыков, ставящий под угрозу подготовку будущих экспертов. Напротив, эксперты работают выше границы ИИ (в зоне аугментации) и владеют автоматизированными (overlearned) навыками, устойчивыми к угасанию.

3. Потеря потенциала ИИ (AI Capability Loss): чтобы полностью использовать возможности ИИ, нужны доменная экспертиза и два мета-навыка — эффективный промптинг (декомпозиция сложных задач) и критическая оценка вывода. Поскольку новичкам их не хватает, они теряют большую часть потенциала ИИ (достигая субоптимального результата P3 вместо идеального P2), чем эксперты. Поэтому организации обязаны перепроектировать траектории обучения, а не гнаться только за краткосрочным выравниванием.`,
  },
  {
    id: "o4",
    tag: "⭐ High Probability",
    week: "Week 4",
    q_en: "What is the 'Jagged Technological Frontier' (Dell'Acqua et al., 2026), and why can AI—and even prompt-engineering training—harm knowledge-worker performance?",
    q_ru: "Что такое «рваная технологическая граница» (Dell'Acqua et al., 2026) и почему ИИ — и даже обучение промпт-инжинирингу — может навредить результатам работников умственного труда?",
    keywords: [
      "Jagged Technological Frontier",
      "Inside (+12% tasks, +25% speed, +32% quality)",
      "Outside (-19 pp correctness)",
      "Overreliance / Falling asleep at the wheel",
      "Centaurs vs. Cyborgs",
    ],
    ans_en: `Dell'Acqua et al. (2026) ran a randomized field experiment with 758 BCG consultants using GPT-4 and introduced the "jagged technological frontier": AI capabilities are uneven and opaque, meaning two tasks that look equally difficult to humans can sit on opposite sides of what AI can reliably solve.

• Inside the frontier (creative/product innovation tasks): AI generated huge gains—+12.2% more tasks completed, 25.1% faster, and ~32% higher quality. Both top-half and bottom-half consultants improved, with lower-skill performers gaining the most.
• Outside the frontier (complex strategy case combining spreadsheets and nuanced interview data): AI users were 19 percentage points LESS likely to reach the right answer (Control 84.5% vs. GPT-only 70.6% vs. GPT + prompt overview 60.0%).

Why did AI and prompt training hurt outside the frontier? Because of overreliance ("falling asleep at the wheel" / automation bias) reinforced by GenAI's fluency: even when AI users produced the WRONG recommendation, blind graders rated their writing ~18–25% more coherent and persuasive. Workers must actively map the frontier—acting as Centaurs (cleanly dividing subtasks) or Cyborgs (deeply intertwining judgment with AI) rather than blindly delegating.`,
    ans_ru: `Dell'Acqua et al. (2026) провели рандомизированный полевой эксперимент с участием 758 консультантов BCG, использовавших GPT-4, и ввели понятие «рваной технологической границы» (jagged technological frontier): возможности ИИ неравномерны и непрозрачны, поэтому две задачи, выглядящие одинаково сложными для человека, могут лежать по разные стороны от того, что ИИ способен надёжно решить.

• Внутри границы (креативные задачи и продуктовые инновации): ИИ дал огромный прирост — на +12.2% больше выполненных задач, на 25.1% выше скорость и примерно на +32% выше качество. Выросли и более сильная, и более слабая половины консультантов, причём менее сильные получили наибольший прирост.
• За пределами границы (сложный стратегический кейс, объединяющий таблицы данных и тонкие нюансы интервью): пользователи ИИ на 19 процентных пунктов РЕЖЕ приходили к правильному ответу (контроль 84.5% против только GPT 70.6% и GPT + тренинг промптов 60.0%).

Почему ИИ и обучение промптам навредили за границей? Из-за чрезмерного доверия («засыпания за рулём» / automation bias), усиленного беглостью генеративного ИИ: даже когда пользователи ИИ выдавали НЕВЕРНУЮ рекомендацию, слепые оценщики оценивали их тексты на ~18–25% выше по связности и убедительности. Работники должны активно изучать эту границу — действуя как Центавры (чётко разделяя подзадачи) или Киборги (глубоко переплетая своё суждение с ИИ), а не слепо делегируя работу.`,
  },
  {
    id: "o5",
    tag: "⭐ High Probability",
    week: "Week 4",
    q_en: "Distinguish between Automation and Augmentation in human–AI work. Explain the Automation–Augmentation Paradox and how Hybrid Intelligence (Dellermann et al., 2019) achieves superior outcomes.",
    q_ru: "Разграничьте Автоматизацию и Аугментацию в работе человек+ИИ. Объясните парадокс автоматизации–аугментации и то, как Hybrid Intelligence (Dellermann et al., 2019) достигает превосходных результатов.",
    keywords: [
      "Automation (substitution + reallocation)",
      "Augmentation (human-in-the-loop: auditing + altering)",
      "Sequential & Simultaneous duality",
      "Hybrid Intelligence (heterogeneous + co-learning)",
      "Trust calibration",
    ],
    ans_en: `1. Automation vs. Augmentation: Automation delegates structured, routine tasks to AI to replace human execution (yielding substitution and reallocation benefits). Augmentation pairs humans and AI collaboratively on complex, ambiguous tasks where humans keep decision authority and perform human-in-the-loop auditing (checking accuracy) and altering (refining models/prompts). Empirically, Handa et al. (2025) found 57% of Claude work usage is augmentative vs. 43% automative.

2. The Automation–Augmentation Paradox (AI Handout): They are NOT mutually exclusive choices, but an interdependent duality across time (sequential duality: humans augment & train AI → task becomes automated → when concept drift occurs, humans return to augment/retrain) and space (simultaneous duality: within one hiring routine, automated CV screening feeds into an AI-augmented human interview).

3. Hybrid Intelligence (Dellermann et al., 2019): Unlike Collective Intelligence (homogeneous crowds) or one-way human-in-the-loop ML, Hybrid Intelligence combines HETEROGENEOUS agents—human intuitive System 1 strengths (empathy, creativity, common sense, flexibility) with machine analytic System 2 strengths (speed, consistency, probabilistic pattern recognition)—to achieve superior outcomes neither attains alone AND continuously co-learn bidirectionally (e.g., AlphaGo). Key governance rule: calibrate trust (balance trust & distrust) to avoid both automation bias and algorithm aversion.`,
    ans_ru: `1. Автоматизация vs Аугментация: Автоматизация делегирует структурированные, рутинные задачи ИИ для замены человека (давая выгоду замещения и выгоду перераспределения людей на более ценные задачи). Аугментация объединяет человека и ИИ в тесном сотрудничестве на сложных, неоднозначных задачах, где человек сохраняет право финального решения и выполняет в контуре «human-in-the-loop» аудит (проверку точности) и изменение/корректировку (доработку моделей и промптов). Эмпирически Handa et al. (2025) обнаружили, что 57% рабочего использования Claude — это аугментация, а 43% — автоматизация.

2. Парадокс автоматизации–аугментации (AI Handout): Это НЕ взаимоисключающие альтернативы, а взаимозависимая дуальность во времени (последовательная дуальность: люди аугментируют и обучают ИИ → задача автоматизируется → при смене внешних условий / concept drift люди возвращаются для аугментации и переобучения) и в пространстве (одновременная дуальность: внутри одной процедуры найма автоматический скрининг резюме питает аугментированное ИИ интервью с менеджером).

3. Гибридный интеллект (Dellermann et al., 2019): В отличие от коллективного интеллекта (однородные толпы людей) или одностороннего human-in-the-loop ML, Hybrid Intelligence объединяет РАЗНОРОДНЫХ агентов — интуитивные сильные стороны Системы 1 человека (эмпатия, креативность, здравый смысл, гибкость) и аналитические сильные стороны Системы 2 машины (скорость, последовательность, вероятностное распознавание паттернов) — чтобы достигать результатов выше, чем каждый мог бы по отдельности, И непрерывно взаимно учиться друг у друга (пример: AlphaGo). Главное правило управления: калибровать доверие (балансировать доверие и недоверие), чтобы избежать и automation bias, и algorithm aversion.`,
  },
  {
    id: "o6",
    tag: "⭐ High Probability",
    week: "Week 6",
    q_en: "Compare Stabell & Fjeldstad's (1998) three Value Configuration Models (Chain, Shop, Network) and explain why Porter's Value Chain is insufficient for digital/service firms.",
    q_ru: "Сравните три модели конфигурации ценности Stabell & Fjeldstad (1998) (Chain, Shop, Network) и объясните, почему цепочка ценности Портера недостаточна для цифровых и сервисных фирм.",
    keywords: [
      "Thompson's 3 technologies",
      "Value Chain (long-linked, sequential)",
      "Value Shop (intensive, cyclical, reputation)",
      "Value Network (mediating, parallel, scale/capacity)",
      "Organization design (Fjeldstad & Snow)",
    ],
    ans_en: `Stabell & Fjeldstad (1998) argue that Porter's Value Chain fits manufacturing but distorts service and mediating firms (e.g., an insurance firm does not 'manufacture' insured people out of raw materials). Drawing on Thompson's (1967) three technologies, they define three generic value configurations:

1. Value Chain (Long-linked technology): Transforms inputs into standardized products through sequential primary activities (inbound logistics → operations → outbound → marketing → service). Driven by economies of scale and capacity utilization (e.g., car factory).

2. Value Shop (Intensive technology): Creates value by solving unique customer problems through cyclical, spiralling activities (problem-finding → problem-solving → choice → execution → control/evaluation). Key value driver is reputation and professional expertise (e.g., hospitals, law firms, consulting).

3. Value Network (Mediating technology): Creates value by linking interdependent customers (directly or via a common pool) through simultaneous, parallel activities (network promotion/contracts, service provisioning, infrastructure operation). Driven by scale (network externalities) and capacity utilization (e.g., telecoms, banks, digital platforms).

As Fjeldstad & Snow (2018) add, a firm's value configuration acts as a contingency variable that shapes all five business model elements and its organization design.`,
    ans_ru: `Stabell & Fjeldstad (1998) утверждают, что цепочка ценности Портера хорошо подходит для производства, но искажает логику сервисных и посреднических фирм (например, страховая компания не «производит» застрахованных людей из сырья). Опираясь на три технологии Томпсона (1967), они выделяют три базовые конфигурации ценности:

1. Value Chain / Цепочка ценности (длинносвязанная технология): преобразует входное сырьё в стандартизированные продукты через последовательные первичные активности (входящая логистика → операции → исходящая логистика → маркетинг → сервис). Главные драйверы — экономия от масштаба и загрузка мощностей (пример: автозавод).

2. Value Shop / Мастерская ценности (интенсивная технология): создаёт ценность, решая уникальные проблемы клиентов через циклические, спиральные активности (выявление проблемы → решение → выбор → исполнение → контроль и оценка). Главный драйвер ценности — репутация и профессиональная экспертиза (примеры: больницы, юридические и консалтинговые фирмы).

3. Value Network / Сеть ценности (посредническая технология): создаёт ценность, связывая взаимозависимых клиентов (напрямую или через общий пул) посредством одновременных, параллельных активностей (продвижение сети и контракты, предоставление сервиса, эксплуатация инфраструктуры). Главные драйверы — масштаб (сетевые экстерналии) и загрузка мощностей (примеры: телекомы, банки, цифровые платформы).

Как дополняют Fjeldstad & Snow (2018), конфигурация ценности фирмы выступает ситуационной (contingency) переменной, формирующей все пять элементов бизнес-модели и дизайн организации.`,
  },
  {
    id: "o7",
    tag: "⭐ High Probability",
    week: "Week 7",
    q_en: "Compare TAM (Davis, 1989), UTAUT (Venkatesh et al., 2003), and Diffusion of Innovation (Rogers, 1983). How do they complement each other in explaining why a technology is accepted or rejected?",
    q_ru: "Сравните TAM (Davis, 1989), UTAUT (Venkatesh et al., 2003) и теорию диффузии инноваций (Rogers, 1983). Как они дополняют друг друга в объяснении того, почему технология принимается или отвергается?",
    keywords: [
      "Micro acceptance vs. Macro diffusion",
      "PU (stronger!) & PEOU → PU",
      "UTAUT: 8 models, R²≈70%, 4 determinants",
      "FC → Use directly (not BI!)",
      "4 moderators",
    ],
    ans_en: `These three frameworks explain technology adoption at complementary levels:

1. TAM (Davis, 1989 — Micro/Individual): Focuses on two core beliefs: Perceived Usefulness (PU — belief the system enhances job performance) and Perceived Ease of Use (PEOU — belief use is free of effort). Crucially, PU is a much stronger predictor of usage than PEOU, and PEOU works largely as an antecedent to PU ("ease of use cannot save a useless system").

2. UTAUT (Venkatesh et al., 2003 — Unified Micro): Integrates 8 models (including TAM and Rogers' IDT) to explain ~70% of variance. It identifies 4 determinants—Performance Expectancy (PE), Effort Expectancy (EE), and Social Influence (SI, critical in mandatory settings) driving Behavioral Intention, while Facilitating Conditions (FC, org/tech infrastructure) directly drives Use Behavior—moderated by Gender, Age, Experience, and Voluntariness.

3. Diffusion of Innovation (Rogers, 1983 — Macro/Social): Explains how adoption spreads across a social system over time via communication channels (mass media for knowledge, near-peers for persuasion), shaped by 5 innovation attributes (relative advantage, compatibility, complexity [-], trialability, observability), system norms, and opinion leaders.

Together: a technology succeeds when it fits social norms and spreads visibly (Rogers), is genuinely useful and easy (TAM), and is backed by infrastructure and context-aware rollout (UTAUT).`,
    ans_ru: `Эти три теоретические рамки объясняют принятие технологий на взаимодополняющих уровнях:

1. TAM (Davis, 1989 — микро/индивидуальный уровень): фокусируется на двух базовых убеждениях — воспринимаемой полезности (PU — вера, что система улучшает рабочую эффективность) и воспринимаемой простоте использования (PEOU — вера, что пользование не требует усилий). Принципиально важно, что PU — значительно более сильный предиктор использования, чем PEOU, а PEOU действует главным образом как предпосылка для PU («никакая простота не спасёт бесполезную систему»).

2. UTAUT (Venkatesh et al., 2003 — объединённый микро-уровень): интегрирует 8 моделей (включая TAM и теорию диффузии Rogers), объясняя ~70% дисперсии. Выделяет 4 детерминанта: Performance Expectancy (PE), Effort Expectancy (EE) и Social Influence (SI, критически важное в обязательных/mandatory условиях) определяют Behavioral Intention (намерение), тогда как Facilitating Conditions (FC — организационная и техническая инфраструктура) напрямую определяют Use Behavior (реальное использование) — при модерации пола, возраста, опыта и добровольности.

3. Теория диффузии инноваций (Rogers, 1983 — макро/социальный уровень): объясняет, как принятие распространяется в социальной системе во времени по каналам коммуникации (СМИ для первичного знания, равные коллеги для убеждения), под влиянием 5 свойств инновации (relative advantage, compatibility, complexity [−], trialability, observability), норм системы и лидеров мнений.

Вместе они показывают: технология побеждает, когда вписывается в социальные нормы и заметно распространяется (Rogers), реально полезна и удобна (TAM) и поддержана инфраструктурой и грамотным внедрением (UTAUT).`,
  },
  {
    id: "o8",
    tag: "⭐ High Probability",
    week: "Weeks 2–3",
    q_en: "Explain the BPM lifecycle (Dumas et al., 2018), key process redesign levers, and why BPM initiatives often fail without BPM culture (vom Brocke & Schmiedel, 2011).",
    q_ru: "Объясните жизненный цикл BPM (Dumas et al., 2018), ключевые рычаги редизайна процессов и почему BPM-инициативы часто терпят неудачу без BPM-культуры (vom Brocke & Schmiedel, 2011).",
    keywords: [
      "6 BPM phases (AS-IS → TO-BE)",
      "Change management + Automation",
      "7 redesign levers (parallelism!)",
      "Culture Triad (Values/Actions/Structures)",
      "7 BPM values (necessary, not sufficient)",
    ],
    ans_en: `1. BPM Lifecycle (Dumas et al., 2018): BPM is a continuous, circular discipline across 6 phases: (1) Identify key processes (process architecture & Cost/Time/Quality/Flexibility KPIs), (2) Discover the AS-IS model, (3) Analyze bottlenecks, rework & errors, (4) Redesign the TO-BE model, (5) Implement via BOTH organizational change management AND process automation, and (6) Monitor live performance to trigger ongoing improvement.

2. Redesign Levers (BPM_EPC_Handout): Managers improve processes by reducing bureaucracy, eliminating repetition, focusing on customer value-adding steps, simplifying complexity, cutting cycle time (especially running independent tasks in parallel rather than serially), minimizing systematic errors, and using a shared language (like standardized EPC models).

3. Why BPM Culture Matters (vom Brocke & Schmiedel, 2011): Software and diagrams alone fail if employees cling to departmental silos. BPM requires cultural fit with a supportive BPM culture—modeled via Schein's Culture Triad of invisible values and visible actions/structures. The authors derive 7 core BPM values: cross-functional orientation, customer orientation (effectiveness), quality, leanness (efficiency), continuous improvement (incremental), innovation (fundamental), and responsibility. BPM culture is a necessary, yet not sufficient, condition for BPM success.`,
    ans_ru: `1. Жизненный цикл BPM (Dumas et al., 2018): BPM — это непрерывная замкнутая дисциплина из 6 фаз: (1) Identify — выбор ключевых процессов (архитектура процессов и KPI по цене, времени, качеству и гибкости), (2) Discover — построение модели AS-IS, (3) Analyze — поиск узких мест, переделок и ошибок, (4) Redesign — проектирование модели TO-BE, (5) Implement — внедрение одновременно через управление организационными изменениями И автоматизацию процессов, и (6) Monitor — живой мониторинг результатов, запускающий новый виток улучшений.

2. Рычаги редизайна (BPM_EPC_Handout): менеджеры улучшают процессы за счёт сокращения бюрократии, устранения повторений, фокуса на шагах с добавленной ценностью для клиента, упрощения сложности, сокращения времени цикла (особенно за счёт выполнения независимых задач параллельно, а не последовательно), минимизации системных ошибок и использования единого языка (например, стандартизированных EPC-схем).

3. Почему важна BPM-культура (vom Brocke & Schmiedel, 2011): одного софта и схем недостаточно, если сотрудники держатся за границы своих отделов. BPM требует культурного соответствия с поддерживающей BPM-культурой, описанной через Триаду культуры Шейна (невидимые ценности + видимые действия и структуры). Авторы выводят 7 ключевых ценностей BPM: кросс-функциональная ориентация, клиентоориентированность (результативность / effectiveness), качество, бережливость / leanness (экономичность / efficiency), постоянное улучшение (инкрементальное), инновации (фундаментальное обновление) и ответственность. BPM-культура — необходимое, но не достаточное условие успеха BPM.`,
  },
  {
    id: "o9",
    tag: "⭐ Core Topic",
    week: "Week 5",
    q_en: "Explain how Blockchain and Bitcoin solve the double-spending problem without a trusted central authority (Nakamoto, 2008), and discuss key blockchain types and challenges (Zheng et al., 2018).",
    q_ru: "Объясните, как блокчейн и Bitcoin решают проблему двойной траты без доверенного центрального органа (Nakamoto, 2008), и обсудите ключевые типы и проблемы блокчейна (Zheng et al., 2018).",
    keywords: [
      "Double-spending",
      "Timestamp chain + Proof-of-Work",
      "One-CPU-one-vote & Longest chain",
      "Public / Consortium / Private",
      "Scalability, Privacy, Selfish mining",
    ],
    ans_en: `1. Solving Double-Spending (Nakamoto, 2008): Traditional online payments rely on banks as trusted third parties. Bitcoin replaces trust with cryptographic proof. An electronic coin is a chain of digital signatures; to prevent spending the same coin twice without a central mint, all transactions are broadcast publicly, bundled into blocks in a hash-linked timestamp chain, and secured by Proof-of-Work (SHA-256 nonce search = "one-CPU-one-vote"). Honest nodes follow the longest chain (greatest PoW); altering a past block requires redoing all subsequent work, making tampering impractical as long as honest nodes hold >50% CPU power.

2. Blockchain Characteristics & Types (Zheng et al., 2018): Blockchain is broader than Bitcoin, defined by four traits: decentralisation, persistency, anonymity (pseudonymity), and auditability. Three governance models trade off decentralization vs. efficiency: Public (permissionless, Bitcoin), Consortium (permissioned across selected organizations, e.g., Hyperledger), and Private (single organization, high efficiency).

3. Core Challenges: (a) Scalability (Bitcoin's ~7 tx/sec & growing storage), (b) Privacy leakage (pseudonyms linkable to IPs; addressed via mixing or zk-SNARKs like Zerocash), and (c) Selfish mining (profitable at ~25% hash power, threatening PoW decentralization).`,
    ans_ru: `1. Решение проблемы двойной траты (Nakamoto, 2008): традиционные онлайн-платежи опираются на банки как на доверенных посредников. Bitcoin заменяет доверие криптографическим доказательством. Электронная монета представляет собой цепочку цифровых подписей; чтобы запретить трату одной монеты дважды без центрального монетного двора, все транзакции публично транслируются в сеть, объединяются в блоки внутри связанной хешами цепочки временных меток (timestamp chain) и защищаются механизмом Proof-of-Work (подбор nonce для SHA-256 = принцип «один CPU — один голос»). Честные узлы следуют за самой длинной цепью (с наибольшей затратой PoW); изменение прошлого блока требует заново пересчитать всю последующую работу, что делает подделку практически невозможной, пока честные узлы контролируют >50% мощности CPU.

2. Свойства и типы блокчейна (Zheng et al., 2018): блокчейн шире, чем Bitcoin, и определяется четырьмя характеристиками — децентрализация, персистентность, анонимность (псевдонимность) и аудитируемость. Три модели управления задают компромисс между децентрализацией и эффективностью: Public (открытый / permissionless, как Bitcoin), Consortium (закрытый / permissioned среди выбранных организаций, например Hyperledger) и Private (одна организация, высокая эффективность).

3. Ключевые вызовы: (а) масштабируемость (у Bitcoin ~7 транзакций в секунду и растущий объём хранилища), (б) утечка приватности (псевдонимы можно связать с IP-адресами; решается миксерами или доказательствами с нулевым разглашением zk-SNARKs, как в Zerocash), и (в) эгоистичный майнинг / selfish mining (выгоден уже при ~25% вычислительной мощности, угрожая децентрализации PoW).`,
  },
  {
    id: "o10",
    tag: "⭐ Core Topic",
    week: "Week 6",
    q_en: "How does Industry 5.0 (Leng et al., 2022) evolve beyond Industry 4.0? Explain its three core values and organizational implications.",
    q_ru: "Как Индустрия 5.0 (Leng et al., 2022) развивается поверх Индустрии 4.0? Объясните её три ключевые ценности и последствия для организаций.",
    keywords: [
      "Technology-driven (I4.0) → Value-driven (I5.0)",
      "Human-centricity",
      "Sustainability (3 balanced pillars)",
      "Resiliency",
      "Cobots & Human-Cyber-Physical Systems",
    ],
    ans_en: `Leng et al. (2022) emphasize that Industry 5.0 is NOT a replacement of Industry 4.0, but a value-driven evolution. While Industry 4.0 merged IT and OT (IoT, Cyber-Physical Systems) with a technology-driven focus on automation, mass customization, and profit—often sidelining workers and environmental impact—Industry 5.0 places societal and human goals at the center through three core values:

1. Human-centricity: Moves from replacing workers to human–machine symbiosis (Operator 5.0, collaborative robots/cobots, cognitive ergonomics, and Human-Centric Explainable AI), combining human creativity/judgment with machine precision.
2. Sustainability: Respects planetary boundaries via circular economy models ("recycle–reuse–design–produce"), green computing, and waste prevention—while keeping all three sustainability pillars (economic, environmental, social) balanced.
3. Resiliency: Builds robust organizations and supply chains capable of withstanding and rapidly recovering from shocks (such as pandemics or geopolitical disruptions).

Organizationally, firms must redesign workflows around Human-Cyber-Physical Systems (HCPS), invest in lifelong reskilling, and evaluate digital technologies by human well-being and resilience—not efficiency alone.`,
    ans_ru: `Leng et al. (2022) подчёркивают, что Индустрия 5.0 — это НЕ замена Индустрии 4.0, а ценностно-ориентированная эволюция. В то время как Индустрия 4.0 объединила IT и OT (IoT, киберфизические системы) с технократическим фокусом на автоматизации, массовой кастомизации и прибыли — часто отодвигая на второй план работников и экологию — Индустрия 5.0 ставит в центр общественные и человеческие цели через три базовые ценности:

1. Человекоцентричность (Human-centricity): переход от замены работников к симбиозу человека и машины (Оператор 5.0, коллаборативные роботы-коботы, когнитивная эргономика и человекоцентричный объяснимый ИИ HC-XAI), объединяющему человеческую креативность и суждение с точностью машин.
2. Устойчивость (Sustainability): уважение планетарных границ через модели циркулярной экономики («переработка–повторное использование–дизайн–производство»), зелёные вычисления и предотвращение отходов — при сохранении баланса всех трёх опор устойчивости (экономической, экологической и социальной).
3. Резильентность (Resiliency): построение устойчивых организаций и цепочек поставок, способных выдерживать потрясения (такие как пандемии или геополитические сбои) и быстро восстанавливаться после них.

На организационном уровне компании должны перепроектировать рабочие процессы вокруг человеко-киберфизических систем (HCPS), инвестировать в непрерывное переобучение (reskilling) и оценивать цифровые технологии по благополучию людей и устойчивости, а не только по эффективности.`,
  },
  {
    id: "o11",
    tag: "⭐ Core Topic",
    week: "Week 9",
    q_en: "Why are early prototyping, Lean Startup (MVP), and iterative design crucial for managing the cost of late failures under scarce resources?",
    q_ru: "Почему раннее прототипирование, Lean Startup (MVP) и итеративный дизайн критически важны для управления ценой поздних ошибок в условиях ограниченных ресурсов?",
    keywords: [
      "Cost of late failures",
      "Early cheap prototyping (Marshmallow Challenge)",
      "MVP (validated learning, least effort)",
      "Build–Measure–Learn",
      "Double Diamond",
    ],
    ans_en: `In product, service, and business model design, the cost of discovering a flawed assumption grows exponentially over time: fixing an error on a cheap early sketch costs almost nothing, whereas failing after heavy development investment is often fatal.

1. Lesson of Early Prototyping (Week 9 Managerial Game): Under scarce time and physical resources, teams that spend almost all their time planning one "perfect" solution and test only at the last moment frequently collapse when confronting real-world constraints (like placing the marshmallow on top). Teams that build crude prototypes from minute one fail cheaply, expose hidden assumptions early, and iterate toward a stable design.

2. Lean Startup & MVP (Eric Ries): Rather than building a fully featured product before verifying demand, teams launch a Minimum Viable Product (MVP)—the version that yields maximum validated learning about customers with the least effort—running fast Build–Measure–Learn loops.

3. Double Diamond (Design Thinking): Structures this iteratively by diverging and converging twice—first on the problem space (Discover → Define) before touching solutions (Develop → Deliver)—preventing teams from building the wrong thing efficiently.`,
    ans_ru: `При проектировании продуктов, сервисов и бизнес-моделей стоимость обнаружения ошибочного допущения растёт со временем экспоненциально: исправить ошибку на дешёвом раннем наброске почти ничего не стоит, тогда как провал после крупных вложений в разработку часто оказывается фатальным.

1. Урок раннего прототипирования (деловая игра 9-й недели): в условиях дефицита времени и физических ресурсов команды, которые тратят почти всё время на планирование одного «идеального» решения и тестируют его только в последний момент, часто терпят крах при столкновении с реальным ограничением (как при установке зефирки на вершину башни). Команды, строящие грубые прототипы с первой минуты, ошибаются дёшево, рано вскрывают скрытые допущения и итеративно приходят к устойчивой конструкции.

2. Lean Startup и MVP (Эрик Рис): вместо создания полнофункционального продукта до проверки спроса команды запускают минимально жизнеспособный продукт (MVP) — версию, дающую максимум подтверждённого знания (validated learning) о клиентах с наименьшими усилиями — проходя быстрые циклы Build–Measure–Learn.

3. Double Diamond (дизайн-мышление): итеративно структурирует процесс через двойную дивергенцию и конвергенцию — сначала в пространстве проблемы (Discover → Define), прежде чем переходить к решениям (Develop → Deliver), не позволяя команде эффективно построить ненужный продукт.`,
  },
  {
    id: "o12",
    tag: "⭐ Professors' Paper",
    week: "Week 4",
    q_en: "Explain Crowston & Bolici's (2019, 2025) perspective on AI and work: why is 'automation of tasks not the same as automation of work', and when does AI cause deskilling vs. skill maintaining vs. upskilling?",
    q_ru: "Объясните подход Crowston & Bolici (2019, 2025) к ИИ и работе: почему «автоматизация задач ≠ автоматизация работы» и в каких условиях ИИ ведёт к deskilling, skill maintaining или upskilling?",
    keywords: [
      "Job = bundle of interdependent tasks",
      "3 auto patterns (Decision Support / Blended / Complete)",
      "Levelling = Deskilling",
      "Output evaluation > Prompting",
      "Complete routine automation → Upskilling",
    ],
    ans_en: `1. Task vs. Work Automation (Crowston & Bolici, 2019): A job is an aggregation of interdependent tasks (linked via flow, fit, and shared-input dependencies). Automating one task alters upstream/downstream coordination and never automatically eliminates a whole job. Moreover, AI deployment is a design choice—not technological determinism—spanning three automated patterns: Decision Support (L3–4, human decides), Blended Decision Making (L6, AI handles easy cases and defers exceptions—risking novice pipeline deskilling), and Complete Automation (L10, human monitors—highest risk of peripheralization and automation surprises).

2. Deskilling, Skill Maintaining & Upskilling (Crowston & Bolici, 2025): Reviewing 12 empirical studies, they explicitly interpret the levelling effect (novices matching experts when outputs need little editing) as evidence of DESKILLING. Strikingly, ZERO studies showed prompting skill preserved expert advantage; instead, SKILL MAINTAINING occurred when experts had to critically evaluate, verify, and integrate imperfect AI outputs (though an overly accurate AI can still trigger expert over-delegation). True UPSKILLING appeared only when AI completely automated a routine subtask (e.g., lead screening), freeing top humans to focus on complex, unsupported high-skill work (sales closing).`,
    ans_ru: `1. Автоматизация задач против автоматизации работы (Crowston & Bolici, 2019): профессия (job) — это совокупность взаимозависимых задач (связанных зависимостями потока / flow, соответствия / fit и общих входов / shared-input). Автоматизация одной задачи меняет координацию предыдущих и последующих этапов и никогда автоматически не устраняет всю профессию целиком. Более того, внедрение ИИ — это выбор организационного дизайна, а не технологический детерминизм, охватывающий три автоматизированных паттерна: Decision Support (L3–4, решает человек), Blended Decision Making (L6, ИИ обрабатывает простые случаи и передаёт исключения человеку — риск десквалификации потока новичков) и Complete Automation (L10, человек только мониторит — наивысший риск периферализации и automation surprises).

2. Deskilling, Skill Maintaining и Upskilling (Crowston & Bolici, 2025): проанализировав 12 эмпирических исследований, авторы прямо трактуют эффект выравнивания (когда новички догоняют экспертов при минимальной правке выводов) как свидетельство десквалификации (DESKILLING). Поразительно, но НОЛЬ исследований показали, что навыки промптинга сохранили преимущество экспертов; вместо этого сохранение навыков (SKILL MAINTAINING) наблюдалось там, где экспертам приходилось критически оценивать, проверять и интегрировать несовершенные ответы ИИ (хотя чрезмерно точный ИИ всё равно может спровоцировать избыточное делегирование со стороны экспертов). Настоящее повышение квалификации (UPSKILLING) проявилось лишь тогда, когда ИИ полностью автоматизировал рутинную подзадачу (например, первичный отбор лидов), освободив лучших сотрудников для сложной высококвалифицированной работы без поддержки ИИ (закрытия сложных продаж).`,
  },
];
