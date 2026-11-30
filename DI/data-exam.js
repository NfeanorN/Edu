// Digital Innovation — Bilingual Exam Bank (65 5-Option MCQs + 12 Model Open Questions)
// Main text: clear, simple exam English. Below: crisp Russian translation & trap explanation.

const NONE_OPT = { id: "e", en: "None of the other answers is correct", ru: "Ни один из других ответов не верен" };

window.DI_MCQ = [
  // ==================== PAST EXAM EXACT (14 QUESTIONS) ====================
  {
    id: "p1", week: "Week 4", topic: "AI Basics", past: true,
    en: "Currently, Artificial Intelligence is at the stage of:",
    ru: "В настоящее время искусственный интеллект находится на стадии:",
    options: [
      { id: "a", en: "Artificial General Intelligence", ru: "Искусственный общий интеллект (AGI)" },
      { id: "b", en: "Artificial Narrow Intelligence", ru: "Искусственный узкий интеллект (ANI)" },
      { id: "c", en: "Artificial Super Intelligence", ru: "Искусственный сверхинтеллект (ASI)" },
      { id: "d", en: "Artificial Natural Intelligence", ru: "Искусственный естественный интеллект" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "All currently applied AI systems—including ChatGPT, LLMs, and MarI/O—remain within Artificial Narrow Intelligence (ANI / NAI), excelling at bounded tasks.",
    why_ru: "Весь современный ИИ (даже ChatGPT!) — это узкий ИИ (ANI), работающий в рамках ограниченных задач. AGI и ASI пока не существуют."
  },
  {
    id: "p2", week: "Week 4", topic: "AI Basics", past: true,
    en: "AI (Artificial Intelligence) is:",
    ru: "ИИ (искусственный интеллект) — это:",
    options: [
      { id: "a", en: "A disruptive technology that emerged in November 2022, when OpenAI released ChatGPT", ru: "Прорывная технология, появившаяся в ноябре 2022 с выходом ChatGPT" },
      { id: "b", en: "Able to recognize patterns and self-learn only if a developer constantly checks and guides its progress", ru: "Умеет учиться только если разработчик постоянно проверяет каждый шаг" },
      { id: "c", en: "Never going to evolve further", ru: "Никогда не будет развиваться дальше" },
      { id: "d", en: "Any device that perceives its environment and takes actions that maximize its chance of success at some goal", ru: "Любое устройство, воспринимающее среду и действующее для максимизации успеха в достижении цели" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "Classic functional definition of AI (rational agent perceiving its environment and acting toward a goal). AI began in the 1950s (Dartmouth 1956), NOT in 2022.",
    why_ru: "Классическое определение ИИ — агент, воспринимающий среду и действующий ради цели. Ловушка A: ИИ появился в 1950-х (Dartmouth 1956), а не в 2022."
  },
  {
    id: "p3", week: "Week 2", topic: "Org & Networks", past: true,
    en: "According to Dooley (1997), what environment is a complex adaptive organization best suited for?",
    ru: "По Dooley (1997), для какой среды лучше всего подходит сложная адаптивная организация (CAO)?",
    options: [
      { id: "a", en: "Turbulent, that is one characterized by low actor numerosity and low actor diversity", ru: "Турбулентной, характеризующейся низкой численностью и низким разнообразием акторов" },
      { id: "b", en: "One with infrequent technological changes", ru: "С редкими технологическими изменениями" },
      { id: "c", en: "Stable and predictable", ru: "Стабильной и предсказуемой" },
      { id: "d", en: "A stable and analyzable environment", ru: "Стабильной и анализируемой среде" },
      NONE_OPT
    ],
    correct: "e",
    why_en: "CLASSIC EXAM TRAP = E! A CAO fits a turbulent environment with HIGH actor numerosity and HIGH actor diversity. Option A slyly flips 'high' to 'low'!",
    why_ru: "КЛАССИЧЕСКАЯ ЛОВУШКА ЭКЗАМЕНА = E! CAO нужна для турбулентной среды с ВЫСОКОЙ численностью и ВЫСОКИМ разнообразием акторов. В варианте A специально подменили на LOW!"
  },
  {
    id: "p4", week: "Week 6", topic: "Business Models", past: true,
    en: "The activity of solving and resolving customer problems is a key activity in the:",
    ru: "Деятельность по решению проблем клиентов является ключевой в модели:",
    options: [
      { id: "a", en: "Value network business model", ru: "Value network (сеть ценности)" },
      { id: "b", en: "Value shop business model", ru: "Value shop (мастерская ценности)" },
      { id: "c", en: "Value chain business model", ru: "Value chain (цепочка ценности)" },
      { id: "d", en: "Value co-creation business model", ru: "Value co-creation" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Stabell & Fjeldstad (1998): Value Shop (intensive technology) creates value by resolving unique customer problems (e.g., hospitals, consulting).",
    why_ru: "Stabell & Fjeldstad (1998): Value Shop = решение уникальных проблем клиентов (больницы, консалтинг). Chain = производство; Network = связь между клиентами."
  },
  {
    id: "p5", week: "Week 5", topic: "Blockchain", past: true,
    en: "A Blockchain is:",
    ru: "Блокчейн — это:",
    options: [
      { id: "a", en: "Based on the concept of Bitcoin; the two phenomena are not divisible", ru: "Основан на концепции Bitcoin; их нельзя разделить" },
      { id: "b", en: "Built on independent blocks (not related among themselves)", ru: "Построен на независимых, не связанных между собой блоках" },
      { id: "c", en: "A ledger of facts replicated across several computers in a peer-to-peer structure", ru: "Реестр фактов, реплицированный на множестве компьютеров в P2P-структуре" },
      { id: "d", en: "Less robust when the number of its nodes increases", ru: "Менее устойчив при росте числа узлов" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Blockchain is a distributed P2P ledger of cryptographically linked blocks. It is NOT limited to Bitcoin, blocks ARE linked via parent hashes, and more nodes make it MORE robust.",
    why_ru: "Блокчейн = распределённый P2P-реестр связанных блоков. Не равен только Bitcoin (A неверно), блоки связаны хешами (B неверно), больше узлов = прочнее (D неверно)."
  },
  {
    id: "p6", week: "Week 6", topic: "Diffusion (Rogers)", past: true,
    en: "According to Rogers (1983), innovation diffusion:",
    ru: "По Rogers (1983), диффузия инноваций:",
    options: [
      { id: "a", en: "Is a special kind of communication", ru: "Это особый вид коммуникации" },
      { id: "b", en: "Is the process through which individuals autonomously decide whether to adopt a new technology based on perceived usefulness and perceived ease of use", ru: "Процесс, где люди решают сами на основе PU и PEOU" },
      { id: "c", en: "Is socially determined, with negligible or no influence of innovation characteristics", ru: "Определена обществом, свойства инновации почти не влияют" },
      { id: "d", en: "Spreads faster in networks characterized by structural equivalence", ru: "Быстрее в сетях со structural equivalence" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Rogers defines diffusion as 'a special kind of communication, in that the messages are concerned with new ideas.' Option B is a classic TAM (Davis) distractor!",
    why_ru: "Rogers прямо называет диффузию 'a special kind of communication'. Вариант B — ловушка про TAM (Davis)!"
  },
  {
    id: "p7", week: "Week 6", topic: "Business Models", past: true,
    en: "Considering Value Configuration Models (Stabell & Fjeldstad), the Value Network:",
    ru: "В моделях конфигурации ценности Value Network:",
    options: [
      { id: "a", en: "Aims to investigate and analyze customers' problems in order to propose solutions", ru: "Анализирует проблемы клиентов для решений (это Shop!)" },
      { id: "b", en: "Its main aim is to facilitate relationships among customers, requiring a broad user base and stable/safe connection flow", ru: "Главная цель — облегчать связи между клиентами; нужна широкая база и надёжный поток связей" },
      { id: "c", en: "Is based on the Internet: every digital business is automatically a Value Network model", ru: "Любой цифровой бизнес автоматически является Value Network" },
      { id: "d", en: "Has 'problem solving' as the core of its model", ru: "В ядре модели — решение проблем" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Value Network uses mediating technology to link interdependent customers. Not every digital firm is a Value Network (e.g., an online factory/retailer can still be a Chain).",
    why_ru: "Value Network связывает клиентов друг с другом (медиатор). Ловушка C: не каждый цифровой бизнес является Value Network!"
  },
  {
    id: "p8", week: "Week 6", topic: "Diffusion (Rogers)", past: true,
    en: "In the context of Rogers's theory of innovation diffusion, system's norms refer to:",
    ru: "В теории Rogers нормы системы (system's norms) означают:",
    options: [
      { id: "a", en: "The range of legally accepted behavior that guides the members of a social system", ru: "Юридически закреплённое поведение членов системы" },
      { id: "b", en: "The degree to which an individual can influence others' attitudes with relative frequency", ru: "Степень влияния индивида на других (это Opinion Leadership!)" },
      { id: "c", en: "The patterned arrangements of the units in a system", ru: "Упорядоченное расположение элементов (это System Structure!)" },
      { id: "d", en: "The range of tolerable behavior that represents a standard for members of a social system, although not legally binding", ru: "Диапазон допустимого поведения — стандарт для членов системы, не имеющий юридической силы" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "Exact slide definition: System norms = established range of tolerable behavior serving as a guide/standard (NOT law!). B = opinion leadership, C = system structure.",
    why_ru: "Точно со слайдов Varone: нормы — это допустимый стандарт поведения, но НЕ закон (A — ловушка). B — opinion leadership, C — структура."
  },
  {
    id: "p9", week: "Week 7", topic: "TAM & UTAUT", past: true,
    en: "According to the original Technology Acceptance Model (TAM), 'Perceived Ease of Use' is defined as:",
    ru: "В оригинальной модели TAM «Perceived Ease of Use» (PEOU) определяется как:",
    options: [
      { id: "a", en: "The degree to which a person believes that using a particular system would enhance his or her job performance", ru: "Вера, что система улучшит рабочую эффективность (это PU!)" },
      { id: "b", en: "The degree to which a person believes that using a particular system would be free of effort", ru: "Вера, что использование системы не потребует лишних усилий (free of effort)" },
      { id: "c", en: "The degree to which a person believes that using a particular system would be fun", ru: "Вера, что пользоваться будет весело" },
      { id: "d", en: "The degree to which a system meets users' expectations with minimum errors", ru: "Соответствие ожиданиям с минимумом ошибок" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Davis (1989): PEOU = 'free of effort'. Option A is the exact definition of Perceived Usefulness (PU)!",
    why_ru: "PEOU = free of effort (легко, без усилий). Вариант A — это определение Perceived Usefulness (PU), вечная ловушка!"
  },
  {
    id: "p10", week: "Week 2", topic: "Org & Networks", past: true,
    en: "The Internet is based on which communication protocol?",
    ru: "На каком коммуникационном протоколе основан Интернет?",
    options: [
      { id: "a", en: "The World Wide Web (WWW) protocol", ru: "Протокол World Wide Web (WWW)" },
      { id: "b", en: "The SHA-256 protocol", ru: "Протокол SHA-256" },
      { id: "c", en: "The TCP/IP protocol", ru: "Протокол TCP/IP" },
      { id: "d", en: "Many different protocols because web pages use different SEO algorithms", ru: "Много протоколов из-за SEO" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "The Internet runs on TCP/IP. WWW is a service running on top of the Internet; SHA-256 is a cryptographic hash function.",
    why_ru: "Интернет работает на TCP/IP. WWW — лишь сервис поверх Интернета, SHA-256 — хеш-функция."
  },
  {
    id: "p11", week: "Week 2", topic: "Org & Networks", past: true,
    en: "Which of the following is NOT an advantage of using cloud computing services?",
    ru: "Что из перечисленного НЕ является преимуществом облачных вычислений (cloud computing)?",
    options: [
      { id: "a", en: "Instant scalability", ru: "Мгновенная масштабируемость" },
      { id: "b", en: "Pay per use", ru: "Оплата по факту использования" },
      { id: "c", en: "Lower initial investment in hardware", ru: "Меньше стартовых вложений в железо" },
      { id: "d", en: "Low dependence on the service provider", ru: "Низкая зависимость от провайдера" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "Cloud computing actually creates HIGH dependence on the service provider (vendor lock-in), NOT low dependence.",
    why_ru: "Облако наоборот создаёт ВЫСОКУЮ зависимость от провайдера (vendor lock-in), поэтому D — не преимущество."
  },
  {
    id: "p12", week: "Week 5", topic: "Blockchain", past: true,
    en: "Encryption is the process of:",
    ru: "Шифрование (Encryption) — это процесс:",
    options: [
      { id: "a", en: "Sending a message through a very trusted communication channel or messenger", ru: "Отправка сообщения через надёжный канал" },
      { id: "b", en: "Using a VPN in order to avoid data sniffing", ru: "Использование VPN против перехвата" },
      { id: "c", en: "Scrambling the contents of a text/file so that it cannot be read without the proper decryption key", ru: "Перемешивание содержимого текста/файла так, чтобы без ключа расшифровки его нельзя было прочитать" },
      { id: "d", en: "An ancient technique no longer used in digital systems", ru: "Древний метод, не применяемый в цифровых системах" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Encryption transforms plaintext into ciphertext that requires a decryption key to read. VPN is a network tunnel, not the definition of encryption.",
    why_ru: "Шифрование = перемешивание данных, для чтения нужен ключ расшифровки. VPN (B) — ловушка!"
  },
  {
    id: "p13", week: "Week 5", topic: "Blockchain", past: true,
    en: "Bitcoins are:",
    ru: "Биткоины:",
    options: [
      { id: "a", en: "Inflationary by design, as provided in a limited supply", ru: "Инфляционные по дизайну из-за ограниченного предложения" },
      { id: "b", en: "Based on a decentralized system", ru: "Основаны на децентрализованной системе" },
      { id: "c", en: "Unlimited in supply, as they only exist digitally", ru: "Неограничены по предложению" },
      { id: "d", en: "A cryptocurrency backed in gold by the UN", ru: "Обеспечены золотом ООН" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Bitcoin runs on a decentralized peer-to-peer network with a capped (non-inflationary) supply. Note option A contradicts itself ('limited supply' is deflationary/inflation-free, not inflationary!).",
    why_ru: "Bitcoin основан на децентрализованной P2P-сети и имеет ограниченный выпуск (не инфляционный — A противоречит само себе!)."
  },
  {
    id: "p14", week: "Week 9", topic: "Prototyping & Design", past: true,
    en: "In Design Thinking, within the Double Diamond design framework:",
    ru: "В Design Thinking в модели Double Diamond:",
    options: [
      { id: "a", en: "Convergence is the first stage, aligning stakeholders on the problem", ru: "Конвергенция — первый этап" },
      { id: "b", en: "Divergence occurs first to identify potential solutions to a problem", ru: "Дивергенция идёт первой, чтобы найти решения" },
      { id: "c", en: "Convergence occurs as both the first and third stage", ru: "Конвергенция — 1-й и 3-й этапы" },
      { id: "d", en: "Divergence is the first and third step, allowing stakeholders to explore different perspectives on the problem and possible solutions", ru: "Дивергенция — 1-й и 3-й шаги (сначала исследуем проблему, потом варианты решений)" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "1) Discover (Diverge problem) → 2) Define (Converge problem) → 3) Develop (Diverge solutions) → 4) Deliver (Converge solution). Trap B says 1st stage explores solutions—no, 1st explores the PROBLEM!",
    why_ru: "1-й и 3-й этапы — Дивергенция (сначала проблема, потом решения); 2-й и 4-й — Конвергенция. Ловушка B: 1-й этап про проблему, не про решения!"
  },

  // ==================== WEEK 2–3: ORG, BPM, CULTURE & EPC ====================
  {
    id: "q15", week: "Week 2", topic: "Org & Networks",
    en: "Which of the following is a CONTINGENCY factor (not a structural dimension) of an organization?",
    ru: "Что из перечисленного является ситуационным (contingency) фактором, а НЕ структурным измерением организации?",
    options: [
      { id: "a", en: "Formalization", ru: "Формализация" },
      { id: "b", en: "Centralization", ru: "Централизация" },
      { id: "c", en: "Environment", ru: "Внешняя среда (Environment)" },
      { id: "d", en: "Hierarchy of authority", ru: "Иерархия власти" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Environment, Size, Technology, Goals & Strategy, and Culture are contingency factors. Formalization, Centralization, Specialization, and Hierarchy are internal structural dimensions.",
    why_ru: "Environment (среда), размер, технологии, стратегия и культура — contingency-факторы. Остальные — внутренние структурные измерения."
  },
  {
    id: "q16", week: "Week 2", topic: "Org & Networks",
    en: "Which network topology has NO central hub and offers the highest fault tolerance against single-node failure?",
    ru: "Какая топология сети НЕ имеет центрального узла и даёт максимальную отказоустойчивость?",
    options: [
      { id: "a", en: "Centralized (Star) network", ru: "Централизованная (звезда)" },
      { id: "b", en: "Distributed (Mesh / P2P) network", ru: "Распределённая (Mesh / P2P) сеть" },
      { id: "c", en: "Strict hierarchical tree", ru: "Жёсткое иерархическое дерево" },
      { id: "d", en: "Single-hub pipeline", ru: "Одноузловой конвейер" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "In a distributed network, peers connect via multiple redundant paths with no central point of failure (though coordination/governance is harder).",
    why_ru: "Распределённая сеть не имеет единой точки отказа (single point of failure), в отличие от централизованной звезды."
  },
  {
    id: "q17", week: "Week 2", topic: "BPM & EPC",
    en: "According to Dumas et al. (2018), which statement about a business process is FALSE?",
    ru: "По Dumas et al. (2018), какое утверждение о бизнес-процессе НЕВЕРНО?",
    options: [
      { id: "a", en: "Events happen atomically and have zero duration", ru: "События происходят мгновенно и имеют нулевую длительность" },
      { id: "b", en: "A process customer can be an internal actor inside the same organization", ru: "Клиентом процесса может быть внутренний сотрудник организации" },
      { id: "c", en: "BPR is a broader discipline that encompasses the entire BPM lifecycle", ru: "BPR — более широкая дисциплина, включающая весь цикл BPM" },
      { id: "d", en: "Process implementation involves both organizational change management and process automation", ru: "Внедрение включает и управление изменениями, и автоматизацию" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "It's the opposite! BPR (radical redesign) is a SUBSET of BPM, not broader than BPM.",
    why_ru: "Наоборот! BPR — это лишь подмножество (часть) BPM, а не шире его."
  },
  {
    id: "q18", week: "Week 2", topic: "BPM & EPC",
    en: "In the BPM lifecycle (Dumas et al., 2018), what is the primary output of the Process Discovery phase?",
    ru: "В жизненном цикле BPM (Dumas et al., 2018) каков главный результат этапа Process Discovery?",
    options: [
      { id: "a", en: "An executable BPMS workflow", ru: "Исполняемый workflow в BPMS" },
      { id: "b", en: "An AS-IS process model", ru: "Модель процесса AS-IS («как есть»)" },
      { id: "c", en: "A TO-BE redesigned process model", ru: "Модель TO-BE («как будет»)" },
      { id: "d", en: "A live performance monitoring dashboard", ru: "Дашборд мониторинга" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Identify → process architecture; Discover → AS-IS model; Analyze → root causes/issues; Redesign → TO-BE model; Implement → executed workflow; Monitor → conformance/performance insights.",
    why_ru: "Discovery = моделирование текущего состояния (AS-IS). TO-BE создаётся на этапе Redesign."
  },
  {
    id: "q19", week: "Week 2", topic: "BPM & EPC",
    en: "According to the BPM_EPC_Handout, which technique directly helps REDUCE the temporal cycle time of a process?",
    ru: "По хендауту BPM_EPC, какой приём напрямую сокращает временной цикл (cycle time) процесса?",
    options: [
      { id: "a", en: "Converting parallel tasks into strictly sequential steps", ru: "Перевод параллельных задач в строго последовательные" },
      { id: "b", en: "Adding extra hierarchical sign-off copies", ru: "Добавление лишних бумажных согласований" },
      { id: "c", en: "Executing independent activities in parallel, reducing interruptions, and calibrating task durations", ru: "Выполнение независимых задач параллельно, сокращение прерываний и калибровка длительностей" },
      { id: "d", en: "Increasing the number of handovers between departments", ru: "Увеличение числа передач между отделами" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Privileging parallel activities over sequential ones (when independent), reordering steps, minimizing interruptions/waits, and calibrating durations cut cycle time.",
    why_ru: "Параллельное выполнение независимых задач, оптимизация последовательности и сокращение простоев напрямую уменьшают cycle time."
  },
  {
    id: "q20", week: "Week 2", topic: "BPM & EPC",
    en: "According to vom Brocke & Schmiedel (2011), how do 'Customer orientation' and 'Leanness' differ among the 7 BPM values?",
    ru: "По vom Brocke & Schmiedel (2011), в чём разница между ценностями Customer orientation и Leanness среди 7 ценностей BPM?",
    options: [
      { id: "a", en: "Customer orientation targets process effectiveness, while Leanness targets process efficiency", ru: "Customer orientation отвечает за результативность (effectiveness), а Leanness — за экономичность (efficiency)" },
      { id: "b", en: "Both refer exclusively to cutting software costs", ru: "Обе сводятся только к сокращению трат на ПО" },
      { id: "c", en: "Leanness targets fundamental radical innovation, while Customer orientation targets consistency", ru: "Leanness — про радикальные инновации, а Customer orientation — про стабильность" },
      { id: "d", en: "Neither is included among the 7 BPM values", ru: "Ни одна из них не входит в 7 ценностей BPM" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Exact distinction from vom Brocke & Schmiedel (2011): Customer orientation = effectiveness; Leanness = efficiency; Continuous improvement = incremental; Innovation = fundamental renewal.",
    why_ru: "Точное разделение из статьи 2011: Customer orientation = effectiveness (результативность), Leanness = efficiency (эффективность/бережливость)."
  },
  {
    id: "q21", week: "Week 2", topic: "BPM & EPC",
    en: "In vom Brocke & Schmiedel's (2011) BPM Culture Triad, a supportive BPM culture is:",
    ru: "В модели BPM Culture Triad (vom Brocke & Schmiedel, 2011) поддерживающая BPM-культура является:",
    options: [
      { id: "a", en: "Both necessary and sufficient on its own to guarantee BPM success", ru: "И необходимым, и достаточным условием успеха BPM" },
      { id: "b", en: "Irrelevant once an organization buys an ERP or BPMS tool", ru: "Неважной после покупки ERP или BPMS" },
      { id: "c", en: "A necessary, yet not sufficient, condition for BPM success", ru: "Необходимым, но НЕ достаточным условием успеха BPM" },
      { id: "d", en: "Comprised solely of visible IT structures without underlying values", ru: "Состоит только из видимых IT-структур без ценностей" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Verbatim from p. 10 of vom Brocke & Schmiedel (2011): BPM culture is 'a necessary, yet not sufficient means to obtain BPM success' (you also need strategy, governance, methods, IT, people).",
    why_ru: "Дословно со стр. 10: BPM-культура — необходимое, но не достаточное условие (нужны также стратегия, governance, методы, IT и люди)."
  },
  {
    id: "q22", week: "Week 3", topic: "BPM & EPC",
    en: "In an Event-driven Process Chain (EPC) diagram, which sequence is STRICTLY ILLEGAL?",
    ru: "В диаграмме EPC какая последовательность СТРОГО ЗАПРЕЩЕНА правилами синтаксиса?",
    options: [
      { id: "a", en: "Start Event → Function → End Event", ru: "Начальное событие → Функция → Конечное событие" },
      { id: "b", en: "Function → XOR split → two mutually exclusive Events", ru: "Функция → XOR-разветвление → два взаимоисключающих События" },
      { id: "c", en: "Event → AND split → two parallel Functions", ru: "Событие → AND-разветвление → две параллельные Функции" },
      { id: "d", en: "Event → XOR split → two alternative Functions", ru: "Событие → XOR-разветвление → две альтернативные Функции" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "Events are PASSIVE states and CANNOT make decisions! An XOR split or OR split MUST follow a Function, never an Event. Only an AND split can directly follow an Event.",
    why_ru: "ГЛАВНАЯ ОШИБКА EPC! Событие пассивно и не может принимать решения → после События ЗАПРЕЩЕНО ставить XOR-split или OR-split (только AND-split)!"
  },
  {
    id: "q23", week: "Week 3", topic: "BPM & EPC",
    en: "Which EPC connector is required when 'depending on setup, the club may need snacks, extra chairs, or both'?",
    ru: "Какой коннектор EPC нужен для фразы «в зависимости от формата клубу могут понадобиться снэки, доп. стулья или оба варианта»?",
    options: [
      { id: "a", en: "XOR split followed by XOR join", ru: "XOR-split + XOR-join" },
      { id: "b", en: "AND split followed by AND join", ru: "AND-split + AND-join" },
      { id: "c", en: "OR split (after a Function) followed by OR join", ru: "OR-split (после Функции) + OR-join" },
      { id: "d", en: "Two direct outgoing arrows from the preceding Event", ru: "Две прямые стрелки из предыдущего События" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "'A, B, or both' = inclusive OR (one, several, or all branches). Remember: put a Function ('Determine setup needs') before the OR split, and close it with an OR join!",
    why_ru: "«A, B или оба» = инклюзивное OR (1, несколько или все ветки). Перед OR-split ставится Функция, закрывается таким же OR-join."
  },
  {
    id: "q24", week: "Week 3", topic: "BPM & EPC",
    en: "In EPC notation, how should an Event and a Function be drawn and labeled?",
    ru: "В нотации EPC как правильно рисовать и подписывать Событие и Функцию?",
    options: [
      { id: "a", en: "Event = Rectangle (Verb + Object); Function = Hexagon (Object + Past Tense)", ru: "Событие = прямоугольник (глагол); Функция = шестиугольник (прошедшее время)" },
      { id: "b", en: "Event = Hexagon (Object + Past Tense, passive state); Function = Rounded Rectangle (Verb + Object, active task)", ru: "Событие = шестиугольник (Объект + прошедшее время, пассивное состояние); Функция = скруглённый прямоугольник (Глагол + объект, действие)" },
      { id: "c", en: "Both are drawn as circles and can connect directly to each other without alternation", ru: "Оба рисуются кружками без чередования" },
      { id: "d", en: "Events consume time and resources, whereas Functions do not", ru: "События тратят время и ресурсы, а Функции нет" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "BPM_EPC_Handout: Event = Hexagon, passive state, 0 time/resources, 'Object + past participle' (e.g., 'Room reserved'). Function = Rounded Rectangle, active work, consumes time/resources, 'Verb + object' (e.g., 'Reserve room').",
    why_ru: "Событие = шестиугольник (пассивное состояние, 0 времени, «Room reserved»); Функция = прямоугольник (активное действие, тратит время/ресурсы, «Reserve room»)."
  },

  // ==================== WEEK 4: AI, DELL'ACQUA, C&B, HANDA, DELLERMANN ====================
  {
    id: "q25", week: "Week 4", topic: "AI Papers",
    en: "In Dell'Acqua et al. (2026 — BCG field experiment with GPT-4), what happened on the task OUTSIDE the jagged technological frontier?",
    ru: "В исследовании Dell'Acqua et al. (2026 — эксперимент в BCG с GPT-4) что произошло с задачей ЗА границей возможностей ИИ?",
    options: [
      { id: "a", en: "Correctness dropped by ~19 percentage points, and the 'GPT + prompt overview' group actually had LOWER accuracy (60%) than 'GPT only' (70.6%)", ru: "Точность упала примерно на 19 п.п., причём группа с тренингом промптов показала ХУДШУЮ точность (60%), чем просто GPT (70.6%)" },
      { id: "b", en: "Prompt engineering training eliminated errors and raised accuracy above the control group", ru: "Тренинг по промптам убрал ошибки и превзошёл контрольную группу" },
      { id: "c", en: "Wrong AI-assisted recommendations were easily spotted because graders rated them less coherent", ru: "Ошибочные ответы с ИИ были легко заметны из-за низкой связности текста" },
      { id: "d", en: "Consultants refused to use GPT-4 outside the frontier", ru: "Консультанты отказались использовать GPT-4" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Outside the frontier: Control 84.5% → GPT-only 70.6% → GPT+overview 60.0%! Worse still, blind graders rated the WRONG AI answers as MORE coherent/persuasive (+18–25%)!",
    why_ru: "За границей: контроль 84.5%, GPT 70.6%, GPT+тренинг промптов 60%! И при этом даже ошибочные ответы с ИИ казались оценщикам более убедительными и связными!"
  },
  {
    id: "q26", week: "Week 4", topic: "AI Papers",
    en: "In Dell'Acqua et al. (2026), INSIDE the jagged technological frontier, how did AI affect top-half vs. bottom-half performers?",
    ru: "В Dell'Acqua et al. (2026) ВНУТРИ границы возможностей ИИ как ИИ повлиял на более сильных и более слабых консультантов?",
    options: [
      { id: "a", en: "Only top-half performers gained; bottom-half performers were harmed", ru: "Выросли только сильные; слабым стало хуже" },
      { id: "b", en: "Bottom-half performers gained, while top-half performers suffered a severe quality drop", ru: "Слабые выросли, а у сильных качество резко упало" },
      { id: "c", en: "Both groups improved meaningfully, with bottom-half performers gaining the most (skill equalizer)", ru: "Обе группы заметно улучшили результат, но слабая половина выросла сильнее всех (выравнивание)" },
      { id: "d", en: "Neither group improved in speed or quality", ru: "Ни одна группа не улучшилась" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Inside the frontier: +12.2% tasks, 25.1% faster, +32% quality; BOTH top-half and bottom-half consultants benefited significantly, with bottom-half improving the most.",
    why_ru: "Внутри границы в BCG выросли ОБЕ группы (и сильные, и слабые), но нижняя половина получила наибольший прирост."
  },
  {
    id: "q27", week: "Week 4", topic: "AI Papers",
    en: "According to Crowston & Bolici (2019 — Impacts of Machine Learning on Work), Machine Learning expands automation especially to tasks with:",
    ru: "По Crowston & Bolici (2019 — влияние ML на работу), машинное обучение расширяет автоматизацию прежде всего на задачи с:",
    options: [
      { id: "a", en: "Low analyzability and FEW exceptions", ru: "Низкой анализируемостью (сложно описать правилами if-then) и МАЛЫМ числом исключений" },
      { id: "b", en: "Low analyzability and MANY exceptions (highly non-routine)", ru: "Низкой анализируемостью и множеством исключений" },
      { id: "c", en: "Unstable, constantly shifting input-output rules", ru: "Нестабильными, постоянно меняющимися правилами" },
      { id: "d", en: "Zero training data available", ru: "Отсутствием обучающих данных" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Traditional rule-based software needs high analyzability + few exceptions. ML learns patterns from data, conquering LOW analyzability + FEW exceptions—but high exceptions & unstable tasks remain hard to automate!",
    why_ru: "Обычный код требует высокой анализируемости. ML умеет выучивать паттерны для НИЗКОЙ анализируемости при МАЛОМ числе исключений (при множестве исключений и нестабильности автоматизация всё ещё трудна)."
  },
  {
    id: "q28", week: "Week 4", topic: "AI Papers",
    en: "In Crowston & Bolici's (2019) 3 automated task patterns, which risk is specifically tied to Level 6 (Blended Decision Making) vs. Level 10 (Complete Automation)?",
    ru: "В 3 автоматических паттернах Crowston & Bolici (2019) какие риски связаны с Level 6 (Blended) и Level 10 (Complete Automation)?",
    options: [
      { id: "a", en: "Level 6 risks eroding the entry-level learning pipeline (AI takes easy cases juniors learn on); Level 10 carries the highest risk of automation surprises & peripheralization", ru: "Level 6 грозит разрушить обучение джуниоров (ИИ забирает простые кейсы); Level 10 несёт максимальный риск automation surprises и периферализации" },
      { id: "b", en: "Level 6 removes all human involvement completely; Level 10 keeps locus of control inside human hands", ru: "Level 6 полностью убирает людей; Level 10 оставляет контроль у человека" },
      { id: "c", en: "Level 10 eliminates all skill demands for human monitors", ru: "Level 10 полностью обнуляет требования к навыкам операторов" },
      { id: "d", en: "Level 2 (Digitization) is the highest level of AI automation", ru: "Level 2 (цифровизация) — высший уровень автоматизации ИИ" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "L3–4 = Decision Support (human in control); L6 = Blended (AI takes easy cases, defers exceptions → junior pipeline deskilling); L10 = Complete Automation → peripheralization (Adler: can deskill OR raise monitoring skill needs) & highest automation surprises!",
    why_ru: "L6 (Blended): ИИ забирает простые кейсы → джуны не на чем учиться. L10 (Complete): человек на периферии → максимальный риск automation surprises (внезапных сбоев, к которым оператор не готов)."
  },
  {
    id: "q29", week: "Week 4", topic: "AI Papers",
    en: "In Crowston & Bolici (2025 — Deskilling and Upskilling with AI), what empirically allowed experts to maintain their performance advantage across the 12 reviewed studies?",
    ru: "В Crowston & Bolici (2025 — Deskilling & Upskilling) что эмпирически позволило экспертам сохранить своё преимущество в 12 рассмотренных исследованиях?",
    options: [
      { id: "a", en: "Superior prompt engineering skills in every single study", ru: "Превосходные навыки промпт-инжиниринга в каждом исследовании" },
      { id: "b", en: "Using pre-formed, fixed prompts without editing outputs", ru: "Использование готовых фиксированных промптов без правок" },
      { id: "c", en: "Critically evaluating, verifying, and editing/integrating AI outputs (NOT prompting alone)", ru: "Критическая оценка, проверка и редактирование/интеграция вывода ИИ (а НЕ сам по себе промптинг!)" },
      { id: "d", en: "Giving experts a more accurate (though still imperfect) AI, which always prevented over-delegation", ru: "Более точный ИИ всегда защищал экспертов от чрезмерного делегирования" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "C&B (2025) highlight a striking finding: ZERO reviewed studies showed prompting skill gave experts an edge—output evaluation & integration preserved expert skill ('skill maintaining'). And in Dell'Acqua (2024), a MORE accurate (but imperfect) AI actually caused experienced recruiters to over-delegate and perform WORSE!",
    why_ru: "Ключевая находка Bolici (2025): НИ ОДНО из 12 исследований не показало преимущества экспертов за счёт промптинга — их преимущество держалось на оценке и редактировании вывода! А в D (Dell'Acqua 2024) более точный ИИ наоборот усыплял бдительность экспертов."
  },
  {
    id: "q30", week: "Week 4", topic: "AI Papers",
    en: "According to Handa et al. (2025 — Anthropic Economic Index), how are the 5 collaboration patterns divided between Augmentation (57%) and Automation (43%)?",
    ru: "По Handa et al. (2025 — индекс Anthropic на 4+ млн чатов Claude), как распределяются 5 паттернов между Аугментацией (57%) и Автоматизацией (43%)?",
    options: [
      { id: "a", en: "Augmentative = Task Iteration, Learning, Validation; Automative = Directive, Feedback Loop", ru: "Аугментация = Task Iteration, Learning, Validation; Автоматизация = Directive, Feedback Loop" },
      { id: "b", en: "Augmentative = Directive, Feedback Loop; Automative = Task Iteration, Learning, Validation", ru: "Аугментация = Directive, Feedback Loop; Автоматизация = остальное" },
      { id: "c", en: "Augmentative = Feedback Loop, Validation; Automative = Learning, Directive", ru: "Feedback Loop и Validation = аугментация" },
      { id: "d", en: "90% of Claude usage is pure Automation and only 10% is Augmentation", ru: "90% — автоматизация, 10% — аугментация" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "HUGE TRAP! 'Feedback Loop' (human merely relaying compiler/environment errors back to Claude while coding) is classified under AUTOMATIVE (43%), NOT Augmentative (57%)!",
    why_ru: "КРУТАЯ ЛОВУШКА! Feedback Loop (когда человек просто кидает ошибки компилятора обратно в Claude) отнесён к AUTOMATIVE (43%), а НЕ к аугментации (57%)!"
  },
  {
    id: "q31", week: "Week 4", topic: "AI Papers",
    en: "In Handa et al. (2025 — Anthropic Economic Index), AI usage across O*NET Job Zones (barriers to entry) PEAKS in:",
    ru: "В Handa et al. (2025) использование ИИ по уровням подготовки O*NET (Job Zones) достигает ПИКА в:",
    options: [
      { id: "a", en: "Job Zone 1 (minimal preparation / manual jobs)", ru: "Job Zone 1 (ручной труд без подготовки)" },
      { id: "b", en: "Job Zone 5 (extensive preparation / advanced doctoral & medical degrees)", ru: "Job Zone 5 (высшие учёные степени / врачи)" },
      { id: "c", en: "Job Zone 4 (considerable preparation / typically Bachelor's degree, e.g., software developers)", ru: "Job Zone 4 (значительная подготовка / бакалавриат, например разработчики ПО)" },
      { id: "d", en: "Usage is completely flat and identical across all 5 Job Zones", ru: "Распределение абсолютно равномерно по всем 5 зонам" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Job Zone 4 has a 1.50× representation ratio (54.45% of convs vs 36.33% baseline), then DROPS sharply in Job Zone 5 (0.58×) due to regulations, sensitive data, and physical tasks (e.g., physicians).",
    why_ru: "Пик приходится именно на Job Zone 4 (коэффициент 1.50×), а в Job Zone 5 резко падает (0.58×) из-за регуляций, приватности (медицина) и физических задач!"
  },
  {
    id: "q32", week: "Week 4", topic: "AI Papers",
    en: "According to Dellermann et al. (2019), how does Hybrid Intelligence differ from Collective Intelligence and standard Human-in-the-Loop ML?",
    ru: "По Dellermann et al. (2019), чем Hybrid Intelligence отличается от Collective Intelligence и обычного Human-in-the-Loop ML?",
    options: [
      { id: "a", en: "Hybrid Intelligence combines HETEROGENEOUS agents (humans + AI) to achieve superior results neither gets alone AND continuously learn from each other bidirectionally", ru: "Hybrid Intelligence объединяет РАЗНОРОДНЫХ агентов (человек + ИИ) для превосходного результата и двустороннего взаимного обучения" },
      { id: "b", en: "Hybrid Intelligence relies only on homogeneous crowds of humans (wisdom of crowds)", ru: "Только однородные толпы людей (это Collective Intelligence!)" },
      { id: "c", en: "Hybrid Intelligence aims to MAXIMIZE human trust in AI so users never question outputs", ru: "Цель — МАКСИМИЗИРОВАТЬ доверие к ИИ" },
      { id: "d", en: "Hybrid Intelligence requires all agents to always hold identical aligned goals", ru: "Требует, чтобы цели всех агентов всегда совпадали" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "3 traps avoided: (1) Collective = homogeneous, Hybrid = heterogeneous; (2) Trust should be CALIBRATED (balance trust & distrust), NOT maximized; (3) Goals need NOT always be aligned (e.g., adversarial game teaching).",
    why_ru: "3 ловушки сразу: Collective = однородные, Hybrid = разнородные; доверие нужно КАЛИБРОВАТЬ (а не максимизировать); цели агентов не обязаны совпадать."
  },
  {
    id: "q33", week: "Week 4", topic: "AI Handout",
    en: "In the AI Handout (Ch. 5), what does the 'Automation–Augmentation Paradox' state?",
    ru: "В AI Handout (гл. 5) в чём суть парадокса автоматизации и аугментации (Automation–Augmentation Paradox)?",
    options: [
      { id: "a", en: "Organizations must strictly choose either 100% automation or 100% augmentation forever", ru: "Нужно жёстко выбрать либо 100% автоматизацию, либо 100% аугментацию" },
      { id: "b", en: "Automation and augmentation are interdependent across TIME (sequential duality, e.g., concept drift) and SPACE (simultaneous duality within the same routine)", ru: "Они взаимозависимы во ВРЕМЕНИ (последовательная дуальность + concept drift) и в ПРОСТРАНСТВЕ (в одной и той же рутине)" },
      { id: "c", en: "Automation always eliminates the need for human oversight permanently", ru: "Автоматизация навсегда убирает необходимость контроля человеком" },
      { id: "d", en: "Augmentation is only useful for simple, repetitive manual tasks", ru: "Аугментация нужна только для простых рутинных задач" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Sequential duality: augmentation trains AI → automation → concept drift forces humans back to augment/retrain. Simultaneous duality: automating CV screening feeds directly into an AI-augmented human interview.",
    why_ru: "Последовательная дуальность (через обучение ИИ и возврат людей при concept drift) + одновременная дуальность (в одном процессе найма часть автоматизирована, часть аугментирована)."
  },
  {
    id: "q34", week: "Week 4", topic: "AI Handout",
    en: "In the AI Handout (Ch. 5), what is 'Phantom Accountability'?",
    ru: "В AI Handout что означает термин «Phantom Accountability» (фантомная ответственность)?",
    options: [
      { id: "a", en: "AI systems are legally fined instead of human employees", ru: "Юридические штрафы выписывают самому ИИ" },
      { id: "b", en: "Opaque 'black-box' AI makes the real decision, yet legal/organizational frameworks hold the human operator fully accountable for outcomes they cannot comprehend or reverse-engineer", ru: "Непрозрачный ИИ («чёрный ящик») фактически принимает решение, но полную ответственность несёт человек, который не может понять или проверить логику машины" },
      { id: "c", en: "Workers deliberately hide their tacit knowledge from colleagues", ru: "Сотрудники скрывают знания от коллег (это Knowledge Hiding!)" },
      { id: "d", en: "Auditing AI takes more effort than doing the task manually", ru: "Проверка ИИ тяжелее ручной работы (это Overhead Paradox!)" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Phantom accountability = mismatch between algorithmic decision power (black box) and human formal responsibility. Know the neighbors: C = knowledge hiding, D = overhead paradox.",
    why_ru: "Phantom accountability — разрыв между властью «чёрного ящика» и формальной ответственностью человека. C = knowledge hiding, D = overhead paradox."
  },
  {
    id: "q35", week: "Week 4", topic: "AI Handout",
    en: "When an experienced professional rejects highly accurate AI advice after seeing the algorithm make one minor mistake, this is called:",
    ru: "Когда опытный специалист отвергает очень точные советы ИИ после одной мелкой ошибки алгоритма, это называется:",
    options: [
      { id: "a", en: "Automation bias", ru: "Automation bias (слепое доверие)" },
      { id: "b", en: "Algorithm aversion", ru: "Algorithm aversion (неприязнь/недоверие к алгоритму)" },
      { id: "c", en: "Ghost work", ru: "Ghost work" },
      { id: "d", en: "Digital Taylorism", ru: "Digital Taylorism" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Trust calibration fails at two extremes: Automation Bias (blind over-reliance / complacency) vs. Algorithm Aversion (irrational under-reliance / rejecting accurate AI after a minor error).",
    why_ru: "Два полюса сбоя доверия: Automation Bias (слепо верит ошибкам ИИ) vs Algorithm Aversion (отвергает хороший ИИ после мелкой ошибки)."
  },
  {
    id: "q36", week: "Week 4", topic: "AI Handout",
    en: "What are the three gaps inside the 'Gulf of Envisioning' when humans prompt Generative AI?",
    ru: "Из каких трёх разрывов состоит «Gulf of Envisioning» при работе человека с генеративным ИИ?",
    options: [
      { id: "a", en: "Capability gap, instruction gap, and intentionality gap", ru: "Capability gap (что умеет), instruction gap (как сформулировать промпт) и intentionality gap (как предсказать/оценить вероятностный результат)" },
      { id: "b", en: "Hardware gap, network gap, and encryption gap", ru: "Железо, сеть и шифрование" },
      { id: "c", en: "Discover gap, define gap, and deliver gap", ru: "Этапы Double Diamond" },
      { id: "d", en: "Scale gap, scope gap, and price gap", ru: "Масштаб, охват и цена" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "AI Handout Sec. 5.5: Gulf of Envisioning = Capability gap (what AI can do) + Instruction gap (crafting prompts) + Intentionality gap (anticipating/evaluating probabilistic outputs).",
    why_ru: "Точно из AI Handout: Capability gap + Instruction gap + Intentionality gap."
  },
  {
    id: "q37", week: "Week 4", topic: "AI Basics",
    en: "Why do Large Language Models (LLMs) suffer from 'hallucinations'?",
    ru: "Почему большие языковые модели (LLM) склонны к «галлюцинациям»?",
    options: [
      { id: "a", en: "Because they operate via System 1 statistical next-token prediction rather than verified factual truth or strict logical deduction", ru: "Потому что они работают как Система 1 — вероятностно предсказывают следующие слова, а не проверяют факты" },
      { id: "b", en: "Because LLMs intentionally lie to hide data from competitors", ru: "Потому что намеренно лгут" },
      { id: "c", en: "Because LLMs have already reached Artificial Super Intelligence (ASI)", ru: "Потому что достигли ASI" },
      { id: "d", en: "Because they use blockchain Proof-of-Work consensus", ru: "Из-за Proof-of-Work" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Foundational LLMs predict fluent, statistically probable continuations (System 1), so they can output confident yet completely fabricated facts/citations.",
    why_ru: "LLM оптимизируют правдоподобие следующего токена (Система 1), а не истинность фактов — поэтому выдумки звучат максимально уверенно."
  },

  // ==================== WEEK 5: CRYPTO, BLOCKCHAIN & VARONE (2025) ====================
  {
    id: "q38", week: "Week 5", topic: "Blockchain",
    en: "According to Nakamoto (2008), what can an attacker who controls >50% of Bitcoin's CPU power actually do?",
    ru: "По Nakamoto (2008), что на самом деле МОЖЕТ сделать атакующий, захвативший >50% вычислительной мощности сети Bitcoin?",
    options: [
      { id: "a", en: "Create unlimited brand-new coins out of thin air", ru: "Напечатать бесконечное количество новых монет из воздуха" },
      { id: "b", en: "Steal bitcoins directly from other users' wallets without their private keys", ru: "Украсть монеты с чужих кошельков без приватных ключей" },
      { id: "c", en: "Only reverse / double-spend one of their OWN recent transactions (honest nodes still reject invalid transactions)", ru: "Только отменить / дважды потратить СВОЮ собственную недавнюю транзакцию (честные узлы всё равно отклонят невалидные блоки)" },
      { id: "d", en: "Decrypt SHA-256 hashes backward to reveal all private keys", ru: "Расшифровать SHA-256 в обратную сторону" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Nakamoto Sec. 11: Honest nodes NEVER accept invalid transactions (stealing others' coins or printing illegal coins). A >50% attacker can only reorganize recent blocks to reverse their OWN spend!",
    why_ru: "Важная ловушка из Nakamoto (раздел 11): честные узлы отклонят невалидные транзакции, поэтому даже с >50% CPU можно лишь отменить СВОЙ недавний платёж (double-spend)!"
  },
  {
    id: "q39", week: "Week 5", topic: "Blockchain",
    en: "In Nakamoto (2008), why does Proof-of-Work represent 'one-CPU-one-vote' instead of 'one-IP-address-one-vote'?",
    ru: "У Nakamoto (2008) почему Proof-of-Work использует принцип «один CPU — один голос» вместо «один IP — один голос»?",
    options: [
      { id: "a", en: "Because one attacker could easily allocate many IP addresses (Sybil attack) to subvert consensus", ru: "Потому что один злоумышленник легко получит много IP-адресов и захватит большинство" },
      { id: "b", en: "Because IP addresses did not exist in 2008", ru: "Потому что в 2008 не было IP-адресов" },
      { id: "c", en: "Because Proof-of-Work requires zero electricity", ru: "Потому что PoW не тратит электричество" },
      { id: "d", en: "Because Bitcoin is a private centralized bank ledger", ru: "Потому что Bitcoin — централизованный банк" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Nakamoto Sec. 4: One-IP-one-vote fails because anyone able to allocate many IPs could subvert majority decision. PoW ties voting power to scarce real-world CPU work.",
    why_ru: "IP-адреса дёшево подделать/набрать пачкой (Sybil-атака), а вычислительную мощность (CPU) — дорого."
  },
  {
    id: "q40", week: "Week 5", topic: "Blockchain",
    en: "In Zheng et al. (2018), what are the FOUR key characteristics of blockchain?",
    ru: "В обзоре Zheng et al. (2018) какие ЧЕТЫРЕ ключевые характеристики блокчейна выделены?",
    options: [
      { id: "a", en: "Centralisation, Volatility, Speed, Secrecy", ru: "Централизация, волатильность, скорость, секретность" },
      { id: "b", en: "Decentralisation, Persistency, Anonymity, Auditability", ru: "Децентрализация, персистентность (неизменяемость), анонимность и аудитируемость" },
      { id: "c", en: "Scalability, Trialability, Compatibility, Observability", ru: "Масштабируемость, проверяемость, совместимость, наблюдаемость" },
      { id: "d", en: "Human-centricity, Sustainability, Resiliency, Agility", ru: "Человекоцентричность, устойчивость, резильентность, гибкость" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Exact 4 traits from Zheng et al. (2018) Sec. 2.3: Decentralisation, Persistency, Anonymity (pseudonymous—not perfect privacy!), Auditability. (C mixes in Rogers; D is Industry 5.0!)",
    why_ru: "Точно по Zheng (2018): Decentralisation, Persistency, Anonymity, Auditability."
  },
  {
    id: "q41", week: "Week 5", topic: "Blockchain",
    en: "In Zheng et al. (2018), why is PoW's tolerated adversary computing power listed as LESS THAN 25% (instead of 51%)?",
    ru: "В таблице 2 статьи Zheng et al. (2018) почему порог атаки для PoW указан как МЕНЕЕ 25% мощности (а не 51%)?",
    options: [
      { id: "a", en: "Because of Selfish Mining (Eyal & Sirer, 2014), where withholding private blocks becomes profitable at ~25% hash power", ru: "Из-за Selfish Mining (Eyal & Sirer, 2014): скрытие блоков на приватной ветке становится выгодным уже с 25% мощности" },
      { id: "b", en: "Because Bitcoin only allows 4 computers on the network", ru: "Потому что в сети максимум 4 компьютера" },
      { id: "c", en: "Because PoW is a permissioned algorithm controlled by one bank", ru: "Потому что PoW контролирует один банк" },
      { id: "d", en: "Because Merkle trees delete 75% of all valid blocks", ru: "Потому что дерево Меркла удаляет 75% блоков" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Great detail from Zheng et al. Table 2 & Sec. 5.3: Selfish mining lets colluding miners earn unfair rewards starting around 25% computing power, attracting rational miners until they exceed 51%!",
    why_ru: "Тонкий факт из Zheng (2018): из-за атаки Selfish Mining (Eyal & Sirer) порог безопасности PoW падает до <25%!"
  },
  {
    id: "q42", week: "Week 5", topic: "Blockchain",
    en: "In Zheng et al. (2018), how does a CONSORTIUM blockchain differ from a PUBLIC blockchain?",
    ru: "По Zheng et al. (2018), чем консорциумный (Consortium) блокчейн отличается от публичного (Public)?",
    options: [
      { id: "a", en: "Consortium is permissioned, partially centralised, consensus is determined by a selected set of nodes, and efficiency is high (vs. permissionless, decentralised, low efficiency in Public)", ru: "Consortium — permissioned, частично централизован, консенсус у выбранной группы узлов, высокая эффективность (у Public — открытый, децентрализованный, низкая эффективность)" },
      { id: "b", en: "Consortium is fully controlled by a single organization (no other participants)", ru: "Контролируется ровно одной организацией (это Private!)" },
      { id: "c", en: "Public blockchain has much higher transaction throughput than Consortium", ru: "У Public намного выше скорость транзакций" },
      { id: "d", en: "Consortium blockchain is completely impossible to tamper with, while Public is easy to tamper with", ru: "Consortium невозможно подделать, а Public легко" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Table 1 (Zheng 2018): Public = all miners, permissionless, nearly impossible to tamper, low efficiency. Consortium = selected nodes, permissioned, partial centralization, high efficiency. Private = one organization.",
    why_ru: "Public = все майнеры, высокая неизменяемость, низкая скорость. Consortium = выбранная группа организаций, высокая скорость. Private = одна организация."
  },
  {
    id: "q43", week: "Week 5", topic: "AI Skills (Varone)",
    en: "In Varone, Bolici & Crowston (2025), what is the 'AI-Performance Leveling Effect (AI-PLE)'?",
    ru: "В статье преподавателей Varone, Bolici & Crowston (2025) что такое «AI-Performance Leveling Effect (AI-PLE)»?",
    options: [
      { id: "a", en: "AI enables novices to perform closer to expert levels via 'AI-added expertise', narrowing the performance gap (short-term gain) while reducing incentives to build real skills", ru: "ИИ даёт новичкам «добавленную экспертизу», приближая их результат к экспертам (краткосрочный выигрыш), но снижая стимул/практику для развития настоящих навыков" },
      { id: "b", en: "AI always widens the performance gap so only experts benefit", ru: "ИИ всегда увеличивает разрыв только в пользу экспертов" },
      { id: "c", en: "AI lowers expert performance down to zero while keeping novices unchanged", ru: "ИИ обнуляет результаты экспертов, не меняя новичков" },
      { id: "d", en: "AI guarantees equal salaries across all departments", ru: "ИИ гарантирует равные зарплаты" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Core thesis of Varone et al. (2025) — 'Short-Term Gain, Long-Term Pain?': AI-PLE lifts novices from P1 to P2, making performance look equal—masking long-term skill development failure!",
    why_ru: "Главная идея статьи Varone & Bolici (2025): AI-PLE быстро подтягивает новичков к уровню экспертов (Short-Term Gain), но маскирует риск провала развития базовых навыков (Long-Term Pain)!"
  },
  {
    id: "q44", week: "Week 5", topic: "AI Skills (Varone)",
    en: "In Varone, Bolici & Crowston (2025), which statement about 'AI Capability Loss' is CORRECT?",
    ru: "В Varone, Bolici & Crowston (2025) какое утверждение об «AI Capability Loss» (потере потенциала ИИ) ВЕРНО?",
    options: [
      { id: "a", en: "Only experts suffer from AI Capability Loss because they refuse to use AI", ru: "Только эксперты страдают от AI Capability Loss" },
      { id: "b", en: "Novices are MORE exposed to AI Capability Loss than experts because they lack domain knowledge, problem-decomposition prompting, and critical evaluation skills to capture AI's full potential", ru: "Новички БОЛЬШЕ подвержены AI Capability Loss, чем эксперты, так как им не хватает доменных знаний, умения разбивать промпты и критически оценивать ответы" },
      { id: "c", en: "AI Capability Loss means the AI's servers ran out of battery", ru: "Означает поломку серверов ИИ" },
      { id: "d", en: "Once a worker uses AI, AI Capability Loss automatically drops to zero", ru: "При использовании ИИ потери автоматически равны нулю" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Double twist in Varone et al. Fig. 4: Novices get the LARGEST leveling boost (AI-PLE), YET ALSO suffer the LARGEST AI Capability Loss (reaching P3 instead of ideal P2)!",
    why_ru: "Двойной поворот из Fig. 4 статьи Varone (2025): новички получают самый большой буст AI-PLE, но при этом теряют БОЛЬШЕ всего потенциала ИИ (P3 вместо идеального P2)!"
  },
  {
    id: "q45", week: "Week 5", topic: "AI Skills (Varone)",
    en: "According to Skill Acquisition Theory in Varone et al. (2025), why are NOVICES more vulnerable to skill decay/development failure than EXPERTS?",
    ru: "По теории освоения навыков в Varone et al. (2025), почему НОВИЧКИ намного уязвимее к потере/неразвитию навыков, чем ЭКСПЕРТЫ?",
    options: [
      { id: "a", en: "Novices hold fragile declarative knowledge ('knowledge THAT') and skip deliberate practice/proceduralization when AI substitutes basic tasks, whereas experts have overlearned procedural memory and tackle tasks above AI's frontier", ru: "У новичков хрупкие декларативные знания («знаю ЧТО»), а ИИ подменяет базовую практику (пропуск процедурализации); у экспертов навыки автоматизированы (overlearned) и задачи сложнее ИИ" },
      { id: "b", en: "Because novices have already automatized all procedural skills", ru: "Потому что новички уже автоматизировали все навыки" },
      { id: "c", en: "Because experts only possess declarative knowledge", ru: "Потому что у экспертов только декларативные знания" },
      { id: "d", en: "Because AI cannot substitute low-complexity tasks", ru: "Потому что ИИ не умеет делать простые задачи" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "3 stages: Declarative (fragile) → Proceduralization (via deliberate practice) → Automatization/Overlearning (decay-resistant). AI substitutes low-complexity novice tasks (Human Substitution Area), causing the Augmentation–Deskilling Paradox (ADP).",
    why_ru: "Новички застревают на хрупком декларативном уровне (ИИ делает за них базовые задачи в Human Substitution Area → нет deliberate practice!), а у экспертов навыки закреплены через overlearning."
  },
  {
    id: "q46", week: "Week 5", topic: "AI Skills (Varone)",
    en: "In Dreyfus's (2004) 5 stages of expertise (cited in Varone et al., 2025), at which stage does EMOTIONAL INVOLVEMENT (feeling responsible for success/failure) first become crucial for growth?",
    ru: "В 5 стадиях мастерства Dreyfus (2004, цит. в Varone et al., 2025) на какой стадии впервые появляется ЭМОЦИОНАЛЬНАЯ ВОВЛЕЧЁННОСТЬ и ответственность за результат?",
    options: [
      { id: "a", en: "Novice", ru: "Novice (Новичок)" },
      { id: "b", en: "Advanced Beginner", ru: "Advanced Beginner (Продвинутый новичок)" },
      { id: "c", en: "Competent", ru: "Competent (Компетентный)" },
      { id: "d", en: "Expert (only at the final stage)", ru: "Только на финальной стадии Expert" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Novice & Advanced Beginner = detached, rule-based. Competent (Stage 3) = selects plans/perspectives, feels responsible → elation on success & remorse on failure. Proficient (4) = sees intuitively, deliberates action. Expert (5) = intuitive what AND how.",
    why_ru: "1–2 (Novice/Adv. Beginner) — отстранённо по правилам; 3 (Competent) — впервые план, ответственность и эмоции! 4 (Proficient) — интуитивно видит, но обдумывает действие; 5 (Expert) — интуитивно и «что», и «как»."
  },

  // ==================== WEEK 6: BUSINESS MODELS, INDUSTRY 5.0 & ROGERS ====================
  {
    id: "q47", week: "Week 6", topic: "Business Models",
    en: "According to Stabell & Fjeldstad (1998), what is the main interactivity logic and key value driver of a VALUE SHOP?",
    ru: "По Stabell & Fjeldstad (1998), какая логика взаимодействия и главный драйвер ценности у VALUE SHOP?",
    options: [
      { id: "a", en: "Sequential interactivity; key driver = economies of scale", ru: "Последовательная; драйвер = эффект масштаба (это Value Chain!)" },
      { id: "b", en: "Cyclical, spiralling interactivity; key value driver = Reputation", ru: "Циклическая/спиральная логика; главный драйвер ценности = Репутация" },
      { id: "c", en: "Simultaneous, parallel interactivity; key driver = network capacity utilization", ru: "Одновременная/параллельная; драйвер = загрузка сети (это Value Network!)" },
      { id: "d", en: "Random interactivity with no customer interaction", ru: "Случайная без контакта с клиентом" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Table 1 of Stabell & Fjeldstad (1998): Chain = Sequential (scale/capacity); Shop = Cyclical/spiralling (Reputation); Network = Simultaneous/parallel (scale & capacity utilization).",
    why_ru: "Таблица 1 Stabell & Fjeldstad: Chain = последовательно (масштаб); Shop = циклично/спирально (Репутация); Network = параллельно (масштаб + загрузка сети)."
  },
  {
    id: "q48", week: "Week 6", topic: "Business Models",
    en: "In Fjeldstad & Snow (2018), what are the TWO discourses in business model research and what role does 'value configuration' play?",
    ru: "В Fjeldstad & Snow (2018) какие ДВА направления (discourses) выделены в исследованиях бизнес-моделей и какую роль играет value configuration?",
    options: [
      { id: "a", en: "Operational (how the firm creates/appropriates value) and Dynamic (how it modifies the BM over time); value configuration is a contingency variable linking BM to organization design", ru: "Операционное (создание/присвоение ценности) и Динамическое (адаптация БМ со временем); value configuration — contingency-переменная, связывающая БМ и дизайн организации" },
      { id: "b", en: "Hardware and Software; value configuration is irrelevant to organization design", ru: "Железо и софт; конфигурация не влияет на дизайн" },
      { id: "c", en: "Inbound and Outbound logistics only", ru: "Только входящая и исходящая логистика" },
      { id: "d", en: "Public and Private blockchains", ru: "Публичные и приватные блокчейны" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Exact 3 contributions of Fjeldstad & Snow (2018): 5 BM elements (Drucker) + Operational vs. Dynamic discourses (Drucker/Forrester) + Value configuration as a contingency variable shaping BM & organization design.",
    why_ru: "Точно по Fjeldstad & Snow (2018): 5 элементов БМ (Друкер), 2 дискурса (Операционный и Динамический) и Value Configuration как contingency-фактор для дизайна организации."
  },
  {
    id: "q49", week: "Week 6", topic: "Business Models",
    en: "In Osterwalder & Pigneur's Business Model Canvas (9 building blocks), which set of blocks belongs strictly to the LEFT (efficiency/infrastructure) side?",
    ru: "В Business Model Canvas (9 блоков Osterwalder & Pigneur) какие блоки относятся строго к ЛЕВОЙ (инфраструктурной / efficiency) стороне?",
    options: [
      { id: "a", en: "Customer Segments, Channels, Customer Relationships, Revenue Streams", ru: "Сегменты, Каналы, Отношения, Доходы (это правая сторона!)" },
      { id: "b", en: "Key Partnerships, Key Activities, Key Resources, Cost Structure", ru: "Ключевые партнёры, Ключевые активности, Ключевые ресурсы, Структура издержек" },
      { id: "c", en: "Value Propositions, Revenue Streams, Channels, Cost Structure", ru: "ЦП, Доходы, Каналы, Издержки" },
      { id: "d", en: "Only Value Propositions and Customer Segments", ru: "Только ЦП и Сегменты" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Left side (Efficiency / Logic) = KP, KA, KR, C$. Right side (Value / Emotion) = VP, CR, CH, CS, R$.",
    why_ru: "Левая часть BMC (эффективность/инфраструктура) = Партнёры, Активности, Ресурсы, Издержки. Правая = Ценность и Клиенты."
  },
  {
    id: "q50", week: "Week 6", topic: "Industry 5.0",
    en: "According to Leng et al. (2022), what are the THREE leading characteristics (core values) of Industry 5.0?",
    ru: "По Leng et al. (2022), какие ТРИ ведущие характеристики (ценности) определяют Индустрию 5.0?",
    options: [
      { id: "a", en: "Full automation, zero human workers, and maximum short-term profit", ru: "Полная автоматизация, ноль людей, максимум прибыли" },
      { id: "b", en: "Human-centricity, Sustainability, and Resiliency", ru: "Человекоцентричность (Human-centricity), Устойчивость (Sustainability) и Резильентность (Resiliency)" },
      { id: "c", en: "Decentralisation, Anonymity, and Auditability", ru: "Децентрализация, анонимность, аудитируемость (это блокчейн!)" },
      { id: "d", en: "Trialability, Observability, and Complexity", ru: "Свойства Роджерса" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Leng et al. (2022): Industry 5.0 is a value-driven evolution (not replacement!) of Industry 4.0 centered on Human-centricity, Sustainability (balanced economy/environment/society), and Resiliency.",
    why_ru: "3 опоры Индустрии 5.0: Human-centricity + Sustainability + Resiliency. И 5.0 — эволюция, а НЕ отмена Индустрии 4.0!"
  },
  {
    id: "q51", week: "Week 6", topic: "Diffusion (Rogers)",
    en: "Among Rogers's (1983) 5 perceived attributes of innovations, which ONE is NEGATIVELY related to the rate of adoption?",
    ru: "Среди 5 свойств инновации по Rogers (1983) какое ОДНО имеет ОТРИЦАТЕЛЬНУЮ связь со скоростью принятия (замедляет диффузию)?",
    options: [
      { id: "a", en: "Relative advantage", ru: "Относительное преимущество" },
      { id: "b", en: "Compatibility", ru: "Совместимость" },
      { id: "c", en: "Complexity", ru: "Сложность (Complexity)" },
      { id: "d", en: "Trialability", ru: "Возможность попробовать (Trialability)" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Higher Relative advantage, Compatibility, Trialability, and Observability SPEED UP adoption; higher Complexity SLOWS IT DOWN!",
    why_ru: "Чем выше Complexity (сложность понимания и использования), тем МЕДЛЕННЕЕ диффузия. Остальные 4 свойства ускоряют её."
  },
  {
    id: "q52", week: "Week 6", topic: "Diffusion (Rogers)",
    en: "In Rogers (1983), why is some degree of HETEROPHILY necessary for innovation diffusion?",
    ru: "По Rogers (1983), почему некоторая степень ГЕТЕРОФИЛИИ необходима для диффузии инноваций?",
    options: [
      { id: "a", en: "Because if two people are 100% identical in what they know (pure homophily), neither has any new idea to share with the other", ru: "Потому что если двое абсолютно одинаковы во всём (100% гомофилия), им нечем новым обменяться" },
      { id: "b", en: "Because people who are completely different always communicate effortlessly without barriers", ru: "Потому что полностью разные люди общаются без барьеров (неверно — наоборот труднее!)" },
      { id: "c", en: "Because heterophily means everyone legally must adopt", ru: "Означает юридическую обязанность" },
      { id: "d", en: "Rogers argues heterophily must be completely eliminated for diffusion", ru: "Rogers считает, что гетерофилию нужно полностью убрать" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Rogers's paradox: Homophily makes communication smoother (risk: echo chambers), but some innovation-related heterophily MUST exist for new information to flow across groups (strength of weak ties).",
    why_ru: "Парадокс Роджерса: похожие люди (гомофилия) легче общаются, но без доли отличий (гетерофилии) новая идея просто не попадёт в группу!"
  },
  {
    id: "q53", week: "Week 6", topic: "Diffusion (Rogers)",
    en: "In Rogers's (1983) theory, which statement about Opinion Leaders vs. Innovators is TRUE?",
    ru: "В теории Rogers (1983) какое утверждение об Opinion Leaders vs Innovators ВЕРНО?",
    options: [
      { id: "a", en: "Opinion leaders and innovators are always the exact same people", ru: "Opinion leaders и innovators — всегда одни и те же люди" },
      { id: "b", en: "Opinion leadership requires a formal legal title in the organizational hierarchy", ru: "Opinion leadership требует официальной должности" },
      { id: "c", en: "Opinion leaders always push for radical change regardless of system norms", ru: "Всегда толкают радикальные перемены вопреки нормам" },
      { id: "d", en: "Opinion leadership is INFORMAL influence earned via competence and conformity to system norms (whereas innovators are often seen as deviants with lower credibility)", ru: "Opinion leadership — это НЕФОРМАЛЬНОЕ влияние, опирающееся на нормы системы (а innovators часто воспринимаются как чудаки/девианты)" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "Subtle Rogers Ch. 1 point: Opinion leaders are informal, cosmopolite, higher status, innovative WITHIN norms—rarely extreme innovators! And if system norms are traditional, opinion leaders can actually oppose change.",
    why_ru: "Тонкий момент у Роджерса: opinion leaders — это НЕформальные лидеры внутри норм системы (и редко крайние innovators!)."
  },
  {
    id: "q54", week: "Week 6", topic: "Diffusion (Rogers)",
    en: "In Rogers (1983), what is the correct order of the 5 stages of the Innovation-Decision Process?",
    ru: "По Rogers (1983), каков правильный порядок 5 стадий процесса принятия решения об инновации?",
    options: [
      { id: "a", en: "Decision → Knowledge → Implementation → Persuasion → Confirmation", ru: "Решение → Знание → Внедрение → Убеждение → Подтверждение" },
      { id: "b", en: "Knowledge → Persuasion → Decision → Implementation → Confirmation", ru: "Knowledge → Persuasion → Decision → Implementation → Confirmation" },
      { id: "c", en: "Innovators → Early Adopters → Early Majority → Late Majority → Laggards", ru: "Это категории adopters, а не стадии решения!" },
      { id: "d", en: "Awareness → Purchase → Delivery → After-sales → Retention", ru: "Это фазы каналов из BMC!" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "1) Knowledge (mass media best) → 2) Persuasion (interpersonal near-peers best) → 3) Decision (adopt/reject) → 4) Implementation (re-invention happens here) → 5) Confirmation (may reverse/discontinue).",
    why_ru: "Knowledge → Persuasion → Decision → Implementation (тут re-invention) → Confirmation (тут возможен отказ/discontinuance). C — это категории adopters!"
  },

  // ==================== WEEK 7: TAM & UTAUT ====================
  {
    id: "q55", week: "Week 7", topic: "TAM & UTAUT",
    en: "In Davis (1989 — TAM), what did regression analyses reveal about the relationship between PU, PEOU, and system usage?",
    ru: "В статье Davis (1989 — TAM) что показал регрессионный анализ о связи между PU, PEOU и использованием системы?",
    options: [
      { id: "a", en: "PEOU is a much stronger direct predictor of usage than PU", ru: "PEOU намного сильнее напрямую предсказывает использование, чем PU" },
      { id: "b", en: "PU has a significantly stronger link to usage than PEOU, and PEOU acts mainly as a causal antecedent to PU (PEOU → PU → Usage)", ru: "PU существенно сильнее связана с использованием, чем PEOU, а PEOU действует в основном как причина/предшественник PU" },
      { id: "c", en: "Neither PU nor PEOU correlated with actual usage", ru: "Ни PU, ни PEOU не коррелировали с использованием" },
      { id: "d", en: "Ease of learning was validated as a 3rd independent construct separate from PEOU", ru: "Ease of learning выделена как 3-й отдельный конструкт" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Davis (1989): PU (r=.63/.85) significantly beat PEOU (r=.45/.59). 'No amount of ease of use can compensate for a system that does not perform a useful function.' Ease of learning is a substratum of PEOU.",
    why_ru: "Ключевой вывод Davis: полезность (PU) намного важнее простоты (PEOU), а простота работает в основном через повышение воспринимаемой полезности!"
  },
  {
    id: "q56", week: "Week 7", topic: "TAM & UTAUT",
    en: "In UTAUT (Venkatesh et al., 2003), which core determinant directly predicts USE BEHAVIOR rather than Behavioral Intention?",
    ru: "В модели UTAUT (Venkatesh et al., 2003) какой из 4 ключевых факторов напрямую предсказывает USE BEHAVIOR, а НЕ Behavioral Intention?",
    options: [
      { id: "a", en: "Performance Expectancy (PE)", ru: "Performance Expectancy" },
      { id: "b", en: "Effort Expectancy (EE)", ru: "Effort Expectancy" },
      { id: "c", en: "Social Influence (SI)", ru: "Social Influence" },
      { id: "d", en: "Facilitating Conditions (FC)", ru: "Facilitating Conditions (организационная и тех. инфраструктура)" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "CLASSIC UTAUT TRAP! PE, EE, and SI drive Behavioral Intention; Facilitating Conditions (H4a) has NO significant direct effect on Behavioral Intention—it directly predicts USE BEHAVIOR (moderated by age & experience)!",
    why_ru: "КЛАССИЧЕСКАЯ ЛОВУШКА UTAUT! PE, EE и SI влияют на Intention, а Facilitating Conditions — НАПРЯМУЮ на Use Behavior (и НЕ на Intention)!"
  },
  {
    id: "q57", week: "Week 7", topic: "TAM & UTAUT",
    en: "In UTAUT (Venkatesh et al., 2003), which of the following constructs is included as a DIRECT determinant of Behavioral Intention?",
    ru: "В UTAUT (Venkatesh et al., 2003) какой из перечисленных конструктов является ПРЯМЫМ детерминантом Behavioral Intention?",
    options: [
      { id: "a", en: "Attitude Toward Using Technology", ru: "Attitude Toward Using Technology" },
      { id: "b", en: "Computer Self-Efficacy", ru: "Computer Self-Efficacy" },
      { id: "c", en: "Computer Anxiety", ru: "Computer Anxiety" },
      { id: "d", en: "Facilitating Conditions", ru: "Facilitating Conditions" },
      NONE_OPT
    ],
    correct: "e",
    why_en: "PURE EXAM TRAP = E! Venkatesh et al. explicitly tested and DROPPED Attitude, Self-Efficacy, and Anxiety as direct predictors of BI (H5a–c), and Facilitating Conditions predicts Use directly (H4a), NOT BI!",
    why_ru: "ЖЕСТОКАЯ ЛОВУШКА = E! В UTAUT Attitude, Self-Efficacy и Anxiety официально ИСКЛЮЧЕНЫ как прямые предикторы намерения, а FC влияет на Use, а не на Intention!"
  },
  {
    id: "q58", week: "Week 7", topic: "TAM & UTAUT",
    en: "In UTAUT (Venkatesh et al., 2003), the moderator 'Voluntariness of Use' moderates ONLY which relationship?",
    ru: "В UTAUT (Venkatesh et al., 2003) модератор «Добровольность использования» (Voluntariness) модерирует ТОЛЬКО какую связь?",
    options: [
      { id: "a", en: "Social Influence → Behavioral Intention (significant mainly in mandatory settings)", ru: "Social Influence → Behavioral Intention (работает в основном в обязательных/mandatory условиях)" },
      { id: "b", en: "Performance Expectancy → Behavioral Intention", ru: "Performance Expectancy → Behavioral Intention" },
      { id: "c", en: "Facilitating Conditions → Use Behavior", ru: "Facilitating Conditions → Use Behavior" },
      { id: "d", en: "Effort Expectancy → Use Behavior", ru: "Effort Expectancy → Use Behavior" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Moderator map: Age → all 4; Gender → PE, EE, SI; Experience → EE (↓), SI (↓), FC (↑); Voluntariness → ONLY Social Influence (compliance works in mandatory settings!).",
    why_ru: "Запомни карту модераторов UTAUT: Voluntariness влияет ТОЛЬКО на Social Influence (социальное давление напрямую работает в mandatory-среде)."
  },

  // ==================== WEEK 8: PLATFORMS & NETWORK EFFECTS ====================
  {
    id: "q59", week: "Week 8", topic: "Platforms",
    en: "According to Van Alstyne, Parker & Choudary (2016), what are the THREE strategic shifts when moving from a Pipeline to a Platform?",
    ru: "По Van Alstyne, Parker & Choudary (2016), какие ТРИ стратегических сдвига происходят при переходе от Pipeline к Platform?",
    options: [
      { id: "a", en: "Resource control → Resource orchestration; Internal optimization → External interaction; Customer value → Ecosystem value", ru: "Контроль ресурсов → Оркестрация ресурсов; Внутренняя оптимизация → Внешнее взаимодействие; Ценность клиента → Ценность экосистемы" },
      { id: "b", en: "External interaction → Internal silos; Ecosystem value → Single product margin; Openness → Total secrecy", ru: "Внешнее → внутренние силосы; секретность" },
      { id: "c", en: "Demand economies → Supply economies; Platforms → Pipelines; Decentralization → Bureaucracy", ru: "Спрос → предложение; платформы → конвейеры" },
      { id: "d", en: "Hardware → Software → Blockchain", ru: "Железо → софт → блокчейн" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Exact 3 shifts from the HBR article: (1) Resource control → Resource orchestration, (2) Internal optimization → External interaction ('networks invert the firm'), (3) Customer value → Ecosystem value.",
    why_ru: "Дословно 3 сдвига из HBR (Van Alstyne 2016): оркестрация ресурсов, внешние взаимодействия («инверсия фирмы») и ценность экосистемы."
  },
  {
    id: "q60", week: "Week 8", topic: "Platforms",
    en: "What economic force is the primary engine of digital platforms (as opposed to industrial-era pipeline giants)?",
    ru: "Какая экономическая сила является главным двигателем цифровых платформ (в отличие от индустриальных конвейеров)?",
    options: [
      { id: "a", en: "Supply-side economies of scale (building bigger factories)", ru: "Эффект масштаба со стороны предложения (supply-side)" },
      { id: "b", en: "Demand-side economies of scale (network effects)", ru: "Эффект масштаба со стороны спроса — сетевые эффекты (demand-side economies of scale)" },
      { id: "c", en: "Strict vertical ownership of all physical inventory", ru: "Владение всеми физическими активами" },
      { id: "d", en: "Eliminating all third-party producers", ru: "Исключение всех сторонних производителей" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "Industrial pipelines = supply-side economies of scale (lower average cost). Platforms = demand-side economies of scale / network effects (higher average value per transaction as participants grow!).",
    why_ru: "Конвейеры (Pipelines) = supply-side (дешевле себестоимость). Платформы = demand-side economies of scale / network effects (больше участников → выше ценность для каждого!)."
  },
  {
    id: "q61", week: "Week 8", topic: "Platforms",
    en: "In Parker et al. (2016 — Platform Revolution), what are the THREE elements that define a platform's Core Interaction?",
    ru: "В Parker et al. (2016) какие ТРИ элемента определяют ключевое взаимодействие платформы (Core Interaction)?",
    options: [
      { id: "a", en: "Participants, Value Unit (most crucial), and Filter", ru: "Участники (Participants), Единица ценности (Value Unit — главная) и Фильтр (Filter)" },
      { id: "b", en: "Inbound logistics, Operations, and Outbound logistics", ru: "Логистика и операции (это Value Chain!)" },
      { id: "c", en: "Events, Functions, and Connectors", ru: "События, Функции, Коннекторы (это EPC!)" },
      { id: "d", en: "Miners, Nonces, and Timestamps", ru: "Майнеры, nonce, таймстемпы (это Bitcoin!)" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Parker Ch. 3: Core interaction = Participants + Value Unit + Filter. To make it happen, platforms perform 3 functions: Pull, Facilitate, and Match.",
    why_ru: "Core Interaction = Participants + Value Unit + Filter. А 3 функции платформы для него = Pull, Facilitate, Match."
  },
  {
    id: "q62", week: "Week 8", topic: "Platforms",
    en: "Why did Chatroulette abruptly collapse despite explosive initial user growth (Van Alstyne et al., 2016)?",
    ru: "Почему платформа Chatroulette резко рухнула несмотря на взрывной рост пользователей (Van Alstyne et al., 2016)?",
    options: [
      { id: "a", en: "It had zero access rules and no curation, causing severe NEGATIVE network effects ('noise' and misbehavior) that drove users away", ru: "У неё не было правил доступа и модерации/курирования, что вызвало мощные НЕГАТИВНЫЕ сетевые эффекты («шум» и плохое поведение) и отток пользователей" },
      { id: "b", en: "It charged $500 per month from day one", ru: "Брала $500 в месяц с первого дня" },
      { id: "c", en: "Its curation rules were too strict and closed", ru: "Правила модерации были слишком жёсткими" },
      { id: "d", en: "It refused to run on TCP/IP", ru: "Не работала на TCP/IP" },
      NONE_OPT
    ],
    correct: "a",
    why_en: "Unfettered openness creates noise/misbehavior (negative network effects). Quality curation & governance (filters, ratings, rules) are essential to protect match quality.",
    why_ru: "Полная открытость без курирования (curation) порождает «шум» и негативные сетевые эффекты — лечится фильтрами, рейтингами и governance."
  },
  {
    id: "q63", week: "Week 8", topic: "Platforms",
    en: "Which statement about Pipeline vs. Platform firms (Van Alstyne et al., 2016) is CORRECT?",
    ru: "Какое утверждение о Pipeline и Platform фирмах (Van Alstyne et al., 2016) ВЕРНО?",
    options: [
      { id: "a", en: "A company must strictly be EITHER a pipeline OR a platform—never both", ru: "Компания может быть строго либо конвейером, либо платформой — никогда вместе" },
      { id: "b", en: "On platforms, external participants are always 'depletive' (extracting value), just like in Porter's Five Forces", ru: "Внешние участники всегда только отбирают ценность (depletive)" },
      { id: "c", en: "A firm can be BOTH a pipeline and a platform (e.g., Apple sells iPhone hardware + runs the App Store), and external participants can be 'accretive' (value-adding)", ru: "Фирма может совмещать pipeline и platform (пример: Apple — iPhone + App Store), а внешние участники могут быть accretive (добавлять ценность)" },
      { id: "d", en: "Platforms should always maximize interaction volume first, even if interaction value is low", ru: "Сначала всегда нужно гнаться за объёмом, даже при низкой ценности" },
      NONE_OPT
    ],
    correct: "c",
    why_en: "Apple combines pipeline (hardware) + platform (App Store). External forces can be accretive (adding value) OR depletive (e.g., Zynga/Netflix). Always ensure interaction VALUE before chasing volume!",
    why_ru: "Apple — идеальный гибрид (железо = pipeline, App Store = platform). Внешние силы могут добавлять ценность (accretive). Сначала качество core interaction, потом объём!"
  },

  // ==================== WEEK 9–11: PROTOTYPING, MVP & ALIGNMENT ====================
  {
    id: "q64", week: "Week 9", topic: "Prototyping & Design",
    en: "In the Lean Startup approach (Eric Ries), an MVP (Minimum Viable Product) is:",
    ru: "В подходе Lean Startup (Eric Ries) MVP (минимально жизнеспособный продукт) — это:",
    options: [
      { id: "a", en: "Just a paper sketch never shown to customers", ru: "Просто бумажный эскиз без показа клиентам" },
      { id: "b", en: "A tool to ask competitors what they think of your product idea", ru: "Инструмент, чтобы спросить мнение конкурентов" },
      { id: "c", en: "A fully functional final product released only after a huge initial investment", ru: "Полностью готовый продукт после огромных инвестиций" },
      { id: "d", en: "A version of a new product that allows a team to collect the maximum amount of validated learning about customers with the least effort", ru: "Версия продукта, позволяющая получить максимум подтверждённого знания (validated learning) о клиентах с минимумом усилий" },
      NONE_OPT
    ],
    correct: "d",
    why_en: "Exact Eric Ries definition! Watch out on the real exam: if ALL options a–d say 'sketch' / 'competitors' / 'fully functional', then pick E (None of the other answers)!",
    why_ru: "Точное определение Eric Ries! На реальном экзамене следи в оба: если правильной формулировки нет среди A–D — выбирай E (None of the other answers)!"
  },
  {
    id: "q65", week: "Week 9", topic: "Prototyping & Design",
    en: "What is the main managerial lesson of early prototyping exercises (Week 9 managerial game / Marshmallow Challenge)?",
    ru: "Каков главный управленческий урок упражнений на раннее прототипирование (деловая игра 9-й недели / Marshmallow Challenge)?",
    options: [
      { id: "a", en: "Spend 95% of scarce time planning one 'perfect' blueprint and test only at the very end", ru: "Потратить 95% времени на идеальный план и проверить только в конце" },
      { id: "b", en: "Late failures are exponentially more costly; rapid, cheap early prototyping exposes hidden assumptions and reduces failure cost under scarce time/resources", ru: "Поздние ошибки обходятся экспоненциально дороже; быстрое дешёвое прототипирование с самого начала выявляет скрытые риски и снижает цену провала" },
      { id: "c", en: "Scarce time and physical constraints make group communication unnecessary", ru: "При дефиците времени коммуникация в команде не нужна" },
      { id: "d", en: "Prototyping only works for software, never for business models or physical products", ru: "Прототипирование работает только для софта" },
      NONE_OPT
    ],
    correct: "b",
    why_en: "The cost of fixing a flawed assumption rises steeply over time. Testing early with cheap prototypes (Build–Measure–Learn) beats late big-bang testing.",
    why_ru: "Цена ошибки на поздней стадии огромна. Ранние дешёвые прототипы быстро вскрывают ложные допущения и экономят ограниченные ресурсы и время."
  },
  // ==================== EXTRA 'E = NONE' EXAM TRAP DRILLS ====================
  {
    id: "q66", week: "Week 9", topic: "Prototyping & Design",
    en: "In the Lean Startup approach (Exam Trap Version), an MVP:",
    ru: "В Lean Startup (версия-ловушка с реального бланка CFU6) MVP:",
    options: [
      { id: "a", en: "Is just a paper prototype sketch of the future product", ru: "Просто бумажный эскиз будущего продукта" },
      { id: "b", en: "Is used to ask competitors what they think of your product idea", ru: "Нужен, чтобы спросить конкурентов их мнение" },
      { id: "c", en: "Exposes a fully functional finished product to customers", ru: "Показывает клиентам полностью готовый продукт" },
      { id: "d", en: "Is ready only after a huge initial financial investment", ru: "Готов только после огромных вложений" },
      NONE_OPT
    ],
    correct: "e",
    why_en: "REAL EXAM TRAP = E! None of a–d matches Eric Ries's true definition ('maximum validated learning about customers with the least effort'). Always check every word before clicking!",
    why_ru: "РЕАЛЬНАЯ ЛОВУШКА ЭКЗАМЕНА = E! Ни один из вариантов A–D не даёт настоящего определения Eric Ries ('validated learning + least effort')!"
  },
  {
    id: "q67", week: "Week 5", topic: "AI Skills (Varone)",
    en: "According to Varone, Bolici & Crowston (2025), which group is LEAST exposed to AI-driven skill development failure and AI Capability Loss?",
    ru: "По Varone, Bolici & Crowston (2025), какая группа НАИМЕНЕЕ подвержена риску провала развития навыков и AI Capability Loss?",
    options: [
      { id: "a", en: "Novices who rely on AI for all routine tasks without deliberate practice", ru: "Новички, делегирующие рутину ИИ без практики" },
      { id: "b", en: "Beginners who possess only fragile declarative knowledge", ru: "Новички только с декларативными знаниями" },
      { id: "c", en: "Workers whose tasks lie entirely inside the Human Substitution Area (AI > Human)", ru: "Работники в зоне полного замещения (AI > Human)" },
      { id: "d", en: "Users with zero prompting or critical evaluation skills", ru: "Пользователи без навыков промптинга и оценки" },
      NONE_OPT
    ],
    correct: "e",
    why_en: "TRAP = E! All four options describe NOVICES (the MOST exposed group!). EXPERTS—working in the Human Augmentation Area with overlearned procedural skills—are the least exposed!",
    why_ru: "ЛОВУШКА = E! Все 4 варианта описывают новичков (самую уязвимую группу!). Наименее уязвимы ЭКСПЕРТЫ в зоне Human Augmentation Area!"
  },
  {
    id: "q68", week: "Week 3", topic: "BPM & EPC",
    en: "In strict EPC syntax (BPM_EPC_Handout), which statement is CORRECT?",
    ru: "По строгим правилам EPC (BPM_EPC_Handout), какое утверждение ВЕРНО?",
    options: [
      { id: "a", en: "An EPC diagram may begin and end with a Function whenever convenient", ru: "EPC может начинаться и заканчиваться Функцией" },
      { id: "b", en: "Two Functions may connect directly to each other without an Event between them", ru: "Две Функции могут идти подряд без События" },
      { id: "c", en: "An Event may directly trigger an XOR split to decide between two Functions", ru: "Событие может напрямую запускать XOR-разветвление" },
      { id: "d", en: "An XOR split can be closed by an AND join as long as all arrows merge", ru: "XOR-split можно закрывать AND-join" },
      NONE_OPT
    ],
    correct: "e",
    why_en: "TRAP = E! Every single option A–D breaks one of the 5 ironclad EPC rules (must start/end with Event; strict Event–Function alternation; Events cannot decide XOR/OR; balanced connectors)!",
    why_ru: "ЛОВУШКА = E! Все 4 варианта нарушают базовые правила EPC (начало/конец = Событие; чередование; Событие не решает XOR; парность коннекторов)!"
  },
  {
    id: "q69", week: "Week 4", topic: "AI Papers",
    en: "According to Handa et al. (2025 — Anthropic Economic Index), which statement is TRUE?",
    ru: "По Handa et al. (2025 — Anthropic Economic Index), какое утверждение ВЕРНО?",
    options: [
      { id: "a", en: "The dataset analyzes Enterprise and API corporate traffic exclusively", ru: "Данные включают только Enterprise и API трафик" },
      { id: "b", en: "Usage peaks in Job Zone 5 (medical doctors and PhD-level roles)", ru: "Пик использования в Job Zone 5 (врачи и PhD)" },
      { id: "c", en: "Feedback Loop (coding/debugging error relay) is classified as an Augmentative behavior", ru: "Feedback Loop отнесён к Augmentative" },
      { id: "d", en: "Validation is the largest single collaboration category in Claude conversations", ru: "Validation — самая крупная категория" },
      NONE_OPT
    ],
    correct: "e",
    why_en: "TRAP = E! All 4 are flipped facts: (a) Free & Pro ONLY (excludes API/Enterprise!), (b) peaks in Job Zone 4 (drops in Zone 5!), (c) Feedback Loop = AUTOMATIVE!, (d) Validation is the SMALLEST category!",
    why_ru: "ЛОВУШКА = E! Все 4 варианта перевёрнуты: (a) только Free & Pro (без API/Enterprise), (b) пик в Zone 4, (c) Feedback Loop = AUTOMATIVE, (d) Validation — САМАЯ маленькая категория!"
  },
  {
    id: "q70", week: "Week 6", topic: "Business Models",
    en: "In Stabell & Fjeldstad (1998) and Osterwalder & Pigneur, which statement is TRUE?",
    ru: "По Stabell & Fjeldstad (1998) и Osterwalder & Pigneur, какое утверждение ВЕРНО?",
    options: [
      { id: "a", en: "In a Value Network, bank depositors are 'suppliers' and borrowers are 'customers'", ru: "В Value Network вкладчики банка — поставщики, а заёмщики — клиенты" },
      { id: "b", en: "In the Business Model Canvas, 'own physical stores' are classified as a Direct channel", ru: "В BMC собственные магазины — прямой (Direct) канал" },
      { id: "c", en: "In a Value Chain, the primary interactivity logic is cyclical and spiralling", ru: "В Value Chain логика циклическая и спиральная" },
      { id: "d", en: "In the Business Model Canvas, volume-dependent pricing is classified as Dynamic Pricing", ru: "В BMC скидка за объём — это Dynamic Pricing" },
      NONE_OPT
    ],
    correct: "e",
    why_en: "TRAP = E! Every option flips a verified textbook fact: (a) BOTH depositors and borrowers are customers; (b) own stores = Owned + INDIRECT; (c) Chain = Sequential (Shop = cyclical); (d) volume-dependent = Fixed Menu Pricing!",
    why_ru: "ЛОВУШКА = E! Все 4 перевёрнуты: (a) и вкладчики, и заёмщики — клиенты; (b) свои магазины = Indirect; (c) Chain = последовательно; (d) объёмная цена = Fixed Pricing!"
  }
];

window.DI_OPEN = [
  {
    id: "o1",
    tag: "🔥 Past Exam Q15",
    week: "Week 8",
    q_en: "Explain the concept of Network Externalities (Network Effects) and discuss how they shape platform business models compared to traditional pipelines.",
    q_ru: "Объясните концепцию сетевых экстерналий (сетевых эффектов) и обсудите, как они формируют платформенные бизнес-модели по сравнению с традиционными конвейерами (pipelines).",
    keywords: ["Demand-side economies of scale", "Same-side vs. Cross-side (+/-)", "Pipeline vs. Platform", "Curation / Negative effects", "Value Network (Stabell & Fjeldstad)"],
    ans_en: `1. Definition: Network externalities (network effects) occur when the value of a product or service increases as more users adopt and participate in it. They represent demand-side economies of scale—unlike traditional pipelines, which rely on supply-side economies of scale (lowering unit production costs).

2. Four types on platforms (Parker et al., 2016): Two-sided platforms experience positive and negative same-side effects (e.g., WhatsApp users benefit from more users; too many competing sellers cause congestion) and positive and negative cross-side effects (e.g., more Uber drivers reduce wait times for riders, attracting more riders; excessive ads or bad behavior—like Chatroulette—drive users away).

3. Strategic impact (Van Alstyne et al., 2016): Because network effects create self-reinforcing winner-take-all loops, moving from pipeline to platform triggers three shifts: from resource control to resource orchestration, from internal optimization to external interaction ("networks invert the firm"), and from customer value to ecosystem value. To prevent negative network effects, platform owners must invest in quality curation and governance. This aligns with Stabell & Fjeldstad's (1998) Value Network model, where value comes from mediating relationships among customers.`,
    ans_ru: `1. Определение: Сетевые эффекты (экстерналии) — ценность продукта/платформы растёт с ростом числа пользователей. Это эффект масштаба со стороны спроса (demand-side), в отличие от конвейеров (pipelines), где работает эффект масштаба предложения (дешевле производство).
2. 4 типа (Parker 2016): односторонние (+/-: мессенджеры vs конкуренция продавцов) и перекрёстные (+/-: водители и пассажиры Uber vs спам/шум как в Chatroulette).
3. Влияние на стратегию (Van Alstyne 2016): 3 сдвига (оркестрация ресурсов, внешние взаимодействия / инверсия фирмы, ценность экосистемы) + необходимость курирования (curation) против негативных эффектов. Связь с Value Network (Stabell & Fjeldstad 1998).`
  },
  {
    id: "o2",
    tag: "🔥 Past Exam",
    week: "Week 6",
    q_en: "Using Rogers' (1983) Diffusion of Innovation theory, explain why launching a ChatGPT-like product ONLY as a $20/month Pro plan would slow adoption compared to starting with a free tier.",
    q_ru: "Используя теорию диффузии инноваций Rogers (1983), объясните, почему запуск ChatGPT-подобного продукта сразу только как платного Pro за $20/мес замедлит принятие по сравнению с бесплатной версией.",
    keywords: ["Special kind of communication", "Uncertainty", "Trialability & Observability", "Relative Advantage", "Adopter categories & S-curve"],
    ans_en: `According to Rogers (1983), diffusion is a special kind of communication through which a perceived-new innovation spreads through channels over time within a social system. Because newness creates uncertainty, potential adopters need information and peer validation before committing.

Launching only at $20/month damages key perceived innovation attributes:
• Low Trialability: Users cannot experiment on a limited basis to reduce uncertainty before paying.
• Low Relative Advantage (perceived): Without trying it, mainstream users cannot verify whether it is truly better than existing tools (e.g., Google Search).
• Low Observability & weak social contagion: Far fewer people adopt, so colleagues and friends do not see outputs or share word-of-mouth through interpersonal channels.

As a result, adoption stays trapped among a tiny group of Innovators and fails to cross into Early Adopters and the Early Majority (the S-curve never takes off). A free tier maximizes trialability and observability, accelerates interpersonal persuasion via near-peers, and lets users experience relative advantage—after which a $20 Pro upgrade converts already-convinced users.`,
    ans_ru: `По Rogers (1983) диффузия — особый вид коммуникации о новой идее; новизна создаёт неопределённость.
Запуск сразу за $20/мес бьёт по ключевым свойствам инновации:
• Низкая Trialability — нельзя попробовать без риска и снизить неопределённость.
• Неочевидное Relative Advantage — люди не понимают, чем это лучше привычных инструментов.
• Низкая Observability — мало пользователей → нет сарафанного радио и примеров у коллег.
Итог: продукт застревает у горстки Innovators и не доходит до Early Adopters и Early Majority (S-кривая не взлетает). Бесплатный тариф даёт попробовать, запускает межличностное общение и только потом логично продаёт Pro тем, кто уже убедился в ценности.`
  },
  {
    id: "o3",
    tag: "⭐ Professors' Paper",
    week: "Week 5",
    q_en: "Explain Varone, Bolici & Crowston's (2025) 'Short-Term Gain, Long-Term Pain' model: define the AI-Performance Leveling Effect (AI-PLE), the Augmentation–Deskilling Paradox (ADP), and AI Capability Loss.",
    q_ru: "Объясните модель Varone, Bolici & Crowston (2025) «Short-Term Gain, Long-Term Pain»: раскройте AI-PLE, парадокс Augmentation–Deskilling (ADP) и AI Capability Loss.",
    keywords: ["Declarative → Procedural → Automatized", "AI-PLE (AI-added expertise)", "Augmentation–Deskilling Paradox", "AI Capability Loss", "Effective prompting & critical evaluation"],
    ans_en: `Varone, Bolici & Crowston (2025) combine Skill Acquisition Theory (Declarative → Proceduralization via deliberate practice → Automatization/Overlearning) and Dreyfus's 5 expertise stages to explain why AI creates a strategic dilemma between immediate productivity and future expertise:

1. AI-Performance Leveling Effect (AI-PLE — Short-Term Gain): For tasks within AI's capabilities, AI provides "AI-added expertise" that boosts novices' performance close to expert levels, narrowing the novice–expert gap.

2. Augmentation–Deskilling Paradox (ADP — Long-Term Pain): Novices operate mostly in the Human Substitution Area (AI > human skill) and hold fragile declarative knowledge. When AI substitutes routine foundational tasks, novices skip deliberate practice and fail to proceduralize basic skills—creating skill development failure and threatening the pipeline of future experts. By contrast, experts work above AI's frontier (Augmentation Area) and hold overlearned skills resistant to decay.

3. AI Capability Loss: Fully exploiting AI requires domain expertise plus two meta-skills—effective prompting (problem decomposition) and critical output evaluation. Because novices lack these, they lose more of AI's potential (reaching suboptimal performance P3 instead of ideal P2) than experts. Organizations must therefore redesign learning pathways rather than chasing short-term leveling alone.`,
    ans_ru: `Varone, Bolici & Crowston (2025) связывают теорию освоения навыков (Декларативные → Процедурализация через осознанную практику → Автоматизация) с 3 феноменами:
1) AI-PLE (быстрая выгода): ИИ добавляет новичкам «ИИ-экспертизу», быстро выравнивая их результат с профи.
2) Парадокс Augmentation–Deskilling (долгосрочная боль): задачи новичков попадают в зону замещения (AI > Human), они пропускают осознанную практику и не формируют прочные навыки (у экспертов навыки уже автоматизированы, а задачи сложнее ИИ).
3) AI Capability Loss: из-за нехватки доменных знаний, умения разбивать промпты и критически оценивать ответы новички теряют большую часть реального потенциала ИИ (P3 вместо P2). Организациям нужно перепроектировать обучение новичков.`
  },
  {
    id: "o4",
    tag: "⭐ High Probability",
    week: "Week 4",
    q_en: "What is the 'Jagged Technological Frontier' (Dell'Acqua et al., 2026), and why can AI—and even prompt-engineering training—harm knowledge-worker performance?",
    q_ru: "Что такое «рваная технологическая граница» (Dell'Acqua et al., 2026) и почему ИИ — и даже тренинг по промптам — может ухудшить результат работников умственного труда?",
    keywords: ["Jagged Technological Frontier", "Inside (+12% tasks, +25% speed, +32% quality)", "Outside (-19 pp correctness)", "Overreliance / Falling asleep at the wheel", "Centaurs vs. Cyborgs"],
    ans_en: `Dell'Acqua et al. (2026) ran a randomized field experiment with 758 BCG consultants using GPT-4 and introduced the "jagged technological frontier": AI capabilities are uneven and opaque, meaning two tasks that look equally difficult to humans can sit on opposite sides of what AI can reliably solve.

• Inside the frontier (creative/product innovation tasks): AI generated huge gains—+12.2% more tasks completed, 25.1% faster, and ~32% higher quality. Both top-half and bottom-half consultants improved, with lower-skill performers gaining the most.
• Outside the frontier (complex strategy case combining spreadsheets and nuanced interview data): AI users were 19 percentage points LESS likely to reach the right answer (Control 84.5% vs. GPT-only 70.6% vs. GPT + prompt overview 60.0%).

Why did AI and prompt training hurt outside the frontier? Because of overreliance ("falling asleep at the wheel" / automation bias) reinforced by GenAI's fluency: even when AI users produced the WRONG recommendation, blind graders rated their writing ~18–25% more coherent and persuasive. Workers must actively map the frontier—acting as Centaurs (cleanly dividing subtasks) or Cyborgs (deeply intertwining judgment with AI) rather than blindly delegating.`,
    ans_ru: `Эксперимент Dell'Acqua et al. (2026) на 758 консультантах BCG показал «рваную границу»: две одинаково сложные для человека задачи могут лежать по разные стороны возможностей ИИ.
• Внутри границы: +12.2% задач, на 25% быстрее, +32% качества (выросли все, особенно слабая половина).
• За границей: точность упала на 19 п.п. (контроль 84.5% → GPT 70.6% → GPT+тренинг промптов 60%!).
Причина вреда: слепое доверие (automation bias / «засыпание за рулём»), усиленное убедительностью LLM — даже неверные ответы казались оценщикам более связными (+18–25%). Поэтому важны стратегии Центавров (чёткое разделение подзадач) и Киборгов (тесная связка с критической проверкой).`
  },
  {
    id: "o5",
    tag: "⭐ High Probability",
    week: "Week 4",
    q_en: "Distinguish between Automation and Augmentation in human–AI work. Explain the Automation–Augmentation Paradox and how Hybrid Intelligence (Dellermann et al., 2019) achieves superior outcomes.",
    q_ru: "Разграничьте Автоматизацию и Аугментацию в работе человек+ИИ. Объясните парадокс автоматизации–аугментации и как Hybrid Intelligence (Dellermann et al., 2019) даёт лучший результат.",
    keywords: ["Automation (substitution + reallocation)", "Augmentation (human-in-the-loop: auditing + altering)", "Sequential & Simultaneous duality", "Hybrid Intelligence (heterogeneous + co-learning)", "Trust calibration"],
    ans_en: `1. Automation vs. Augmentation: Automation delegates structured, routine tasks to AI to replace human execution (yielding substitution and reallocation benefits). Augmentation pairs humans and AI collaboratively on complex, ambiguous tasks where humans keep decision authority and perform human-in-the-loop auditing (checking accuracy) and altering (refining models/prompts). Empirically, Handa et al. (2025) found 57% of Claude work usage is augmentative vs. 43% automative.

2. The Automation–Augmentation Paradox (AI Handout): They are NOT mutually exclusive choices, but an interdependent duality across time (sequential duality: humans augment & train AI → task becomes automated → when concept drift occurs, humans return to augment/retrain) and space (simultaneous duality: within one hiring routine, automated CV screening feeds into an AI-augmented human interview).

3. Hybrid Intelligence (Dellermann et al., 2019): Unlike Collective Intelligence (homogeneous crowds) or one-way human-in-the-loop ML, Hybrid Intelligence combines HETEROGENEOUS agents—human intuitive System 1 strengths (empathy, creativity, common sense, flexibility) with machine analytic System 2 strengths (speed, consistency, probabilistic pattern recognition)—to achieve superior outcomes neither attains alone AND continuously co-learn bidirectionally (e.g., AlphaGo). Key governance rule: calibrate trust (balance trust & distrust) to avoid both automation bias and algorithm aversion.`,
    ans_ru: `1) Автоматизация заменяет человека в рутинных задачах (выгода замещения + перераспределения); Аугментация усиливает человека в сложных/неоднозначных задачах (человек делает auditing + altering). По данным Handa (2025) в Claude: 57% аугментация, 43% автоматизация.
2) Парадокс автоматизации–аугментации: это не «или–или», а дуальность во времени (аугментация обучает ИИ → автоматизация → при concept drift человек возвращается) и в пространстве (в одном процессе найма оба режима работают вместе).
3) Hybrid Intelligence (Dellermann 2019): разнородные агенты (интуитивная Система 1 человека + аналитическая Система 2 ИИ) дают результат выше каждого по отдельности + двустороннее взаимное обучение (AlphaGo). Важна калибровка доверия (против automation bias и algorithm aversion).`
  },
  {
    id: "o6",
    tag: "⭐ High Probability",
    week: "Week 6",
    q_en: "Compare Stabell & Fjeldstad's (1998) three Value Configuration Models (Chain, Shop, Network) and explain why Porter's Value Chain is insufficient for digital/service firms.",
    q_ru: "Сравните три модели конфигурации ценности Stabell & Fjeldstad (1998) (Chain, Shop, Network) и объясните, почему Value Chain Портера недостаточна для сервисных и цифровых фирм.",
    keywords: ["Thompson's 3 technologies", "Value Chain (long-linked, sequential)", "Value Shop (intensive, cyclical, reputation)", "Value Network (mediating, parallel, scale/capacity)", "Organization design (Fjeldstad & Snow)"],
    ans_en: `Stabell & Fjeldstad (1998) argue that Porter's Value Chain fits manufacturing but distorts service and mediating firms (e.g., an insurance firm does not 'manufacture' insured people out of raw materials). Drawing on Thompson's (1967) three technologies, they define three generic value configurations:

1. Value Chain (Long-linked technology): Transforms inputs into standardized products through sequential primary activities (inbound logistics → operations → outbound → marketing → service). Driven by economies of scale and capacity utilization (e.g., car factory).

2. Value Shop (Intensive technology): Creates value by solving unique customer problems through cyclical, spiralling activities (problem-finding → problem-solving → choice → execution → control/evaluation). Key value driver is reputation and professional expertise (e.g., hospitals, law firms, consulting).

3. Value Network (Mediating technology): Creates value by linking interdependent customers (directly or via a common pool) through simultaneous, parallel activities (network promotion/contracts, service provisioning, infrastructure operation). Driven by scale (network externalities) and capacity utilization (e.g., telecoms, banks, digital platforms).

As Fjeldstad & Snow (2018) add, a firm's value configuration acts as a contingency variable that shapes all five business model elements and its organization design.`,
    ans_ru: `Value Chain Портера подходит для заводов, но искажает логику сервисов, банков и платформ. На базе 3 технологий Томпсона Stabell & Fjeldstad (1998) выделяют 3 модели:
1) Value Chain (long-linked): последовательная трансформация сырья в продукт; драйверы — масштаб и загрузка мощностей (завод).
2) Value Shop (intensive): циклическое решение уникальных проблем клиента; главный драйвер — репутация (больница, консалтинг).
3) Value Network (mediating): параллельное связывание взаимозависимых клиентов; драйверы — масштаб (сетевые эффекты) и загрузка сети (телеком, банк, платформа).
По Fjeldstad & Snow (2018), выбранная конфигурация определяет и бизнес-модель, и дизайн организации.`
  },
  {
    id: "o7",
    tag: "⭐ High Probability",
    week: "Week 7",
    q_en: "Compare TAM (Davis, 1989), UTAUT (Venkatesh et al., 2003), and Diffusion of Innovation (Rogers, 1983). How do they complement each other in explaining why a technology is accepted or rejected?",
    q_ru: "Сравните TAM (Davis), UTAUT (Venkatesh et al., 2003) и теорию диффузии инноваций (Rogers, 1983). Как они дополняют друг друга в объяснении принятия или отказа от технологии?",
    keywords: ["Micro acceptance vs. Macro diffusion", "PU (stronger!) & PEOU → PU", "UTAUT: 8 models, R²≈70%, 4 determinants", "FC → Use directly (not BI!)", "4 moderators"],
    ans_en: `These three frameworks explain technology adoption at complementary levels:

1. TAM (Davis, 1989 — Micro/Individual): Focuses on two core beliefs: Perceived Usefulness (PU — belief the system enhances job performance) and Perceived Ease of Use (PEOU — belief use is free of effort). Crucially, PU is a much stronger predictor of usage than PEOU, and PEOU works largely as an antecedent to PU ("ease of use cannot save a useless system").

2. UTAUT (Venkatesh et al., 2003 — Unified Micro): Integrates 8 models (including TAM and Rogers' IDT) to explain ~70% of variance. It identifies 4 determinants—Performance Expectancy (PE), Effort Expectancy (EE), and Social Influence (SI, critical in mandatory settings) driving Behavioral Intention, while Facilitating Conditions (FC, org/tech infrastructure) directly drives Use Behavior—moderated by Gender, Age, Experience, and Voluntariness.

3. Diffusion of Innovation (Rogers, 1983 — Macro/Social): Explains how adoption spreads across a social system over time via communication channels (mass media for knowledge, near-peers for persuasion), shaped by 5 innovation attributes (relative advantage, compatibility, complexity [-], trialability, observability), system norms, and opinion leaders.

Together: a technology succeeds when it fits social norms and spreads visibly (Rogers), is genuinely useful and easy (TAM), and is backed by infrastructure and context-aware rollout (UTAUT).`,
    ans_ru: `Три модели работают на разных уровнях и дополняют друг друга:
1) TAM (Davis — микро-уровень): PU (улучшит работу — СИЛЬНЕЕ!) и PEOU (без усилий, работает через PU). Бесполезную систему не спасёт даже идеальный интерфейс.
2) UTAUT (Venkatesh 2003 — объединённый микро-уровень): объединяет 8 моделей (R² ≈ 70%). PE, EE, SI (в mandatory-среде) → Намерение; Facilitating Conditions → напрямую Использование! 4 модератора: пол, возраст, опыт, добровольность.
3) Rogers DoI (макро/социальный уровень): распространение через коммуникацию в социальной системе (5 свойств инновации, нормы системы, opinion leaders, S-кривая).`
  },
  {
    id: "o8",
    tag: "⭐ High Probability",
    week: "Weeks 2–3",
    q_en: "Explain the BPM lifecycle (Dumas et al., 2018), key process redesign levers, and why BPM initiatives often fail without BPM culture (vom Brocke & Schmiedel, 2011).",
    q_ru: "Объясните жизненный цикл BPM (Dumas et al., 2018), ключевые рычаги редизайна процессов и почему BPM-инициативы часто проваливаются без BPM-культуры (vom Brocke & Schmiedel, 2011).",
    keywords: ["6 BPM phases (AS-IS → TO-BE)", "Change management + Automation", "7 redesign levers (parallelism!)", "Culture Triad (Values/Actions/Structures)", "7 BPM values (necessary, not sufficient)"],
    ans_en: `1. BPM Lifecycle (Dumas et al., 2018): BPM is a continuous, circular discipline across 6 phases: (1) Identify key processes (process architecture & Cost/Time/Quality/Flexibility KPIs), (2) Discover the AS-IS model, (3) Analyze bottlenecks, rework & errors, (4) Redesign the TO-BE model, (5) Implement via BOTH organizational change management AND process automation, and (6) Monitor live performance to trigger ongoing improvement.

2. Redesign Levers (BPM_EPC_Handout): Managers improve processes by reducing bureaucracy, eliminating repetition, focusing on customer value-adding steps, simplifying complexity, cutting cycle time (especially running independent tasks in parallel rather than serially), minimizing systematic errors, and using a shared language (like standardized EPC models).

3. Why BPM Culture Matters (vom Brocke & Schmiedel, 2011): Software and diagrams alone fail if employees cling to departmental silos. BPM requires cultural fit with a supportive BPM culture—modeled via Schein's Culture Triad of invisible values and visible actions/structures. The authors derive 7 core BPM values: cross-functional orientation, customer orientation (effectiveness), quality, leanness (efficiency), continuous improvement (incremental), innovation (fundamental), and responsibility. BPM culture is a necessary, yet not sufficient, condition for BPM success.`,
    ans_ru: `1) Цикл BPM (Dumas 2018): 6 фаз по кругу — Identify → Discover (AS-IS) → Analyze → Redesign (TO-BE) → Implement (Change Management + Automation!) → Monitor.
2) Рычаги улучшения: убрать бюрократию и дубли, оставить добавленную ценность, упростить, ускорить цикл (главное — параллелить независимые шаги!), снизить ошибки, ввести единый язык.
3) Зачем BPM-культура (vom Brocke & Schmiedel 2011): софт сам не работает в силосных отделах. Нужен cultural fit через Триаду (ценности + видимые действия и структуры) и 7 ценностей BPM (кросс-функциональность, клиентоориентированность = effectiveness, качество, leanness = efficiency, CI, инновации, ответственность). Необходимое, но не достаточное условие.`
  },
  {
    id: "o9",
    tag: "⭐ Core Topic",
    week: "Week 5",
    q_en: "Explain how Blockchain and Bitcoin solve the double-spending problem without a trusted central authority (Nakamoto, 2008), and discuss key blockchain types and challenges (Zheng et al., 2018).",
    q_ru: "Объясните, как блокчейн и Bitcoin решают проблему двойной траты без центрального посредника (Nakamoto, 2008), и раскройте типы и вызовы блокчейна (Zheng et al., 2018).",
    keywords: ["Double-spending", "Timestamp chain + Proof-of-Work", "One-CPU-one-vote & Longest chain", "Public / Consortium / Private", "Scalability, Privacy, Selfish mining"],
    ans_en: `1. Solving Double-Spending (Nakamoto, 2008): Traditional online payments rely on banks as trusted third parties. Bitcoin replaces trust with cryptographic proof. An electronic coin is a chain of digital signatures; to prevent spending the same coin twice without a central mint, all transactions are broadcast publicly, bundled into blocks in a hash-linked timestamp chain, and secured by Proof-of-Work (SHA-256 nonce search = "one-CPU-one-vote"). Honest nodes follow the longest chain (greatest PoW); altering a past block requires redoing all subsequent work, making tampering impractical as long as honest nodes hold >50% CPU power.

2. Blockchain Characteristics & Types (Zheng et al., 2018): Blockchain is broader than Bitcoin, defined by four traits: decentralisation, persistency, anonymity (pseudonymity), and auditability. Three governance models trade off decentralization vs. efficiency: Public (permissionless, Bitcoin), Consortium (permissioned across selected organizations, e.g., Hyperledger), and Private (single organization, high efficiency).

3. Core Challenges: (a) Scalability (Bitcoin's ~7 tx/sec & growing storage), (b) Privacy leakage (pseudonyms linkable to IPs; addressed via mixing or zk-SNARKs like Zerocash), and (c) Selfish mining (profitable at ~25% hash power, threatening PoW decentralization).`,
    ans_ru: `1) Решение double-spending (Nakamoto 2008): вместо банка — криптографическое доказательство. Монета = цепочка подписей; все транзакции публично транслируются, упаковываются в блоки с хеш-связью и таймстемпами и защищаются Proof-of-Work (SHA-256, one-CPU-one-vote, побеждает самая длинная цепь).
2) Свойства и типы (Zheng 2018): блокчейн шире Bitcoin; 4 свойства (децентрализация, персистентность, анонимность, аудитируемость); 3 типа (Public — открытый, медленный; Consortium — группа организаций; Private — одна компания, быстрый).
3) 3 вызова: масштабируемость (~7 tx/sec), утечка приватности (лечат mixing / Zerocash zk-SNARKs) и selfish mining (выгоден с 25% мощности).`
  },
  {
    id: "o10",
    tag: "⭐ Core Topic",
    week: "Week 6",
    q_en: "How does Industry 5.0 (Leng et al., 2022) evolve beyond Industry 4.0? Explain its three core values and organizational implications.",
    q_ru: "Как Индустрия 5.0 (Leng et al., 2022) развивает Индустрию 4.0? Объясните её три ключевые ценности и последствия для организаций.",
    keywords: ["Technology-driven (I4.0) → Value-driven (I5.0)", "Human-centricity", "Sustainability (3 balanced pillars)", "Resiliency", "Cobots & Human-Cyber-Physical Systems"],
    ans_en: `Leng et al. (2022) emphasize that Industry 5.0 is NOT a replacement of Industry 4.0, but a value-driven evolution. While Industry 4.0 merged IT and OT (IoT, Cyber-Physical Systems) with a technology-driven focus on automation, mass customization, and profit—often sidelining workers and environmental impact—Industry 5.0 places societal and human goals at the center through three core values:

1. Human-centricity: Moves from replacing workers to human–machine symbiosis (Operator 5.0, collaborative robots/cobots, cognitive ergonomics, and Human-Centric Explainable AI), combining human creativity/judgment with machine precision.
2. Sustainability: Respects planetary boundaries via circular economy models ("recycle–reuse–design–produce"), green computing, and waste prevention—while keeping all three sustainability pillars (economic, environmental, social) balanced.
3. Resiliency: Builds robust organizations and supply chains capable of withstanding and rapidly recovering from shocks (such as pandemics or geopolitical disruptions).

Organizationally, firms must redesign workflows around Human-Cyber-Physical Systems (HCPS), invest in lifelong reskilling, and evaluate digital technologies by human well-being and resilience—not efficiency alone.`,
    ans_ru: `Leng et al. (2022): Индустрия 5.0 — это НЕ замена, а ценностно-ориентированная эволюция Индустрии 4.0 (переход от tech-driven автоматизации к value-driven симбиозу).
3 главные ценности:
1) Human-centricity — человек и его благополучие в центре (коботы, эргономика, HC-XAI, совместная работа вместо вытеснения людей).
2) Sustainability — бережное производство в границах планеты и циркулярная экономика (при балансе 3 опор: экономика, экология, общество).
3) Resiliency — устойчивость компаний и цепочек поставок к кризисам и сбоям.
Последствия для организаций: переход к Human-Cyber-Physical Systems, непрерывное обучение (reskilling) и оценка технологий по влиянию на людей.`
  },
  {
    id: "o11",
    tag: "⭐ Core Topic",
    week: "Week 9",
    q_en: "Why are early prototyping, Lean Startup (MVP), and iterative design crucial for managing the cost of late failures under scarce resources?",
    q_ru: "Почему раннее прототипирование, Lean Startup (MVP) и итеративный дизайн критически важны для снижения цены поздних ошибок при ограниченных ресурсах?",
    keywords: ["Cost of late failures", "Early cheap prototyping (Marshmallow Challenge)", "MVP (validated learning, least effort)", "Build–Measure–Learn", "Double Diamond"],
    ans_en: `In product, service, and business model design, the cost of discovering a flawed assumption grows exponentially over time: fixing an error on a cheap early sketch costs almost nothing, whereas failing after heavy development investment is often fatal.

1. Lesson of Early Prototyping (Week 9 Managerial Game): Under scarce time and physical resources, teams that spend almost all their time planning one "perfect" solution and test only at the last moment frequently collapse when confronting real-world constraints (like placing the marshmallow on top). Teams that build crude prototypes from minute one fail cheaply, expose hidden assumptions early, and iterate toward a stable design.

2. Lean Startup & MVP (Eric Ries): Rather than building a fully featured product before verifying demand, teams launch a Minimum Viable Product (MVP)—the version that yields maximum validated learning about customers with the least effort—running fast Build–Measure–Learn loops.

3. Double Diamond (Design Thinking): Structures this iteratively by diverging and converging twice—first on the problem space (Discover → Define) before touching solutions (Develop → Deliver)—preventing teams from building the wrong thing efficiently.`,
    ans_ru: `Цена обнаружения ошибочной гипотезы растёт экспоненциально: исправить ранний набросок дёшево, а провал после полной разработки — катастрофа.
1) Урок раннего прототипирования (игра 9-й недели / Marshmallow Challenge): при дефиците времени и ресурсов команды, которые всё время планируют и тестируют в последнюю секунду, рушатся; побеждают те, кто с 1-й минуты делает дешёвые прототипы и быстро учится.
2) Lean Startup / MVP (Eric Ries): минимум усилий ради максимума подтверждённого знания (validated learning) о клиентах через быстрый цикл Build–Measure–Learn.
3) Double Diamond: сначала исследовать и точно сформулировать проблему (Discover → Define), и только потом искать и сужать решения (Develop → Deliver).`
  },
  {
    id: "o12",
    tag: "⭐ Professors' Paper",
    week: "Week 4",
    q_en: "Explain Crowston & Bolici's (2019, 2025) perspective on AI and work: why is 'automation of tasks not the same as automation of work', and when does AI cause deskilling vs. skill maintaining vs. upskilling?",
    q_ru: "Объясните подход Crowston & Bolici (2019, 2025) к ИИ и работе: почему «автоматизация задач ≠ автоматизация работы» и когда ИИ ведёт к deskilling, skill maintaining или upskilling?",
    keywords: ["Job = bundle of interdependent tasks", "3 auto patterns (Decision Support / Blended / Complete)", "Levelling = Deskilling", "Output evaluation > Prompting", "Complete routine automation → Upskilling"],
    ans_en: `1. Task vs. Work Automation (Crowston & Bolici, 2019): A job is an aggregation of interdependent tasks (linked via flow, fit, and shared-input dependencies). Automating one task alters upstream/downstream coordination and never automatically eliminates a whole job. Moreover, AI deployment is a design choice—not technological determinism—spanning three automated patterns: Decision Support (L3–4, human decides), Blended Decision Making (L6, AI handles easy cases and defers exceptions—risking novice pipeline deskilling), and Complete Automation (L10, human monitors—highest risk of peripheralization and automation surprises).

2. Deskilling, Skill Maintaining & Upskilling (Crowston & Bolici, 2025): Reviewing 12 empirical studies, they explicitly interpret the levelling effect (novices matching experts when outputs need little editing) as evidence of DESKILLING. Strikingly, ZERO studies showed prompting skill preserved expert advantage; instead, SKILL MAINTAINING occurred when experts had to critically evaluate, verify, and integrate imperfect AI outputs (though an overly accurate AI can still trigger expert over-delegation). True UPSKILLING appeared only when AI completely automated a routine subtask (e.g., lead screening), freeing top humans to focus on complex, unsupported high-skill work (sales closing).`,
    ans_ru: `1) Автоматизация задач ≠ автоматизация работы (Crowston & Bolici 2019): профессия — это набор взаимозависимых задач; автоматизация одной меняет координацию остальных. Внедрение ML — это выбор дизайна работы (не детерминизм): Decision Support (L3–4), Blended (L6 — риск для обучения джунов), Complete Automation (L10 — риск automation surprises и периферализации).
2) Deskilling / Skill Maintaining / Upskilling (Crowston & Bolici 2025): выравнивание трактуется как deskilling. В 0 из 12 исследований промптинг дал преимущество экспертам — их преимущество (skill maintaining) держалось на критической проверке и интеграции вывода ИИ! Чистый upskilling возник лишь там, где ИИ полностью автоматизировал рутинную фазу, оставив сложную задачу лучшим сотрудникам.`
  }
];
