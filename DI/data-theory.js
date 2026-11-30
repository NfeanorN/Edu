// Digital Innovation — Verified Exam Cheat-Sheet Data (Weeks 2–11, 20 Authors, 8 EPC Exercises)
// 100% grounded in the 25 official PDFs and 8 EPC solution PNGs in DI/

window.DI_WEEKS = [
  {
    id: "w2-org",
    week: "Week 2",
    badge: "Org & Networks",
    title_en: "Organizational Dimensions, Complex Adaptive Organizations & Networks",
    title_ru: "Измерения организации, сложные адаптивные системы и сети",
    cards: [
      {
        title_en: "Structural vs. Contingency Dimensions (Organization Design)",
        title_ru: "Структурные vs ситуационные (контингентные) измерения организации",
        en: [
          "<b>Structural dimensions</b> describe the <i>internal</i> characteristics of an organization: <b>Formalization</b> (written rules/docs), <b>Specialization</b> (division of tasks), <b>Hierarchy of authority</b> (who reports to whom, span of control), <b>Centralization</b> (where decisions are made), <b>Professionalism</b> (formal education/training), and <b>Personnel ratios</b>.",
          "<b>Contingency factors</b> describe the <i>wider context</i> that shapes structure: <b>Size</b> (number of people), <b>Organizational technology</b> (tools/techniques to transform inputs into outputs), <b>Environment</b> (customers, competitors, government — stable vs. turbulent), <b>Goals & strategy</b>, and <b>Culture</b>.",
          "<b>Mechanistic vs. Organic:</b> Stable environments fit <i>mechanistic</i> designs (rigid rules, centralized, specialized). Turbulent environments require <i>organic</i> designs (flexible, decentralized, teamwork)."
        ],
        ru: "Структурные измерения описывают организацию изнутри (формализация, специализация, иерархия, централизация, профессионализм). Ситуационные факторы — внешний и общий контекст (размер, технологии, среда, стратегия, культура). В стабильной среде работает жёсткая механистическая структура; в бурной/быстро меняющейся — гибкая органическая.",
        trap_en: "Don't mix up internal Structural dimensions (like Formalization/Centralization) with Contingency factors (like Environment/Size/Culture).",
        trap_ru: "Не путай: формализация и централизация — это structural (внутренние); среда, размер, культура и технологии — contingency (контекстные)."
      },
      {
        title_en: "Complex Adaptive Organizations (Dooley, 1997)",
        title_ru: "Сложные адаптивные организации (Dooley, 1997)",
        en: [
          "A <b>Complex Adaptive Organization (CAO)</b> consists of semi-autonomous, diverse agents that interact, learn, and self-organize without rigid top-down control.",
          "Best suited for <b>turbulent, unpredictable environments</b> with <b>high actor numerosity</b> and <b>high actor diversity</b> and frequent technological change."
        ],
        ru: "Сложная адаптивная организация (CAO) — это гибкая система из множества разных агентов, которые сами адаптируются и учатся. Она нужна именно для <b>турбулентной, непредсказуемой среды</b> с большим числом и высоким разнообразием акторов.",
        trap_en: "REAL EXAM Q3 TRAP: The exam writes 'Turbulent with LOW actor numerosity and LOW diversity' or 'Stable and predictable'. ALL of those are WRONG → correct answer is E (None of the other answers is correct)!",
        trap_ru: "РЕАЛЬНАЯ ЛОВУШКА С ЭКЗАМЕНА (Q3): в варианте A пишут 'Turbulent, LOW numerosity & LOW diversity', в остальных — 'stable/predictable'. Всё это неверно → правильный ответ E (None of the other answers)!"
      },
      {
        title_en: "Network Topologies, Internet (TCP/IP vs. WWW), Cloud & Onlife",
        title_ru: "Топологии сетей, Интернет (TCP/IP vs WWW), Облако и Onlife",
        en: [
          "<b>3 Network Topologies (Baran):</b> (1) <b>Centralized (Star)</b> — all nodes connect to one central hub (easy control, fast coordination, but <i>single point of failure</i> & bottleneck); (2) <b>Decentralized</b> — several regional hubs connected together (more resilient, but hub failure still splits subnetworks); (3) <b>Distributed (Mesh)</b> — peer-to-peer multi-path connections, no single center (highest resilience & fault tolerance, harder to govern/coordinate).",
          "<b>Internet vs. WWW:</b> The Internet is the global physical/logical network based on the <b>TCP/IP protocol</b>. The <b>World Wide Web (WWW)</b> is just one <i>service</i> running on top of the Internet (using HTTP/HTML).",
          "<b>Cloud Computing:</b> Advantages = <b>instant scalability</b>, <b>pay-per-use</b>, <b>lower upfront hardware investment</b>. Major disadvantage = <b>high dependence on the service provider (vendor lock-in)</b> + security/privacy concerns.",
          "<b>Onlife (Floridi, 2015):</b> The real (offline) and digital (online) worlds have merged so deeply that they <i>cannot be separated</i>. We live inside the <b>infosphere</b>."
        ],
        ru: "3 типа сетей: централизованная (один центр — легко управлять, но упал центр = упало всё), децентрализованная (несколько хабов), распределённая (P2P без центра — самая живучая, как блокчейн). Интернет работает на протоколе <b>TCP/IP</b> (WWW — это лишь сервис поверх Интернета). Плюсы облака: масштабируемость, pay-per-use, меньше трат на железо; МИНУС: сильная зависимость от провайдера (vendor lock-in). <b>Onlife (Floridi)</b> = реальный и цифровой мир слились и неразделимы.",
        trap_en: "Real Exam Q11: Internet protocol = TCP/IP (NOT WWW, NOT SHA256). Q12: 'Low dependence on provider' is NOT a cloud advantage. Q14: Onlife ≠ living ONLY in VR!",
        trap_ru: "Экзамен Q11: протокол Интернета = TCP/IP (не WWW!). Q12: 'низкая зависимость от провайдера' — это НЕ плюс облака. Q14: Onlife — это НЕ жизнь только в VR, а слияние онлайн и оффлайн."
      }
    ]
  },
  {
    id: "w2-bpm",
    week: "Weeks 2–3 & 10",
    badge: "BPM & EPC",
    title_en: "Business Process Management (BPM), Improvement Levers & BPM Culture",
    title_ru: "Управление бизнес-процессами (BPM), рычаги улучшения и культура BPM",
    cards: [
      {
        title_en: "What Is BPM & a Business Process? (Dumas et al., 2018)",
        title_ru: "Что такое BPM и бизнес-процесс? (Dumas et al., 2018)",
        en: [
          "<b>Business Process:</b> A collection of inter-related <b>events</b> (zero duration, atomic), <b>activities</b> (take time; a fine-grained activity done by one person = a <b>task</b>), and <b>decision points</b> involving actors and objects that deliver a <b>valuable outcome to at least one customer</b> (internal OR external).",
          "<b>5 Classic Processes:</b> Order-to-cash, Quote-to-order, Procure-to-pay, Issue-to-resolution, Application-to-approval.",
          "<b>3 Goals of Process Models:</b> (1) <b>Communication</b> (shared visual understanding), (2) <b>Analysis & Redesign</b> (find bottlenecks in AS-IS → build TO-BE), (3) <b>Automation</b> (blueprint for BPMS software).",
          "<b>BPR vs. BPM:</b> BPR (Hammer: radical 'obliterate' redesign) is only a <b>subset</b> of BPM. BPR failed in the 1990s due to concept misuse (layoffs), over-radicalism, and rigid IT. BPM covers the <i>entire</i> continuous lifecycle (incremental OR radical). Famous case: <b>Ford–Mazda</b> (shared DB cut Ford's Accounts Payable from 500 to 120 staff — 76% reduction)."
        ],
        ru: "Бизнес-процесс — цепочка событий (0 длительности), активностей (тратят время/ресурсы) и решений, которая даёт ценность клиенту (внешнему или внутреннему). Модели нужны для 3 целей: коммуникация, анализ/редизайн (AS-IS → TO-BE) и автоматизация (BPMS). <b>BPR — лишь часть BPM</b> (BPR провалился из-за радикальности и увольнений; BPM — непрерывный цикл). Кейс Ford–Mazda: общая база сократила бухгалтерию Ford с 500 до 120 человек.",
        trap_en: "Internal actors = 'process participants'; external = 'business parties'. Customers can be INTERNAL (e.g., site engineer) and there can be MULTIPLE customers. Events have ZERO duration!",
        trap_ru: "Ловушки: клиент может быть внутренним сотрудником; событие (Event) НЕ занимает времени; BPR — это подмножество BPM, а не синоним."
      },
      {
        title_en: "The 6 Stages of the BPM Lifecycle (Circular)",
        title_ru: "6 этапов жизненного цикла BPM (замкнутый цикл)",
        en: [
          "<b>1. Identify:</b> Which processes matter? → Output: <i>Process architecture</i> + performance measures (4 dimensions: <b>Cost, Time, Quality, Flexibility</b>).",
          "<b>2. Discover:</b> How is work actually done today? → Output: <i>AS-IS process model</i>.",
          "<b>3. Analyze:</b> Where are bottlenecks, rework, delays, errors? → Output: <i>Root causes & prioritized issues</i>.",
          "<b>4. Redesign:</b> How should it change? → Output: <i>TO-BE process model</i>.",
          "<b>5. Execute / Implement:</b> Put TO-BE into practice via <b>TWO facets</b>: (a) <b>Organizational change management</b> (people, training) AND (b) <b>Process automation</b> (IT/BPMS).",
          "<b>6. Monitor:</b> Track live KPIs, deviations & dashboards → loops back to Discovery/Redesign."
        ],
        ru: "1) Identify (выбор ключевых процессов → архитектура + KPI: цена/время/качество/гибкость) → 2) Discover (модель AS-IS) → 3) Analyze (узкие места и ошибки) → 4) Redesign (модель TO-BE) → 5) Execute/Implement (ДВЕ части: управление изменениями людей + IT-автоматизация!) → 6) Monitor (контроль и возврат к улучшению).",
        trap_en: "Implementation is NEVER just IT/software — it always has TWO facets: Organizational Change Management + Process Automation. (And remember Bill Gates: automating an inefficient process only magnifies inefficiency!)",
        trap_ru: "Ловушка: этап Implementation — это НЕ только установка софта, а обязательно 2 вещи: Change Management (люди) + Automation (IT)."
      },
      {
        title_en: "7 BPM Process Improvement Levers (BPM_EPC_Handout)",
        title_ru: "7 рычагов улучшения процесса (из хендаута профессора)",
        en: [
          "<b>1. Reduce bureaucracy:</b> Cut extra copies, redundant sign-offs & hierarchical approvals.",
          "<b>2. Eliminate repetition:</b> Remove duplicate checks/work done by multiple people.",
          "<b>3. Define added value:</b> Keep activities the customer values (or essential control/compliance); cut non-value-adding work. <i>If an activity produces no useful output → candidate for elimination!</i>",
          "<b>4. Simplify:</b> Reduce steps, decision points, goals, and handovers.",
          "<b>5. Reduce cycle time:</b> Run independent tasks <b>in parallel instead of sequentially</b>, reorder steps, cut interruptions/waits, calibrate task durations.",
          "<b>6. Minimize errors:</b> Analyze recurring/systematic errors → add checklists, validation, training, automation.",
          "<b>7. Use a shared language:</b> Standardize terms, labels, forms & instructions across handovers."
        ],
        ru: "7 способов улучшить процесс: убрать бюрократию (лишние подписи/копии), убрать дублирование, оставить только добавленную ценность (если шаг не даёт выхода/пользы — удаляем), упростить, <b>сократить время цикла</b> (главный приём — делать задачи <b>параллельно, а не последовательно</b>!), снизить системные ошибки, ввести единый язык терминов.",
        trap_en: "For EPC rules, common errors, SVG blueprints and official solutions E0–E6 + Car Rental → open the dedicated 🔷 EPC Tab!",
        trap_ru: "Все правила EPC, ошибки, схемы и официальные решения E0–E6 + Car Rental вынесены в отдельную вкладку 🔷 EPC Задачка!"
      },
      {
        title_en: "BPM Culture (vom Brocke & Schmiedel, 2011)",
        title_ru: "Культура BPM (vom Brocke & Schmiedel, 2011)",
        en: [
          "BPM tools alone fail without <b>cultural fit</b> between the existing organizational culture and a supportive <b>BPM culture</b>. BPM culture is a <b>necessary, yet not sufficient</b> condition for BPM success.",
          "<b>Culture Triad (Schein):</b> Invisible <b>Values</b> drive visible <b>Actions</b> (4: process-focused communication, interdepartmental initiatives, customer requirements, <i>process automation</i>) and visible <b>Structures</b> (8: process IT, KPIs, process owners, docs, workplace design, process rewards, resource allocation, <i>CI programs</i>).",
          "<b>The 7 BPM Values in the 2011 paper:</b> (1) <b>Cross-functional orientation</b> (core process focus over silos), (2) <b>Customer orientation</b> (= <i>effectiveness</i>), (3) <b>Quality</b>, (4) <b>Leanness</b> (= <i>efficiency</i>), (5) <b>Continuous improvement</b> (<i>incremental</i> change), (6) <b>Innovation</b> (<i>fundamental</i> renewal), (7) <b>Responsibility</b> (employee ownership & empowerment)."
        ],
        ru: "Одного софта для BPM недостаточно — нужна <b>BPM-культура</b> (необходимое, но не достаточное условие успеха). Триада культуры: невидимые <b>Ценности</b> + видимые <b>Действия</b> (4) + видимые <b>Структуры</b> (8). В статье 2011 года ровно <b>7 ценностей BPM</b>: кросс-функциональность, клиентоориентированность (эффективность/effectiveness), качество, бережливость/leanness (экономичность/efficiency), постоянное улучшение (инкрементальное), инновации (фундаментальные), ответственность.",
        trap_en: "CRITICAL FACT-CHECK: The 2011 paper has 7 BPM values — NOT the 4 'CERT' values (CERT came later in 2013/2014). Also: Customer orientation = effectiveness; Leanness = efficiency; Process automation is classified as an ACTION, not a Structure!",
        trap_ru: "ВАЖНАЯ ЛОВУШКА: в статье 2011 года 7 ценностей (не CERT!). Customer orientation = effectiveness, Leanness = efficiency. Process automation отнесли к Actions, а не к Structures."
      }
    ]
  },
  {
    id: "w4-ai",
    week: "Week 4",
    badge: "AI & LLMs",
    title_en: "Artificial Intelligence, LLMs, Jagged Frontier & Human–AI Work",
    title_ru: "Искусственный интеллект, LLM, «рваная граница» и работа человек+ИИ",
    cards: [
      {
        title_en: "Defining AI, 4 Quadrants, 3 Tiers & Subfields (AI Handout Ch. 5)",
        title_ru: "Определение ИИ, 4 квадранта, 3 уровня и подвиды (AI Handout)",
        en: [
          "<b>Definitions:</b> Classic (McCarthy 1955): making intelligent machines. Exam definition: <i>'any device that perceives its environment and takes actions that maximize its chance of success at some goal'</i> (or: interpreting external data, learning from it, and flexibly adapting to achieve goals).",
          "<b>4 Conceptual Quadrants:</b> <b>Thinking Humanly</b> (cognitive modeling), <b>Thinking Rationally</b> (logic/probability), <b>Acting Humanly</b> (Turing Test), <b>Acting Rationally</b> (optimal goal outcome).",
          "<b>2 Organizational Assumptions:</b> <b>Rationality assumption</b> (AI overcomes human bounded rationality) vs. <b>Anthropomorphism assumption</b> (treating AI as human-like with intent/autonomy).",
          "<b>3 Capability Tiers:</b> (1) <b>ANI / NAI</b> (Artificial Narrow Intelligence — specific tasks; <b>ALL current AI including ChatGPT is ANI!</b>), (2) <b>AGI</b> (broad human-level across all domains — not here yet), (3) <b>ASI</b> (surpasses all human intellect).",
          "<b>Subfields:</b> <b>AI</b> ⊃ <b>Machine Learning (ML)</b> (learns patterns from data without explicit rules) ⊃ <b>Deep Learning (DL)</b> (multi-layer neural networks for unstructured text/images/audio). <b>Discriminative AI</b> classifies/predicts; <b>Generative AI (GenAI)</b> creates brand-new content. AI is a <b>General Purpose Technology (GPT)</b> like electricity."
        ],
        ru: "ИИ — система, которая воспринимает среду, учится на данных и действует для достижения цели. <b>Весь современный ИИ (включая ChatGPT и MarI/O) — это узкий ИИ (ANI/NAI)</b>, не AGI! Иерархия: AI → Machine Learning (учится на данных без жёстких правил) → Deep Learning (глубокие нейросети). Discriminative AI — классифицирует и прогнозирует; Generative AI — создаёт новый контент (текст, код, картинки).",
        trap_en: "Real Exam Q1: Current AI stage = Artificial Narrow Intelligence (ANI). Real Exam Q2: AI did NOT start in Nov 2022 with ChatGPT (originated 1956 Dartmouth!).",
        trap_ru: "Экзамен Q1: сейчас стадия ANI (Narrow). Q2: ИИ НЕ появился в ноябре 2022 с ChatGPT (официально с 1956, Dartmouth conference!)."
      },
      {
        title_en: "MarI/O, LLMs, Hallucinations & System 1 vs. System 2 AI",
        title_ru: "MarI/O, LLM, галлюцинации и ИИ Системы 1 vs Системы 2",
        en: [
          "<b>MarI/O (ML for video games):</b> A famous neural-network + genetic-algorithm program (NEAT — neuroevolution) that learns to beat Super Mario World from scratch purely by trial-and-error maximizing a fitness score (moving right fast). Shows how <b>Narrow AI</b> discovers winning patterns without understanding 'Mario' like a human.",
          "<b>LLMs & Hallucinations:</b> Powered by the <b>Transformer</b> (2017) → ChatGPT (Nov 2022, 100M users in 2 months). Base LLMs act like <b>System 1 thinkers</b>: fast probabilistic next-token prediction. Because they predict fluent words rather than verified truth, they produce <b>hallucinations</b> (confident, plausible-sounding fabricated facts/citations) → require human verification.",
          "<b>Agentic AI & Large Reasoning Models (LRMs):</b> Move toward <b>System 2</b> deliberate reasoning (e.g., o1, DeepSeek R1) using <b>Chain-of-Thought (CoT)</b>, tree search (MCTS), RLHF, and Process Reward Models (PRMs) to break down tasks, verify steps, and use tools autonomously."
        ],
        ru: "<b>MarI/O</b> — нейросеть + эволюционный алгоритм (NEAT), которая сама методом проб и ошибок учится проходить Super Mario (пример узкого ИИ: находит паттерны без человеческого понимания). <b>LLM</b> (на архитектуре Transformer 2017) работают как <b>Система 1</b> — быстро предсказывают следующее вероятное слово, поэтому выдают <b>галлюцинации</b> (уверенно звучащую выдумку). Новые Reasoning-модели (LRM) и Agentic AI переходят к <b>Системе 2</b> (пошаговое рассуждение CoT, самопроверка, использование инструментов).",
        trap_en: "Hallucinations happen because LLMs optimize statistical fluency (next-token probability), NOT factual truth. Even confident, polished prose can be 100% wrong!",
        trap_ru: "Галлюцинации возникают не из-за «злобы» или «поломки», а из-за самой вероятностной природы LLM — модель предсказывает правдоподобный текст, а не проверяет факты."
      },
      {
        title_en: "The Jagged Technological Frontier (Dell'Acqua et al., 2026)",
        title_ru: "«Рваная технологическая граница» (Dell'Acqua et al., 2026)",
        en: [
          "<b>Experiment:</b> 758 BCG consultants using GPT-4 across two arms: <b>Inside the frontier</b> (18 creative/innovation tasks) vs. <b>Outside the frontier</b> (complex strategy case with spreadsheets + subtle interview hints).",
          "<b>Inside the frontier:</b> AI gave massive gains — <b>+12.2%</b> more tasks completed, <b>25.1% faster</b>, <b>+32% higher quality</b> (GPT+overview +33.9% beat GPT-only +29.9%). <b>Both</b> bottom-half and top-half performers gained, with <b>bottom-half gaining more</b> (skill equalizer).",
          "<b>Outside the frontier:</b> Correctness <b>DROPPED by 19 percentage points</b> (Control 84.5% → GPT-only 70.6% → <b>GPT+overview 60.0%</b>!). Workers 'fell asleep at the wheel' (automation bias).",
          "<b>Wild findings:</b> (1) Prompt engineering training ('GPT+overview') helped <i>inside</i> but made accuracy <b>WORSE outside</b>! (2) Even when AI users got the <b>WRONG answer</b>, blind graders rated their writing <b>more coherent & persuasive (+18% to +25%)</b>! (3) <b>Centaurs</b> (cleanly divide subtasks between human & AI) vs. <b>Cyborgs</b> (continuously intertwine human & AI) vs. Self-automators (abdicate everything — worst!)."
        ],
        ru: "Эксперимент на 758 консультантах BCG с GPT-4. Граница возможностей ИИ <b>«рваная» (jagged)</b>: две похожие по сложности задачи могут лежать по разные стороны границы. <b>Внутри границы</b>: +12.2% задач, на 25% быстрее, +32% к качеству (выросли и слабые, и сильные, но слабые сильнее). <b>За границей</b>: точность УПАЛА на 19 п.п. (контроль 84.5% → GPT 70.6% → <b>GPT + тренинг промптов 60%</b>!). <b>Центавры</b> чётко делят подзадачи между собой и ИИ; <b>Киборги</b> тесно переплетают работу с ИИ.",
        trap_en: "BIGGEST EXAM TRAP: Prompt engineering does NOT always improve performance! Outside the frontier, 'GPT + overview' had LOWER accuracy (60%) than 'GPT only' (70.6%), yet wrong answers looked MORE persuasive!",
        trap_ru: "ГЛАВНАЯ ЛОВУШКА: навыки промптинга НЕ всегда повышают результат! За границей ИИ группа с промпт-тренингом показала ХУДШУЮ точность (60% vs 70.6%), при этом их ошибочные тексты казались более убедительными."
      },
      {
        title_en: "Automation vs. Augmentation, Hybrid Intelligence & Real Claude Data",
        title_ru: "Автоматизация vs Аугментация, Гибридный интеллект и данные Anthropic",
        en: [
          "<b>Crowston & Bolici (2019 — Impacts of ML on Work):</b> <i>'Automation of tasks ≠ automation of work.'</i> Jobs are bundles of interdependent tasks. <b>5 patterns</b> (2 non-auto: L1 manual, L2 digitization; <b>3 automated</b>: <b>L3–4 Decision Support</b> [human decides], <b>L6 Blended Decision Making</b> [AI does easy cases, defers exceptions — risk: juniors lose entry-level learning!], <b>L10 Complete Automation</b> [human monitors — highest risk of <i>automation surprises</i> & <i>peripheralization</i>]). ML automates <b>low analyzability + few exceptions</b>, NOT high exceptions.",
          "<b>Crowston & Bolici (2025 — Deskilling & Upskilling):</b> Explicitly treat the <b>levelling effect</b> as <b>deskilling</b>. Across 12 empirical studies: <b>ZERO studies</b> showed prompting gave experts an edge — <b>critical output evaluation & editing</b> did ('skill maintaining'). The ONLY clear upskilling study (Jia et al. 2024) happened via <b>complete automation</b> of routine lead-screening, leaving complex sales to top humans. <b>Amdahl's Law:</b> automating 10% of work gives max ~11% speedup (2× speedup needs 50% automated).",
          "<b>Handa et al. (2025 — Anthropic Economic Index, 4M+ Claude Free/Pro chats):</b> Usage concentrates in coding/IT (37.2%) & writing/media (10.3%); selective task-level use (~36% of jobs use AI for ≥25% of tasks). Peaks in <b>Job Zone 4 (Bachelor's, 1.50×)</b>, DROPS in Zone 5 (advanced degrees, 0.58×) & Zone 1 (physical). <b>57% Augmentative</b> (Task Iteration, Learning, Validation [smallest, mostly translation]) vs. <b>43% Automative</b> (Directive + <b>Feedback Loop</b> [coding/debugging error relay]).",
          "<b>Dellermann et al. (2019 — Hybrid Intelligence):</b> Combines <b>heterogeneous</b> agents (Human System 1 intuition/empathy/common sense + AI System 2 analytic/probabilistic speed) → <b>superior results</b> neither gets alone + <b>bidirectional continuous learning</b> (unlike 1-way human-in-the-loop ML or homogeneous Collective Intelligence). Goal: <b>calibrate trust</b> (balance trust & distrust), NOT maximize trust!"
        ],
        ru: "<b>Crowston & Bolici (2019)</b>: автоматизация задач ≠ автоматизация всей работы; 3 уровня автоматизации (Decision Support → Blended → Complete Automation). <b>Crowston & Bolici (2025)</b>: выравнивание = deskilling; преимущество экспертов держится на <b>проверке и редактировании ответов</b>, а не на промптинге! <b>Handa et al. (2025, Anthropic)</b>: 4 млн чатов Claude — <b>57% аугментация</b> (Task Iteration, Learning, Validation) vs <b>43% автоматизация</b> (Directive + Feedback Loop); пик в Job Zone 4 (бакалавры), а НЕ Zone 5! <b>Dellermann (2019)</b>: Hybrid Intelligence = разнородные агенты (человек + ИИ) с двусторонним обучением и калибровкой доверия.",
        trap_en: "3 HUGE TRAPS: (1) Handa 2025: 'Feedback Loop' is AUTOMATIVE (43%), NOT Augmentative! Peak is Job Zone 4, NOT 5! (2) Dellermann 2019: Collective Intelligence = HOMOGENEOUS agents; Hybrid Intelligence = HETEROGENEOUS agents! (3) C&B 2025: Evaluation — NOT prompting — maintained expert skill!",
        trap_ru: "3 ЖЁСТКИЕ ЛОВУШКИ: (1) В Handa 2025 Feedback Loop — это AUTOMATIVE (43%), а пик — Job Zone 4! (2) Collective = однородные агенты, Hybrid = разнородные (человек + ИИ)! (3) У C&B 2025 экспертов спасала оценка/правка вывода, а НЕ промптинг!"
      },
      {
        title_en: "The Automation–Augmentation Paradox & AI Organizational Challenges (AI Handout)",
        title_ru: "Парадокс автоматизации–аугментации и организационные риски ИИ",
        en: [
          "<b>Not either/or — a Duality:</b> <b>Sequential duality</b> (across time: start with augmentation → humans train AI → automate → <i>concept drift</i> breaks AI → humans return to augment/retrain) + <b>Simultaneous duality</b> (across space: same routine automates CV screening while augmenting interviews). Human-in-the-loop = <b>Auditing</b> (check accuracy) + <b>Altering</b> (modify model/prompts).",
          "<b>Gulf of Envisioning:</b> Gap between user intent and getting great GenAI output — 3 sub-gaps: <i>capability gap</i>, <i>instruction gap</i>, <i>intentionality gap</i>.",
          "<b>Overhead Paradox & Ironies of Automation:</b> Checking/auditing AI outputs can take MORE cognitive effort than doing the task manually ('clumsy automation' eases easy tasks but overloads humans on complex high-stakes ones).",
          "<b>Trust Calibration Failures:</b> <b>Automation Bias</b> (blind over-reliance / complacency) vs. <b>Algorithm Aversion</b> (rejecting accurate AI after seeing minor errors).",
          "<b>Governance & Human Toll:</b> <b>Phantom accountability</b> (black-box AI decides, but human gets legally blamed!), <b>Algorithmic management / Digital Taylorism</b> ('algorithmic cage'), <b>Work alienation</b> (AI awareness depletes resources → <b>knowledge hiding</b> & <b>employee expediency</b>), <b>Ghost work</b> (hidden low-wage data labelers)."
        ],
        ru: "Автоматизация и аугментация не взаимоисключают друг друга: они связаны <b>во времени</b> (аугментация → обучение ИИ → автоматизация → при смене условий / concept drift человек снова возвращается) и <b>в пространстве</b> (в одном процессе часть шагов автоматизирована, соседние — аугментированы). Главные риски: <b>Gulf of Envisioning</b> (трудно сформулировать промпт под цель), <b>Overhead Paradox</b> (проверять ИИ тяжелее, чем сделать самому), <b>Automation Bias</b> (слепое доверие) vs <b>Algorithm Aversion</b> (отказ от точного ИИ), <b>Phantom Accountability</b> (чёрный ящик решил, а отвечает человек), <b>Digital Taylorism</b> и <b>Knowledge Hiding</b>.",
        trap_en: "Know the exact pair of opposites: Automation Bias (over-reliance) ↔ Algorithm Aversion (under-reliance/neglect). And 'Human-in-the-loop' = Auditing + Altering.",
        trap_ru: "Запомни пару противоположностей: Automation Bias (слепое доверие) ↔ Algorithm Aversion (недоверие и отказ от хорошего ИИ)."
      }
    ]
  },
  {
    id: "w5-crypto-skills",
    week: "Week 5",
    badge: "Crypto & AI Skills",
    title_en: "Cryptography, Blockchain, Bitcoin & AI Impact on Skill Development",
    title_ru: "Криптография, блокчейн, биткоин и влияние ИИ на развитие навыков",
    cards: [
      {
        title_en: "Cryptography, Encryption & Digital Signatures",
        title_ru: "Криптография, шифрование и цифровые подписи",
        en: [
          "<b>Encryption:</b> Scrambling the content of a text/file so it <b>cannot be read without the proper decryption key</b>. Protects <i>confidentiality</i>.",
          "<b>Hash function (e.g., SHA-256):</b> One-way mathematical fingerprint of data. Tiny change in input → completely different hash. Used to chain blocks together immutably.",
          "<b>Asymmetric Digital Signature (e.g., ECDSA):</b> Sender signs hash with their <b>private key</b>; anyone can verify authenticity with the sender's <b>public key</b> (proves ownership & integrity)."
        ],
        ru: "<b>Encryption (шифрование)</b> — перемешивание содержимого так, чтобы его нельзя было прочитать без ключа расшифровки. <b>Хеш (SHA-256)</b> — односторонний «отпечаток» данных (поменял 1 букву — хеш полностью другой). <b>Цифровая подпись</b>: подписываешь <i>приватным</i> ключом, все проверяют <i>публичным</i>.",
        trap_en: "Real Exam Q12: Encryption is NOT 'using a VPN' and NOT 'sending via a trusted courier' — it is scrambling content so it needs a decryption key!",
        trap_ru: "Экзамен Q12: Encryption — это НЕ VPN и НЕ «надёжный канал», а именно scrambling содержимого + ключ расшифровки!"
      },
      {
        title_en: "Bitcoin (Nakamoto, 2008) & Blockchain Survey (Zheng et al., 2018)",
        title_ru: "Биткоин (Nakamoto, 2008) и архитектура блокчейна (Zheng et al., 2018)",
        en: [
          "<b>What is Blockchain?</b> A <b>distributed ledger of facts replicated across computers in a peer-to-peer network</b>, where blocks are cryptographically linked via parent hashes (first = <i>genesis block</i>). <b>Blockchain ≠ Bitcoin</b> (Bitcoin is just one application!). More nodes = <b>MORE robust</b>.",
          "<b>How Bitcoin Solves Double-Spending (Nakamoto 2008):</b> Electronic coin = chain of digital signatures. To stop spending the same coin twice without a bank: broadcast all transactions publicly + pack into a <b>timestamp chain</b> + secure via <b>Proof-of-Work (PoW)</b> (Hashcash: find a <b>nonce</b> giving leading zero bits in SHA-256 → <b>one-CPU-one-vote</b>, NOT one-IP-one-vote!). The <b>longest chain</b> wins. <b>Merkle Tree</b> lets nodes prune old transactions & enables <b>SPV</b> (headers + Merkle branch). Limited supply → <b>deflationary / inflation-free</b> (later miners earn transaction fees).",
          "<b>4 Characteristics (Zheng 2018):</b> <b>Decentralisation</b>, <b>Persistency</b> (tamper-resistant), <b>Anonymity</b> (pseudonymous addresses — NOT perfect privacy!), <b>Auditability</b> (verifiable timestamps).",
          "<b>3 Types:</b> <b>Public</b> (permissionless, decentralized, nearly immutable, low efficiency — Bitcoin), <b>Consortium</b> (permissioned, selected nodes, partial centralization, high efficiency — Hyperledger), <b>Private</b> (permissioned, one organization, centralized, high efficiency).",
          "<b>Consensus Protocols (Zheng Table 2):</b> <b>PoW</b> (open, high energy, `<25%` adversary due to selfish mining), <b>PoS</b> (open, partial energy, <i>direct democratic</i>, `<51%`), <b>DPOS</b> (open, partial energy, <i>representative democratic</i>), <b>PBFT & Tendermint</b> (<b>permissioned</b>, energy-saving, `<33.3%` faulty nodes; Tendermint locks coins), <b>Ripple</b> (open, UNL 80% agreement / `<20%` faulty).",
          "<b>3 Core Challenges:</b> (1) <b>Scalability</b> (Bitcoin ~1MB / 10min ≈ <b>7 tx/sec</b>; fixes: mini-blockchain, Bitcoin-NG), (2) <b>Privacy leakage</b> (transactions linkable to IPs; fixes: Mixing, <b>Zerocoin</b> hides origin, <b>Zerocash zk-SNARKs</b> hides amounts & balances), (3) <b>Selfish mining</b> (Eyal & Sirer: profitable at <b>25%</b> hash power!)."
        ],
        ru: "<b>Блокчейн</b> — распределённый P2P-реестр криптографически связанных блоков (≠ только Биткоин; больше узлов = выше надёжность!). <b>Nakamoto (2008)</b> решил проблему <b>двойной траты (double-spending)</b> без банка через: публичную трансляцию + цепочку таймстемпов + <b>Proof-of-Work</b> (поиск nonce под SHA-256, <b>one-CPU-one-vote</b>, побеждает самая длинная цепь). <b>Zheng (2018)</b>: 4 свойства (децентрализация, персистентность, анонимность, аудитируемость); 3 типа (Public / Consortium / Private); 3 проблемы (масштабируемость ~7 tx/sec, утечка приватности, selfish mining от 25%).",
        trap_en: "TRAPS: (1) Even a >50% Bitcoin attacker CANNOT print new coins or steal others' coins — they can ONLY reverse their own recent spend! (2) Real Exam Q13: Bitcoin has LIMITED supply (NOT inflationary, NOT gold-backed, NOT unlimited!). (3) In Zheng Table 2, PoW tolerates <25% (selfish mining), and PoS/DPOS energy saving is 'Partial'!",
        trap_ru: "ЛОВУШКИ: (1) Атакующий с >50% мощности НЕ может напечатать монеты или украсть чужие — только отменить свой недавний платёж! (2) Q13: Bitcoin децентрализован и ограничен по эмиссии (НЕ инфляционный!). (3) У Zheng PoW держит <25% из-за selfish mining."
      },
      {
        title_en: "5 Phases of AI Evolution (AI Handout Ch. 5.2)",
        title_ru: "5 этапов эволюции ИИ",
        en: [
          "<b>Phase 1 (Pre-1950s–1980s) Symbolic AI:</b> Dartmouth 1956, handcrafted rules (HKS, Prolog/Lisp, IBM Deep Blue). Brittle + 'knowledge acquisition bottleneck' → <b>AI winters</b>.",
          "<b>Phase 2 (1980s–2000s) Machine Learning:</b> Backpropagation revived neural networks; statistical/probabilistic NLP replaced rigid grammar rules.",
          "<b>Phase 3 (2010s) Deep Learning & Big Data:</b> Internet data + GPUs + deep nets → beat humans on vision/speech (mostly discriminative/analytical).",
          "<b>Phase 4 (2020s) Generative AI & Foundation Models:</b> Transformer (2017), LLMs, ChatGPT (Nov 2022) → shifted from analyzing to creating (System 1, hallucinations).",
          "<b>Phase 5 (Present/Future) Agentic AI & Large Reasoning Models:</b> System 2 reasoning (CoT, MCTS, RLHF, PRMs) + autonomous tool-using partners."
        ],
        ru: "1) Символьный ИИ (правила вручную, Deep Blue → «зимы ИИ») → 2) Machine Learning (backpropagation, статистика) → 3) Deep Learning (2010-е: Big Data + GPU) → 4) Generative AI (2020-е: Transformer, ChatGPT, Система 1) → 5) Agentic AI и Reasoning-модели (Система 2, автономные агенты).",
        trap_en: "Know why Phase 1 led to AI winters: 'knowledge acquisition bottleneck' and brittleness on ambiguous real-world tasks.",
        trap_ru: "Запомни причину «зим ИИ» в Фазе 1: жёсткие правила не справлялись с неоднозначностью реального мира (knowledge acquisition bottleneck)."
      },
      {
        title_en: "Skill Acquisition Theory & The Performance Leveling Effect (Varone, Bolici & Crowston, 2025)",
        title_ru: "Теория освоения навыков и эффект выравнивания (Varone, Bolici & Crowston, 2025 — статья самих преподавателей!)",
        en: [
          "<b>3-Stage Skill Acquisition Theory (Anderson / DeKeyser):</b> (1) <b>Declarative knowledge</b> ('knowledge THAT' — conscious facts, fragile!), (2) <b>Proceduralization via deliberate practice</b> ('knowledge HOW' — power law learning curve), (3) <b>Automatization / Overlearning</b> (fast procedural memory — <b>resists skill decay!</b>). <i>Novices with only declarative knowledge risk complete skill loss!</i>",
          "<b>Dreyfus (2004) 5 Expertise Stages:</b> (1) <b>Novice</b> (context-free rules, detached), (2) <b>Advanced Beginner</b> (situational guidelines), (3) <b>Competent</b> (plans/perspectives + <b>emotional involvement</b> in success/failure — crucial for growth!), (4) <b>Proficient</b> (intuitively sees what matters, still consciously deliberates action), (5) <b>Expert</b> (intuitively knows BOTH what & how).",
          "<b>3 Zones (AI Capability vs. Human Skill):</b> (1) <b>Human Substitution Area</b> (`AI > Human`) → high risk of <b>skill development failure</b> (hits <b>novices</b> hardest!); (2) <b>Uncertainty Area</b> (`AI ≈ Human`) → mixed/ambiguous; (3) <b>Human Augmentation Area</b> (`AI < Human`) → <b>experts</b> offload simple subtasks and upskill on complex ones.",
          "<b>3 Flagship Phenomena (MUST KNOW FOR EXAM!):</b><br>• <b>AI-Performance Leveling Effect (AI-PLE):</b> AI gives novices 'AI-added expertise', boosting them close to expert performance (P1 → P2) — <b>Short-Term Gain</b>, narrows novice–expert gap.<br>• <b>Augmentation–Deskilling Paradox (ADP):</b> Relying on AI for basic tasks lets novices skip deliberate practice & proceduralization → <b>Long-Term Pain</b> (failure to build foundational skills needed to become future experts!).<br>• <b>AI Capability Loss:</b> Gap between optimal AI output (P2) and actual suboptimal output (P3) when users lack domain skill, <b>effective prompting</b> (problem decomposition), or <b>critical output evaluation</b>. <b>Novices suffer MORE AI Capability Loss than experts!</b>"
        ],
        ru: "<b>Статья самих преподавателей курса (Varone & Bolici)!</b><br>• <b>3 этапа навыка</b>: Декларативное («знаю ЧТО», хрупкое у новичков) → Процедурализация через осознанную практику («знаю КАК») → Автоматизация / overlearning (устойчиво к забыванию).<br>• <b>5 стадий Dreyfus</b>: Novice → Advanced Beginner → Competent (впервые появляется <b>эмоциональная вовлечённость</b>!) → Proficient → Expert.<br>• <b>3 главных феномена</b>: (1) <b>AI-PLE (эффект выравнивания)</b> — ИИ даёт новичкам «добавленную экспертизу», они работают почти как профи (быстрая выгода); (2) <b>Парадокс Augmentation–Deskilling (ADP)</b> — новички пропускают практику на базовых задачах и не становятся экспертами в будущем (долгосрочная боль); (3) <b>AI Capability Loss</b> — потеря части потенциала ИИ из-за нехватки знаний, умения декомпозировать промпты и критически оценивать ответы (новички теряют БОЛЬШЕ экспертов!).",
        trap_en: "HIGHEST EXAM PROBABILITY: Notice the double twist for novices — novices get the BIGGEST leveling boost (AI-PLE), YET ALSO suffer the BIGGEST skill development failure risk AND the BIGGEST AI Capability Loss!",
        trap_ru: "МАКСИМАЛЬНЫЙ ШАНС НА ЭКЗАМЕНЕ: запомни двойной парадокс для новичков — у них САМЫЙ большой эффект выравнивания (AI-PLE), но и САМЫЙ высокий риск не развить навыки (ADP) + САМАЯ большая потеря потенциала ИИ (AI Capability Loss)!"
      }
    ]
  },
  {
    id: "w6-bm-doi",
    week: "Week 6",
    badge: "BM, Ind 5.0 & DoI",
    title_en: "Business Models, Value Configurations, Industry 5.0 & Diffusion of Innovation",
    title_ru: "Бизнес-модели, конфигурации ценности, Индустрия 5.0 и диффузия инноваций",
    cards: [
      {
        title_en: "Business Models, BMC & Org Design (Fjeldstad & Snow 2018; Osterwalder & Pigneur)",
        title_ru: "Бизнес-модель, BMC и дизайн организации",
        en: [
          "<b>Fjeldstad & Snow (2018):</b> Based on Drucker (1954) & Forrester (1958). A business model has <b>5 core elements</b>: (1) Customers, (2) Value propositions, (3) Product/service offerings, (4) Value creation mechanisms, (5) Value appropriation mechanisms. <b>2 discourses:</b> <i>Operational</i> (how the firm creates & captures value today) vs. <i>Dynamic</i> (how it adapts BM over time). <b>Value configuration</b> is a contingency variable linking business model to <b>organization design</b>.",
          "<b>Business Model Canvas (Osterwalder & Pigneur — 9 Building Blocks):</b><br>• <i>Customer / Value side (Right):</i> <b>Customer Segments</b>, <b>Value Propositions</b> (center), <b>Channels</b>, <b>Customer Relationships</b>, <b>Revenue Streams</b>.<br>• <i>Infrastructure / Cost side (Left):</i> <b>Key Resources</b>, <b>Key Activities</b>, <b>Key Partnerships</b>, <b>Cost Structure</b>."
        ],
        ru: "<b>Fjeldstad & Snow (2018)</b>: 5 элементов бизнес-модели (клиенты, ценностное предложение, продукт/услуга, создание ценности, присвоение/монетизация ценности); 2 аспекта — операционный и динамический; конфигурация ценности напрямую определяет дизайн организации. <b>BMC (Osterwalder & Pigneur)</b>: 9 блоков — справа ценность и клиенты (Сегменты, ЦП, Каналы, Отношения, Доходы), слева инфраструктура (Ключевые ресурсы, активности, партнёры, Издержки).",
        trap_en: "Remember the 9 BMC blocks cleanly: Right brain = Value & Revenue (CS, VP, CH, CR, R$); Left brain = Efficiency & Cost (KR, KA, KP, C$).",
        trap_ru: "Лайфхак для BMC: правая половина — про эмоции/ценность/доходы, левая — про логику/инфраструктуру/издержки."
      },
      {
        title_en: "Value Chain vs. Value Shop vs. Value Network (Stabell & Fjeldstad, 1998)",
        title_ru: "Три конфигурации ценности: Chain, Shop, Network (Stabell & Fjeldstad, 1998)",
        en: [
          "Built on <b>Thompson's (1967) 3 technologies</b> — Porter's Value Chain does NOT fit all industries (e.g., hospitals or banks)!",
          "<b>1. Value Chain</b> (<i>Long-linked</i> tech): <b>Transforms inputs into standardized products</b>. Logic: <b>Sequential</b> (Inbound logistics → Operations → Outbound → Marketing → Service). Drivers: Scale & capacity utilization. <i>Examples: Factory, car maker.</i>",
          "<b>2. Value Shop</b> (<i>Intensive</i> tech): <b>Solves unique customer problems</b>. Logic: <b>Cyclical / spiralling</b> (Problem-finding → Problem-solving → Choice → Execution → Control/Evaluation). Key value driver: <b>Reputation</b>. <i>Examples: Consulting firm, hospital, law firm.</i>",
          "<b>3. Value Network</b> (<i>Mediating</i> tech): <b>Links interdependent customers</b> (direct/indirect exchanges). Logic: <b>Simultaneous / parallel</b> (Network promotion & contract mgmt, Service provisioning, Infrastructure operation). Drivers: <b>Scale & capacity utilization</b> (broad user base + safe/stable connection flow). <i>Examples: Telecom, bank, insurance, Uber, Airbnb.</i>"
        ],
        ru: "Основано на 3 технологиях Томпсона (1967).<br>• <b>Value Chain (Long-linked)</b>: превращает сырьё в продукт по цепочке (последовательно). Пример: завод.<br>• <b>Value Shop (Intensive)</b>: <b>решает уникальные проблемы клиента</b> (циклично/спирально; главный драйвер — репутация). Пример: консалтинг, больница.<br>• <b>Value Network (Mediating)</b>: <b>связывает клиентов друг с другом</b> (параллельно; важна широкая база пользователей и надёжный поток связей). Пример: телеком, банк, маркетплейс.",
        trap_en: "REAL EXAM Q4 & Q9: 'Solving customer problems' = Value SHOP! 'Facilitating relationships among customers' = Value NETWORK! Trap: 'Every digital business is a Value Network' is FALSE!",
        trap_ru: "ЭКЗАМЕН Q4 и Q9: решение проблем клиента = Value SHOP; связывание клиентов = Value NETWORK! Ловушка: «любой цифровой бизнес — это Value Network» — НЕВЕРНО!"
      },
      {
        title_en: "IoT & Industry 5.0 (Leng et al., 2022)",
        title_ru: "Интернет вещей (IoT) и Индустрия 5.0 (Leng et al., 2022)",
        en: [
          "<b>Evolution:</b> 1.0 (Steam) → 2.0 (Electricity / mass assembly) → 3.0 (IT / automation) → <b>4.0</b> (IoT + Cyber-Physical Systems [IT+OT], tech-driven mass customization & profit, neglecting human/social metrics) → <b>5.0</b> (<b>value-driven</b> symbiotic Human-Cyber-Physical Systems).",
          "<b>3 Leading Characteristics (Core Values) of Industry 5.0:</b> (1) <b>Human-centricity</b> (worker well-being & human-robot collaboration at the center — NOT replacing all humans!), (2) <b>Sustainability</b> (green, circular, low-carbon), (3) <b>Resiliency</b> (robust against shocks/disruptions).",
          "<b>Tri-dimension Architecture:</b> Technical dimension, Reality dimension, Application dimension."
        ],
        ru: "Индустрия 4.0 фокусировалась на технологиях, автоматизации и прибыли (IoT, киберфизические системы). <b>Индустрия 5.0 (Leng et al., 2022)</b> — ценностно-ориентированный сдвиг к симбиозу человека и машин. <b>3 главных столпа</b>: <b>Human-centricity</b> (благополучие человека и коллаборация, а НЕ полная замена роботами!), <b>Sustainability</b> (экологичность) и <b>Resiliency</b> (устойчивость к кризисам).",
        trap_en: "Industry 5.0 does NOT remove humans or replace Industry 4.0 tech — it puts human well-being, sustainability & resilience at the center of collaboration with smart tech.",
        trap_ru: "Ловушка: Индустрия 5.0 НЕ отменяет роботов/ИИ и НЕ убирает людей — она ставит человека, устойчивость и экологию в центр работы с технологиями."
      },
      {
        title_en: "Diffusion of Innovation Theory (Rogers, 1983 Ch. 1 & Varone Slides)",
        title_ru: "Теория диффузии инноваций (Rogers, 1983 гл. 1 и слайды Varone)",
        en: [
          "<b>Core Definition:</b> Diffusion is a <b>special kind of communication</b> about new ideas — the process by which <b>(1) an innovation</b> is communicated through <b>(2) certain channels</b> over <b>(3) time</b> among members of <b>(4) a social system</b>. What matters is <b>PERCEIVED newness</b> (not objective newness!). Newness creates <b>uncertainty</b>; information reduces uncertainty.",
          "<b>5 Innovation Attributes:</b> (1) <b>Relative advantage</b> (better than before — economic, prestige, convenience), (2) <b>Compatibility</b> (fits values, past experience, needs), (3) <b>Complexity</b> (hard to understand/use — <i>SLOWS adoption!</i>), (4) <b>Trialability</b> (can test on limited basis → reduces uncertainty), (5) <b>Observability</b> (results visible to peers → triggers peer discussion/contagion).",
          "<b>Communication Channels:</b> <b>Homophily</b> (similar people communicate more effectively, risk: echo chambers) vs. <b>Heterophily</b> (different people — some heterophily is <i>required</i> to pass new ideas across groups / strength of weak ties).",
          "<b>Time (3 aspects):</b><br>• <b>5 Decision Stages:</b> Knowledge → Persuasion → Decision (Adopt/Reject) → Implementation → Confirmation.<br>• <b>5 Adopter Categories:</b> Innovators → Early Adopters → Early Majority → Late Majority → Laggards.<br>• <b>Rate of adoption:</b> Follows an <b>S-shaped curve</b>.<br>• <b>3 Innovation-Decision Types:</b> <b>Optional</b> (individual), <b>Collective</b> (consensus, all conform), <b>Authoritative</b> (few with power/status).",
          "<b>Social System:</b> <b>Structure</b> (patterned arrangements), <b>System Norms</b> (range of tolerable behavior serving as a standard — <b>NOT legally binding!</b>), <b>Opinion Leaders</b> (<i>informal</i> influence; more exposed to external comm, more cosmopolite, higher status, more innovative) & <b>Change Agents</b>. Consequences: Desirable/Undesirable, Anticipated/Unanticipated, Direct/Indirect."
        ],
        ru: "<b>Диффузия (Rogers 1983)</b> — особый вид <b>коммуникации</b> об идеях, которые <b>воспринимаются как новые</b> (важна субъективная новизна, она создаёт неопределённость). <b>4 элемента</b>: Инновация, Каналы (гомофилия = похожие легче общаются, гетерофилия = нужны отличия, чтобы пришло новое!), Время (5 этапов решения: Knowledge → Persuasion → Decision → Implementation → Confirmation; 5 категорий adopters от Innovators до Laggards; S-кривая; 3 типа решений: Optional/Collective/Authoritative), Социальная система.<br><b>5 свойств инновации</b>: Relative advantage, Compatibility, Complexity (тормозит!), Trialability (можно попробовать), Observability (видно другим).<br><b>System norms</b> — допустимые стандарты поведения (НЕ закон!). <b>Opinion leaders</b> — неформальные лидеры (космополитичнее, выше статус, инновационнее).",
        trap_en: "REAL EXAM Q6 & Q10: (1) Diffusion = special kind of COMMUNICATION (do NOT pick the TAM option about PU & PEOU!). (2) System's norms = tolerable behavior standard, NOT legally binding! (3) Complexity is the ONLY attribute negatively related to adoption!",
        trap_ru: "ЭКЗАМЕН Q6 и Q10: (1) Rogers = особый вид КОММУНИКАЦИИ (не путай с TAM — PU/PEOU!). (2) System's norms — это стандарт допустимого поведения, а НЕ юридический закон! (3) Complexity — единственное свойство, которое ЗАМЕДЛЯЕТ диффузию."
      }
    ]
  },
  {
    id: "w7-tam",
    week: "Week 7",
    badge: "TAM & UTAUT",
    title_en: "Technology Acceptance: TAM (Davis) & UTAUT (Venkatesh et al.)",
    title_ru: "Принятие технологий: модели TAM и UTAUT",
    cards: [
      {
        title_en: "Diffusion (Macro) vs. Acceptance (Micro) & Original TAM (Davis, 1989 / '1981')",
        title_ru: "Связь диффузии и принятия + оригинальная модель TAM (Davis)",
        en: [
          "<b>Connection:</b> <b>Rogers (DoI)</b> explains the <i>macro/social</i> spread of an innovation across a social system over time. <b>TAM (Davis)</b> zooms into the <i>micro/individual</i> psychological decision to accept and use a specific IT system.",
          "<b>Perceived Usefulness (PU):</b> <i>'The degree to which a person believes that using a particular system would <b>enhance his or her job performance</b>.'</i>",
          "<b>Perceived Ease of Use (PEOU):</b> <i>'The degree to which a person believes that using a particular system would be <b>free of effort</b>.'</i>",
          "<b>Key Empirical Finding (Davis 1989, 152 users, 2 studies):</b> Both PU and PEOU correlate with usage, but <b>PU is a SIGNIFICANTLY STRONGER predictor</b> (r = .63 / .85) than PEOU (r = .45 / .59). Moreover, <b>PEOU acts as a causal antecedent to PU</b> (an easier system feels more useful — no amount of ease-of-use saves a useless tool!)."
        ],
        ru: "Rogers (DoI) смотрит на <i>макро-уровень</i> (как инновация расходится по обществу), а TAM (Davis) — на <i>микро-уровень</i> (почему конкретный человек принимает или отвергает технологию).<br>• <b>PU (Perceived Usefulness)</b> = вера, что система <b>улучшит качество работы</b>.<br>• <b>PEOU (Perceived Ease of Use)</b> = вера, что системой <b>легко пользоваться (free of effort)</b>.<br>Важнейший вывод Davis: <b>PU влияет на использование СИЛЬНЕЕ, чем PEOU</b>, а PEOU влияет на использование в основном через PU (удобная, но бесполезная система всё равно провалится).",
        trap_en: "REAL EXAM Q9 TRAP: They swap the definitions of PU and PEOU! Memorize: PU = job PERFORMANCE; PEOU = FREE OF EFFORT (NOT 'fun', NOT 'meets expectations'). Note: syllabus calls the file Davis (1981), actual MISQ publication is Davis (1989) — same paper!",
        trap_ru: "ЭКЗАМЕН Q9: вечная подмена определений! PU = job PERFORMANCE (польза в работе), PEOU = FREE OF EFFORT (без лишних усилий — не 'fun'!). В силлабусе файл назван Davis (1981), реальный год статьи — 1989."
      },
      {
        title_en: "UTAUT — Unified Theory of Acceptance & Use of Technology (Venkatesh et al., 2003)",
        title_ru: "UTAUT — объединённая теория принятия технологий (Venkatesh et al., 2003)",
        en: [
          "<b>Why UTAUT?</b> Reviewed & compared <b>8 competing models</b> (TRA, TAM, Motivational Model, TPB, C-TAM-TPB, MPCU, IDT [Rogers], Social Cognitive Theory) which individually explained 17–53% of variance. Unified them into <b>UTAUT</b> → explains <b>~70% of variance</b> (adjusted R² = 69–70%)!",
          "<b>4 Core Determinants:</b><br>1. <b>Performance Expectancy (PE)</b> (≈ PU / Relative advantage) → strongest predictor of <b>Behavioral Intention</b>.<br>2. <b>Effort Expectancy (EE)</b> (≈ PEOU / Complexity) → drives <b>Behavioral Intention</b> (stronger early on, fades with experience).<br>3. <b>Social Influence (SI)</b> (subjective norm: important others think you should use it) → drives <b>Behavioral Intention</b> (mainly in <b>mandatory</b> settings, early experience!).<br>4. <b>Facilitating Conditions (FC)</b> (org & technical infrastructure supports use) → drives <b>USE BEHAVIOR DIRECTLY</b> (does <b>NOT</b> significantly affect Behavioral Intention!).",
          "<b>4 Moderators:</b> <b>Gender</b>, <b>Age</b>, <b>Experience</b>, and <b>Voluntariness of Use</b>."
        ],
        ru: "Venkatesh et al. (2003) объединили <b>8 разных моделей</b> (включая TAM и IDT Роджерса) в одну <b>UTAUT</b>, подняв объясняемую дисперсию с 17–53% до <b>~70%</b>.<br><b>4 фактора</b>: Performance Expectancy (ожидаемая польза), Effort Expectancy (лёгкость), Social Influence (давление окружения — важно в обязательных/mandatory условиях) — эти 3 влияют на <b>Намерение (Intention)</b>. А 4-й фактор <b>Facilitating Conditions</b> (техподдержка/инфраструктура) влияет <b>НАПРЯМУЮ на реальное использование (Use Behavior)</b>, а НЕ на намерение!<br><b>4 модератора</b>: Пол, Возраст, Опыт, Добровольность (Voluntariness).",
        trap_en: "CLASSIC UTAUT MCQ TRAPS: (1) Facilitating Conditions affects USE BEHAVIOR directly, NOT Behavioral Intention! (2) Social Influence matters mainly in MANDATORY settings (not voluntary). (3) UTAUT unifies 8 models and hits ~70% R².",
        trap_ru: "ЛОВУШКИ UTAUT: (1) Facilitating Conditions влияет напрямую на Use Behavior, а НЕ на Intention! (2) Social Influence сильнее в mandatory-среде. (3) Объединяет 8 моделей → R² ≈ 70%."
      }
    ]
  },
  {
    id: "w8-platforms",
    week: "Week 8",
    badge: "Platforms & Cases",
    title_en: "AS-IS vs. TO-BE Case Analysis, Pipelines → Platforms & Network Effects",
    title_ru: "Анализ кейсов (AS-IS vs TO-BE), переход от конвейеров к платформам и сетевые эффекты",
    cards: [
      {
        title_en: "Pipelines vs. Platforms & 3 Strategic Shifts (Van Alstyne et al. 2016; Parker et al. 2016)",
        title_ru: "Конвейеры (Pipelines) vs Платформы и 3 стратегических сдвига",
        en: [
          "<b>Pipeline business:</b> Linear value chain (inputs → transform → push product to customer). Driven by <b>supply-side economies of scale</b> (lower unit cost at scale). Example: traditional hotel (Marriott), taxi fleet, Nokia.",
          "<b>Platform business:</b> Connects external <b>producers</b> and <b>consumers</b> in high-value exchanges (two-sided / multi-sided markets). Chief assets = <b>information, interactions & community</b>. Driven by <b>demand-side economies of scale = Network Effects</b>. Example: Apple iPhone + App Store (captured 92% of mobile industry profits by 2015!), Airbnb, Uber, Alibaba.",
          "<b>3 Key Shifts (Pipeline → Platform):</b><br>1. <b>From Resource Control → Resource Orchestration</b> (network of users & their cars/rooms/apps is the hard-to-copy asset, not owned inventory).<br>2. <b>From Internal Optimization → External Interaction</b> (value comes from facilitating external exchanges; <b>'Networks invert the firm'</b> — turning the firm inside out!).<br>3. <b>From Customer Value → Ecosystem Value</b> (maximize total circular ecosystem value, sometimes subsidizing one side to attract the other).",
          "<b>4 Ecosystem Roles:</b> <b>Owners</b> (control IP & governance), <b>Providers</b> (user interface, e.g., Android phone makers), <b>Producers</b> (create offerings), <b>Consumers</b> (use offerings). Note: roles can swap (<i>accretive</i>, e.g., Uber rider becomes driver) or turn hostile (<i>depletive</i>, e.g., Zynga leaving Facebook, Netflix extracting value from telecoms)."
        ],
        ru: "<b>Pipeline (конвейер)</b> — линейная цепочка (сделал → продал), держится на <i>supply-side economies of scale</i> (снижение себестоимости). <b>Платформа</b> связывает производителей и потребителей, держится на <i>demand-side economies of scale</i> (<b>сетевые эффекты</b>). Когда платформа заходит на рынок конвейера, платформа почти всегда побеждает (Apple iPhone + App Store забрал 92% прибыли рынка у Nokia!).<br><b>3 сдвига</b>: (1) Контроль ресурсов → Оркестрация ресурсов; (2) Внутренняя оптимизация → Внешние взаимодействия («сети выворачивают фирму наизнанку»); (3) Ценность одного клиента → Ценность всей экосистемы.<br><b>4 роли</b>: Owner, Provider, Producer, Consumer.",
        trap_en: "Firms CAN be BOTH pipeline and platform (e.g., Apple sells iPhone hardware [pipeline] + runs App Store [platform]). Porter's 5 Forces treats external actors as depletive; on platforms they can be ACCRETIVE (value-adding)!",
        trap_ru: "Ловушка: фирма может быть одновременно pipeline И platform (пример — Apple: железо + App Store). У Портера внешние силы «отбирают» ценность (depletive), а на платформах часто ДОБАВЛЯЮТ (accretive)!"
      },
      {
        title_en: "Core Interaction, 4 Network Effects, Governance & Metrics",
        title_ru: "Ядро взаимодействия, 4 типа сетевых эффектов, управление и метрики",
        en: [
          "<b>Core Interaction (Parker Ch. 3):</b> The #1 exchange creating value — defined by <b>3 elements</b>: <b>Participants</b> + <b>Value Unit</b> (most crucial!) + <b>Filter</b> (delivers right value unit to right user). Platform performs <b>3 functions</b>: <b>Pull</b> (attract users, solve chicken-and-egg), <b>Facilitate</b> (tools/rules that lower friction), <b>Match</b> (data-driven pairing).",
          "<b>4 Types of Network Effects:</b><br>• <b>Positive same-side:</b> more users on Side A help Side A (WhatsApp, Xbox gamers).<br>• <b>Negative same-side:</b> too many sellers/drivers compete with each other → congestion.<br>• <b>Positive cross-side:</b> more drivers → shorter wait for riders → more riders → more earnings for drivers (Uber, Airbnb).<br>• <b>Negative cross-side:</b> too many ads/spam/bad listings drive consumers away (e.g., <b>Chatroulette</b> collapsed from unfettered access / noise!).",
          "<b>Cure for Negative Network Effects = Curation & Governance:</b> Balance <b>Open Architecture</b> (access to tools/APIs) vs. <b>Open Governance</b> (who sets rules & shares rewards). Too open = noise/collapse; too closed = no innovation. (Note: Rupert Murdoch killed <b>Myspace</b> by managing it top-down like a pipeline newspaper!)",
          "<b>4 Platform Metrics:</b> (1) <b>Interaction failure</b> ('no cars available' triggers downward spiral!), (2) <b>Engagement</b> (DAU/MAU), (3) <b>Match quality</b>, (4) <b>Negative network effects</b>.",
          "<b>AS-IS vs. TO-BE Case Method:</b> Map current business model/processes (AS-IS: linear bottlenecks, fixed assets, poor match) → redesign into TO-BE (core interaction, curation, network effects, data spillovers, clear governance)."
        ],
        ru: "<b>Core Interaction</b> состоит из 3 элементов: Участники + Единица ценности (Value Unit — главная!) + Фильтр; платформа делает 3 вещи: Pull, Facilitate, Match.<br><b>4 типа сетевых эффектов</b>: односторонние (+/-) и перекрёстные (+/-). Слишком открытая платформа без модерации тонет в «шуме» (пример: крах <b>Chatroulette</b>); лечится через <b>курирование (curation) и governance</b> (рейтинги, фильтры, правила). Пример провала менеджера-конвейерщика: Руперт Мёрдок убил <b>Myspace</b>, управляя им сверху вниз как газетой.<br><b>Новые метрики платформ</b>: Interaction failure, Engagement (DAU/MAU), Match quality, Negative network effects.",
        trap_en: "Ensure VALUE of core interactions BEFORE chasing VOLUME! Launch narrow (like Facebook at Harvard) then expand. And remember: Network effects ≠ brand effects or price cuts.",
        trap_ru: "Важный принцип: сначала качество/ценность ключевого взаимодействия, и только потом масштаб (пример: Facebook начинал только с Гарварда). Сетевые эффекты — это НЕ эффект бренда и НЕ скидки."
      }
    ]
  },
  {
    id: "w9-11-game",
    week: "Weeks 9 & 11",
    badge: "Prototyping & Applied",
    title_en: "Gamification, Prototyping, Cost of Late Failures, MVP, Double Diamond & HR/AI",
    title_ru: "Геймификация, прототипирование, цена поздних ошибок, MVP, Double Diamond и HR/ИИ",
    cards: [
      {
        title_en: "Prototyping, Cost of Late Failures & Managerial Game (Week 9)",
        title_ru: "Прототипирование, цена поздних ошибок и управленческая игра (Неделя 9)",
        en: [
          "<b>Why Gamification?</b> Managerial games simulate real organizational pressure (scarce time, scarce materials, coordination, leadership, communication) in a safe environment to expose hidden biases and group dynamics.",
          "<b>The Cost of Late Failures:</b> Fixing a mistake during early sketching/prototyping is cheap; discovering a flaw right before launch (or after building a full product) is <b>exponentially more expensive</b> and often fatal.",
          "<b>Classic Lesson (Marshmallow Challenge / Iterative Prototyping):</b> Teams that spend 90% of their scarce time debating one 'perfect plan' and test only at the last second usually collapse when putting the real constraint (the marshmallow) on top. Teams that build fast, crude prototypes from minute 1 fail cheaply, learn early, and win!",
          "<b>Group Dynamics under Scarcity:</b> Clear role coordination beats status-fighting ('invisible power struggles' waste time); psychological safety encourages testing assumptions early."
        ],
        ru: "<b>Геймификация и деловая игра</b> (как Marshmallow Challenge): в условиях жёсткого дефицита времени и ресурсов сразу видно, как работают команды. Главный урок — <b>цена поздней ошибки растёт экспоненциально</b>: команды, которые всё время планируют и проверяют гипотезу в последнюю секунду, терпят крах; выигрывают те, кто с 1-й минуты делает дешёвые прототипы и быстро учится на ранних ошибках.",
        trap_en: "Connect Week 9 directly to Lean Startup (MVP) and Design Thinking (Double Diamond) if asked an open question on prototyping or innovation process!",
        trap_ru: "На открытом вопросе про прототипирование обязательно свяжи это с MVP (Lean Startup) и Double Diamond — преподаватели обожают такие связки!"
      },
      {
        title_en: "Lean Startup (MVP), Double Diamond & Strategic Alignment (Past Exam Classics)",
        title_ru: "Lean Startup (MVP), Double Diamond и Strategic Alignment (частые вопросы с прошлых экзаменов)",
        en: [
          "<b>MVP — Minimum Viable Product (Eric Ries, Lean Startup):</b> <i>'A version of a new product that allows a team to collect the <b>maximum amount of validated learning</b> about customers with the <b>least effort</b>.'</i> Works through the <b>Build → Measure → Learn</b> loop (test hypotheses cheaply before big investment!).",
          "<b>Double Diamond (Design Thinking):</b> 4 alternating stages: <b>1. Discover (Diverge — explore problem)</b> → <b>2. Define (Converge — narrow problem)</b> → <b>3. Develop (Diverge — explore solutions)</b> → <b>4. Deliver (Converge — narrow to final solution)</b>. Notice: <b>Divergence = 1st & 3rd stages</b>; <b>Convergence = 2nd & 4th stages</b>!",
          "<b>Strategic Alignment / Business Ecosystem Framework:</b> The <b>first divergent phase</b> aims to let actors <b>share perspectives to identify/create shared ideas</b> (NOT to force immediate consensus or create manipulative coalitions!).",
          "<b>Applied AI & HR in Real Organizations (Week 11):</b> Real business AI projects fail when treated as pure IT rather than organizational redesign. Managers must align AI to specific high-value workflows, keep human oversight/accountability, redesign junior career paths to avoid deskilling, and manage change transparently."
        ],
        ru: "• <b>MVP (Eric Ries)</b> = минимальная версия продукта, дающая <b>максимум подтверждённого знания (validated learning) о клиентах с минимумом усилий</b> (цикл Build–Measure–Learn). Это НЕ просто эскиз и НЕ готовый продукт после огромных вложений!<br>• <b>Double Diamond</b>: 1) Discover (дивергенция — проблема) → 2) Define (конвергенция — проблема) → 3) Develop (дивергенция — решения) → 4) Deliver (конвергенция — решение). Дивергенция — <b>1-й и 3-й этапы</b>!<br>• <b>Strategic Alignment</b>: первая divergent-фаза нужна, чтобы акторы поделились взглядами и выявили общие идеи.",
        trap_en: "REAL EXAM Q8, Q10, Q11: (1) Double Diamond: Divergence = 1st & 3rd stages (NOT 1st for solutions!). (2) MVP: watch carefully if ALL options say 'sketch' or 'fully functional' → then answer is F/E (None of the other answers)! If one option has Eric Ries' exact 'validated learning + least effort' → pick THAT one!",
        trap_ru: "ЭКЗАМЕН Q8, Q10, Q11: (1) В Double Diamond дивергенция — 1-й (проблема!) и 3-й (решения!) шаги. (2) В вопросе про MVP читай внимательно: если нет слов 'validated learning + least effort' — это ловушка, ответ None of the other answers!"
      }
    ]
  }
];

window.DI_AUTHORS = [
  {
    id: "dumas2018",
    week: "Week 2–3",
    author: "Dumas et al. (2018)",
    title: "Fundamentals of Business Process Management (Ch. 1)",
    idea_en: "BPM is a continuous 6-phase discipline (Identify → Discover → Analyze → Redesign → Implement → Monitor) combining management & IT to optimize end-to-end processes.",
    idea_ru: "BPM — непрерывный 6-этапный цикл управления сквозными процессами (от идентификации и AS-IS до внедрения и мониторинга).",
    terms: ["6 BPM Lifecycle Phases", "5 Core Processes", "Ford–Mazda (500→120)", "BPR ⊂ BPM", "Change Mgmt + Automation"],
    trap_ru: "Events имеют 0 длительности; клиент может быть внутренним; Implementation = Change Mgmt + Automation (не только IT)."
  },
  {
    id: "vombrocke2011",
    week: "Week 2–3",
    author: "vom Brocke & Schmiedel (2011)",
    title: "Towards a Conceptualisation of BPM-Culture",
    idea_en: "BPM requires cultural fit with a supportive BPM culture — conceptualized via Schein's Culture Triad: 7 invisible BPM values + 8 visible structures + 4 visible actions.",
    idea_ru: "Без BPM-культуры процессный подход не взлетает. Триада культуры: 7 невидимых ценностей + 8 структур + 4 действия (необходимое, но не достаточное условие).",
    terms: ["Culture Triad", "7 BPM Values", "Customer = Effectiveness", "Leanness = Efficiency", "Cultural Fit"],
    trap_ru: "В статье 2011 года 7 ценностей (НЕ CERT — CERT вышел в 2013/14!). Process automation отнесена к Actions."
  },
  {
    id: "dooley1997",
    week: "Week 2",
    author: "Dooley (1997)",
    title: "A Complex Adaptive Systems Model of Organization Change",
    idea_en: "Complex Adaptive Organizations (self-organizing, diverse semi-autonomous agents) fit turbulent, unpredictable environments with high actor numerosity and diversity.",
    idea_ru: "Сложные адаптивные организации (CAO) лучше всего подходят для турбулентной среды с большим числом и высоким разнообразием акторов.",
    terms: ["Complex Adaptive Org", "Turbulent Environment", "High Diversity & Numerosity"],
    trap_ru: "Экзамен Q3: если пишут 'stable' или 'turbulent with LOW diversity' → ответ E (None of the other answers)!"
  },
  {
    id: "dellacqua2026",
    week: "Week 4",
    author: "Dell'Acqua et al. (2026)",
    title: "Navigating the Jagged Technological Frontier (Org Science; 2023 WP)",
    idea_en: "BCG experiment (758 consultants, GPT-4): AI boosts tasks (+12.2%), speed (+25%), quality (+32%) INSIDE the jagged frontier, but DROPS correctness (-19 pp) OUTSIDE due to overreliance.",
    idea_ru: "Эксперимент в BCG (758 чел.): внутри «рваной границы» ИИ резко улучшает качество (+32%) и скорость (+25%, слабые растут сильнее), а за границей точность падает на 19 п.п.",
    terms: ["Jagged Frontier", "Inside (+32% qual)", "Outside (-19 pp)", "Centaurs vs Cyborgs*", "Falling Asleep at the Wheel"],
    trap_ru: "Промпт-тренинг (GPT+overview) УХУДШИЛ точность за границей (60% vs 70.6%)! Ошибочные ответы выглядели убедительнее. (*Centaurs/Cyborgs в версии 2026 вынесены в сноску на Randazzo 2025)."
  },
  {
    id: "crowston2019",
    week: "Week 4",
    author: "Crowston & Bolici (2019) ⭐",
    title: "Impacts of Machine Learning on Work (HICSS)",
    idea_en: "'Automation of tasks ≠ automation of work.' Maps 5 patterns (L1–L2 non-auto; L3–4 Decision Support, L6 Blended, L10 Complete Automation) + Perrow's analyzability/exceptions + coordination dependencies.",
    idea_ru: "Статья самого проф. Bolici! Автоматизация задач ≠ автоматизация всей работы. 3 автоматических паттерна (Decision Support, Blended, Complete Automation) + зависимости между задачами.",
    terms: ["Task ≠ Work", "Decision Support / Blended / Complete", "Analyzability × Exceptions", "Peripheralization", "Automation Surprises"],
    trap_ru: "⚠️ ИСПРАВЛЕНИЕ СТАРЫХ КОНСПЕКТОВ: эта статья НЕ про HCI/usability! Она про влияние ML на работу и координацию. ML берёт низкую анализируемость + мало исключений."
  },
  {
    id: "crowston2025",
    week: "Week 4",
    author: "Crowston & Bolici (2025) ⭐",
    title: "Deskilling and Upskilling with AI Systems (iConf)",
    idea_en: "Reviews 12 empirical studies: interprets the levelling effect as DESKILLING. Output evaluation & editing (NOT prompting!) preserved expert advantage ('skill maintaining').",
    idea_ru: "Статья проф. Bolici! Разбор 12 исследований: выравнивание трактуется как deskilling. Преимущество экспертов держится на оценке и правке вывода, а НЕ на промптинге (0 из 12 статей!).",
    terms: ["Levelling = Deskilling", "Skill Maintaining", "Output Evaluation > Prompting", "Amdahl's Law", "Over-delegation Paradox"],
    trap_ru: "⚠️ ИСПРАВЛЕНИЕ СТАРЫХ КОНСПЕКТОВ: статья про deskilling/upskilling (не просто про coordination). Единственный чистый upskilling (Jia 2024) — через полную автоматизацию рутины."
  },
  {
    id: "handa2025",
    week: "Week 4",
    author: "Handa et al. (2025)",
    title: "Which Economic Tasks are Performed with AI? (Anthropic Economic Index)",
    idea_en: "Analyzes 4M+ Claude Free/Pro chats: 37.2% coding/IT, 10.3% media/writing; peaks in Job Zone 4 (Bachelor's, 1.50×), drops in Zone 5; 57% Augmentative vs. 43% Automative.",
    idea_ru: "Исследование Anthropic на 4+ млн чатов Claude: почти половина — код и тексты; пик в Job Zone 4 (бакалавры, 1.50×), спад в Zone 5; 57% аугментация vs 43% автоматизация.",
    terms: ["4M+ Claude Chats", "57% Augmentative", "43% Automative", "Feedback Loop = Automative!", "Job Zone 4 Peak"],
    trap_ru: "⚠️ ИСПРАВЛЕНИЕ СТАРЫХ КОНСПЕКТОВ: это НЕ статья про галлюцинации! Главная ловушка: Feedback Loop (отладка кода) относится к AUTOMATIVE (43%), а Validation — самая маленькая категория!"
  },
  {
    id: "dellermann2019",
    week: "Week 4",
    author: "Dellermann et al. (2019)",
    title: "Hybrid Intelligence (BISE)",
    idea_en: "Hybrid Intelligence combines HETEROGENEOUS agents (human intuitive System 1 + AI analytic System 2) to reach superior results neither gets alone AND continuously learn from each other (e.g., AlphaGo).",
    idea_ru: "Hybrid Intelligence объединяет разнородных агентов (интуиция человека + аналитика ИИ) для результата выше каждого по отдельности и взаимного непрерывного обучения (пример: AlphaGo).",
    terms: ["Heterogeneous Agents", "Superior Results", "Bidirectional Co-Learning", "Moravec's Paradox", "Calibrate Trust"],
    trap_ru: "Collective Intelligence = однородные агенты (люди); Hybrid Intelligence = разнородные (человек + ИИ). Цели не обязаны совпадать; доверие надо КАЛИБРОВАТЬ, а не максимизировать!"
  },
  {
    id: "nakamoto2008",
    week: "Week 5",
    author: "Nakamoto (2008)",
    title: "Bitcoin: A Peer-to-Peer Electronic Cash System",
    idea_en: "Solves double-spending without banks using digital signature chains, public broadcasts, timestamp chains, Proof-of-Work (SHA-256, one-CPU-one-vote, longest chain), Merkle trees & SPV.",
    idea_ru: "Решил проблему двойной траты без банков: цепочка цифровых подписей + публичный реестр + таймстемпы + Proof-of-Work (one-CPU-one-vote, самая длинная цепь) + Merkle Tree + SPV.",
    terms: ["Double-Spending", "Proof-of-Work", "One-CPU-One-Vote", "Longest Chain", "Merkle Tree & SPV"],
    trap_ru: "Даже атакующий с >50% CPU НЕ может напечатать новые монеты или украсть чужие — только отменить свою недавнюю транзакцию! Ограниченная эмиссия (не инфляционная)."
  },
  {
    id: "zheng2018",
    week: "Week 5",
    author: "Zheng et al. (2018)",
    title: "Blockchain Challenges and Opportunities: A Survey",
    idea_en: "Defines 4 blockchain traits (decentralisation, persistency, anonymity, auditability), 3 types (public/consortium/private), 6 consensus protocols, and 3 key challenges (scalability, privacy, selfish mining).",
    idea_ru: "Полный обзор блокчейна: 4 свойства, 3 типа (public/consortium/private), 6 алгоритмов консенсуса (PoW, PoS, PBFT, DPOS, Ripple, Tendermint) и 3 проблемы (масштабируемость, приватность, selfish mining).",
    terms: ["4 Traits", "Public / Consortium / Private", "PoW <25% Selfish Mining", "PBFT / Tendermint Permissioned", "Zerocash zk-SNARKs"],
    trap_ru: "В Таблице 2 Zheng: PoW выдерживает <25% (из-за selfish mining), PoS/DPOS экономят энергию лишь частично (Partial), а permissioned — только PBFT и Tendermint."
  },
  {
    id: "varone2025",
    week: "Week 5",
    author: "Varone, Bolici & Crowston (2025) ⭐",
    title: "Short-Term Gain, Long-Term Pain? AI's Impact on Human Skill Development",
    idea_en: "Integrates Skill Acquisition Theory & Dreyfus's 5 stages to model 3 AI phenomena: AI-Performance Leveling Effect (AI-PLE), Augmentation–Deskilling Paradox (ADP), and AI Capability Loss.",
    idea_ru: "Главная статья самих преподавателей курса! Объединяет теорию освоения навыков и 5 стадий Dreyfus: AI-PLE (выравнивание), ADP (парадокс аугментации и deskilling) и AI Capability Loss.",
    terms: ["AI-PLE", "Augmentation–Deskilling Paradox", "AI Capability Loss", "Dreyfus 5 Stages", "Declarative → Procedural → Auto"],
    trap_ru: "Новички получают самый большой буст (AI-PLE), но именно они больше всех рискуют не развить базовые навыки (ADP) и теряют больше всего потенциала ИИ (AI Capability Loss)!"
  },
  {
    id: "stabell1998",
    week: "Week 6",
    author: "Stabell & Fjeldstad (1998)",
    title: "Configuring Value for Competitive Advantage: On Chains, Shops, and Networks",
    idea_en: "Extends Porter using Thompson's 3 technologies into 3 value configurations: Value Chain (transform inputs), Value Shop (solve customer problems), and Value Network (link customers).",
    idea_ru: "Три конфигурации ценности: Value Chain (завод, трансформация сырья), Value Shop (решение проблем клиента — консалтинг/больница), Value Network (связывание клиентов — телеком/банк/платформа).",
    terms: ["Value Chain (Long-linked)", "Value Shop (Intensive)", "Value Network (Mediating)", "Reputation (Shop)", "Parallel (Network)"],
    trap_ru: "Экзамен Q4 & Q9: решение проблем клиента = Value Shop! Связывание клиентов = Value Network! Не путай!"
  },
  {
    id: "fjeldstad2018",
    week: "Week 6",
    author: "Fjeldstad & Snow (2018)",
    title: "Business Models and Organization Design (Long Range Planning)",
    idea_en: "Clarifies 5 business model elements (customers, VP, offerings, value creation, value appropriation), operational vs. dynamic views, and links value configurations directly to organization design.",
    idea_ru: "5 элементов бизнес-модели (по Друкеру), операционный и динамический аспекты, и главное — конфигурация ценности (Chain/Shop/Network) определяет дизайн организации.",
    terms: ["5 BM Elements", "Operational vs Dynamic", "Value Config → Org Design", "Drucker & Forrester"],
    trap_ru: "В фокусе не просто «экосистемы вместо иерархий», а связь: 5 элементов БМ + Value Configuration как contingency-переменная → Organization Design."
  },
  {
    id: "osterwalder",
    week: "Week 6",
    author: "Osterwalder & Pigneur (2010 / s.d.)",
    title: "Business Model Generation (Business Model Canvas)",
    idea_en: "Visual 9-block framework describing how an organization creates, delivers, and captures value (CS, VP, CH, CR, R$, KR, KA, KP, C$).",
    idea_ru: "Канва бизнес-модели (BMC) из 9 блоков: как организация создаёт, доставляет и монетизирует ценность.",
    terms: ["9 Building Blocks", "Value Propositions", "Customer Segments", "Revenue vs Cost Structure"],
    trap_ru: "Знай все 9 блоков и деление: правая сторона = ценность/рынок/доходы, левая = ресурсы/процессы/партнёры/издержки."
  },
  {
    id: "leng2022",
    week: "Week 6",
    author: "Leng et al. (2022)",
    title: "Industry 5.0: Prospect and Retrospect",
    idea_en: "Reviews Industry 5.0 as a value-driven evolution beyond tech-driven Industry 4.0, anchored on 3 pillars: Human-centricity, Sustainability, and Resiliency (symbiotic human–machine systems).",
    idea_ru: "Индустрия 5.0 — ценностно-ориентированный переход от технократичной Индустрии 4.0 к 3 опорам: человекоцентричность, устойчивое развитие (экология) и резильентность.",
    terms: ["Human-Centricity", "Sustainability", "Resiliency", "Human-Cyber-Physical", "Tri-Dimension Architecture"],
    trap_ru: "Индустрия 5.0 — это НЕ замена людей роботами и НЕ отказ от ИИ, а их симбиоз ради благополучия человека."
  },
  {
    id: "rogers1983",
    week: "Week 6",
    author: "Rogers (1983, Ch. 1)",
    title: "Diffusion of Innovations (3rd ed.)",
    idea_en: "Diffusion is a special kind of communication of a perceived-new innovation through channels over time in a social system. Defined by 4 elements, 5 attributes, 5 decision stages, 5 adopter categories & system norms.",
    idea_ru: "Диффузия — особый вид коммуникации о субъективно новой идее по каналам во времени внутри социальной системы (4 элемента, 5 свойств, 5 этапов, 5 категорий adopters, нормы системы).",
    terms: ["Special Communication", "5 Attributes (Complexity = −)", "Homophily vs Heterophily", "System Norms ≠ Law", "Opinion Leaders"],
    trap_ru: "Экзамен Q6 & Q10: не путай Rogers (социальная коммуникация) с Davis/TAM (PU & PEOU). System norms — НЕ юридический закон!"
  },
  {
    id: "davis1989",
    week: "Week 7",
    author: "Davis (1989) [file: Davis 1981]",
    title: "Perceived Usefulness, Perceived Ease of Use, and User Acceptance of IT",
    idea_en: "Technology Acceptance Model (TAM): individual IT acceptance depends on Perceived Usefulness (enhances job performance — STRONGER!) and Perceived Ease of Use (free of effort — antecedent to PU).",
    idea_ru: "Модель TAM: принятие технологии человеком зависит от Perceived Usefulness (улучшает работу — СИЛЬНЕЕ!) и Perceived Ease of Use (легко пользоваться, влияет через PU).",
    terms: ["TAM", "PU = Job Performance", "PEOU = Free of Effort", "PU > PEOU", "PEOU → PU"],
    trap_ru: "Экзамен Q9: вечно меняют местами определения PU и PEOU! PEOU = free of effort, PU = job performance."
  },
  {
    id: "venkatesh2003",
    week: "Week 7",
    author: "Venkatesh et al. (2003)",
    title: "User Acceptance of IT: Toward a Unified View (UTAUT)",
    idea_en: "Synthesizes 8 acceptance models into UTAUT (R² ≈ 70%) with 4 determinants (Performance Expectancy, Effort Expectancy, Social Influence → Intention; Facilitating Conditions → Use directly) and 4 moderators.",
    idea_ru: "Объединяет 8 моделей в UTAUT (объясняет ~70% дисперсии): 4 фактора (PE, EE, SI → Намерение; FC → напрямую Использование!) и 4 модератора (пол, возраст, опыт, добровольность).",
    terms: ["UTAUT", "8 Models Unified", "R² ≈ 70%", "FC → Use (not Intention!)", "4 Moderators"],
    trap_ru: "Ловушка: Facilitating Conditions влияет НАПРЯМУЮ на Use Behavior, а НЕ на Behavioral Intention! Social Influence работает в mandatory-среде."
  },
  {
    id: "alstyne2016",
    week: "Week 8",
    author: "Van Alstyne, Parker & Choudary (2016)",
    title: "Pipelines, Platforms, and the New Rules of Strategy (HBR)",
    idea_en: "Explains the shift from linear pipelines (supply scale) to platforms (demand scale / network effects) via 3 shifts (resource orchestration, external interaction, ecosystem value), 4 roles, governance & new metrics.",
    idea_ru: "Переход от конвейеров к платформам: 3 сдвига (оркестрация, внешние взаимодействия, ценность экосистемы), 4 роли, инверсия фирмы, открытость vs шум (Chatroulette) и 4 метрики.",
    terms: ["3 Strategic Shifts", "Demand Economies of Scale", "Networks Invert the Firm", "Accretive vs Depletive", "4 Platform Metrics"],
    trap_ru: "Фирма может совмещать pipeline и platform (Apple). Внешние силы на платформе могут быть accretive (добавлять ценность)."
  },
  {
    id: "parker2016",
    week: "Week 8",
    author: "Parker, Van Alstyne & Choudary (2016)",
    title: "Platform Revolution (Ch. 1–4)",
    idea_en: "Details platform architecture around the Core Interaction (Participants + Value Unit + Filter; Pull–Facilitate–Match), 4 types of network effects (same/cross-side +/-), curation, and structural disruption.",
    idea_ru: "Архитектура платформы вокруг Core Interaction (участники + value unit + фильтр; Pull/Facilitate/Match), 4 типа сетевых эффектов (+/-, одно- и перекрёстные), курирование и дизрапт.",
    terms: ["Core Interaction", "Pull / Facilitate / Match", "4 Network Effects", "Curation", "Re-intermediation"],
    trap_ru: "Сначала качество Core Interaction, потом объём! Лекарство от негативных сетевых эффектов — quality curation."
  },
  {
    id: "floridi2015",
    week: "Bonus (Past Exam)",
    author: "Floridi (2015) & Eric Ries",
    title: "The Onlife Manifesto & The Lean Startup (MVP)",
    idea_en: "Floridi: 'Onlife' = real and digital worlds are inseparable inside the infosphere. Eric Ries: MVP = version giving maximum validated learning about customers with least effort (Build–Measure–Learn).",
    idea_ru: "Floridi: Onlife = реальный и цифровой мир неразделимы в инфосфере. Eric Ries: MVP = минимум усилий ради максимума подтверждённых знаний о клиентах (Build–Measure–Learn).",
    terms: ["Onlife", "Infosphere", "MVP", "Validated Learning", "Build–Measure–Learn"],
    trap_ru: "Экзамен Q10 & Q14: Onlife ≠ жизнь только в VR! MVP ≠ просто бумажный эскиз и ≠ готовый продукт после больших затрат!"
  }
];

window.DI_EPC = {
  rules: [
    {
      num: 1,
      en: "<b>Strict Alternation (Event → Function → Event):</b> A Function NEVER connects directly to another Function, and an Event NEVER connects directly to another Event. Connectors may sit between them, but the logical alternation MUST hold.",
      ru: "<b>Строгое чередование (Событие → Функция → Событие):</b> две Функции подряд и два События подряд ЗАПРЕЩЕНЫ! Между ними обязательно стоит элемент противоположного типа."
    },
    {
      num: 2,
      en: "<b>Start and End with an Event:</b> Every EPC starts with a Start Event (hexagon) and ends with at least one End Event (hexagon). NEVER start or end with a Function!",
      ru: "<b>Начало и конец — всегда Событие (шестиугольник):</b> процесс никогда не начинается и не заканчивается Функцией."
    },
    {
      num: 3,
      en: "<b>One Arrow In, One Arrow Out:</b> Every Event and every Function can have at most ONE incoming arrow and ONE outgoing arrow. Need to split or merge? You MUST use a Logical Connector (circle)!",
      ru: "<b>Одна стрелка на вход, одна на выход:</b> из События и из Функции нельзя выпускать 2 стрелки или сводить в них 2 стрелки напрямую — всегда ставь кружок-коннектор (AND / OR / XOR)."
    },
    {
      num: 4,
      en: "<b>Events CANNOT Make Decisions (NO Event → XOR/OR Split!):</b> An Event is passive — it cannot choose a branch! Every <b>XOR split (×)</b> and <b>OR split (∨)</b> MUST come directly after a <b>Function</b> (e.g., 'Check availability' → XOR → 'Available' / 'Unavailable'). Only an <b>AND split (∧)</b> can follow an Event!",
      ru: "<b>Событие НЕ может принимать решения (ЗАПРЕЩЕНО Event → XOR/OR split!):</b> после События можно ставить ТОЛЬКО AND-разветвление (параллельный запуск). Перед любым XOR или OR разветвлением ОБЯЗАТЕЛЬНО стоит Функция (например, «Проверить наличие» → XOR → «Доступно» / «Недоступно»)."
    },
    {
      num: 5,
      en: "<b>Balanced Connectors (Same Open = Same Close):</b> A branch opened by an XOR split closes with an XOR join; AND split closes with AND join; OR split closes with OR join. Also label cleanly: <b>Event = Object + Past Tense</b> ('Room reserved'), <b>Function = Verb + Object</b> ('Reserve room').",
      ru: "<b>Парность коннекторов + правильные подписи:</b> чем открыл ветку (XOR / AND / OR), тем же и закрывай! Подписи: <b>Событие = Объект + прошедшее время/состояние</b> ('Room reserved'), <b>Функция = Глагол + объект</b> ('Reserve room')."
    }
  ],
  signalWords: [
    { phrase: "\"If not / unavailable / incomplete, ... checked again\"", connector: "XOR Join (before Check) + XOR Split (after Check)", ru: "Цикл повтора (Loop): XOR-слияние ДО функции проверки + XOR-разветвление ПОСЛЕ проверки." },
    { phrase: "\"At the same time / while / both must be completed before...\"", connector: "AND Split (∧) ... AND Join (∧)", ru: "Строгий параллелизм: оба пути запускаются вместе и процесс ЖДЁТ завершения ОБОИХ." },
    { phrase: "\"May need A, B, C, or both / a combination of these\"", connector: "OR Split (∨) ... OR Join (∨)", ru: "Выбор 1, нескольких или всех опций сразу (инклюзивное ИЛИ). Перед OR-split ставь Функцию «Determine needed items»!" },
    { phrase: "\"...or none of these extras are needed\"", connector: "XOR Split ('No extras' vs 'Extras needed' → OR Split)", ru: "Самый чистый способ (как в E3, E5, E6): сначала XOR («Нужны допы?» → Нет / Да), и только в ветке «Да» — OR на список допов!" },
    { phrase: "\"Either Option A or Option B\" (mutually exclusive)", connector: "XOR Split (×) ... XOR Join (×)", ru: "Строго ОДИН вариант из двух или более (например, оплата наличными ИЛИ картой)." },
    { phrase: "\"If customer declines, customer leaves and process ends\"", connector: "XOR Split → early branch → End Event (or XOR Join to final End)", ru: "Ранний выход: либо отдельное финальное Событие ('Customer left'), либо свести в общий конец через XOR Join." }
  ],
  exercises: [
    {
      id: "e0",
      label: "E0 · Study Room (Starter)",
      img: "E0 study_room_game_night.png",
      text_en: "A student club wants to book a study room for a board game night. The club sends a request to the campus office. The office checks whether the requested room is available. <b>[LOOP]</b> If the room is not available, the club must choose another date. If the room is available, the office reserves it. <b>[OR]</b> Depending on the event setup, the club may need snacks, extra chairs, or both. <b>[AND]</b> After that, the office prepares the access code and the club prepares the participant list. When both are ready, the office confirms the event.",
      breakdown_en: "1) Loop: XOR-join (merges 'Room request sent' + 'Another date chosen') → 'Check room availability' → XOR-split ('Room available' / 'Room unavailable' → 'Choose another date' → 'Another date chosen' → back to XOR-join).<br>2) Optional setup: 'Determine setup needs' → OR-split (snacks / extra chairs) → OR-join → 'Setup arrangements completed'.<br>3) Parallel: AND-split → 'Prepare access code' || 'Prepare participant list' → AND-join → 'Confirm event' → 'Event confirmed'.",
      breakdown_ru: "Идеальный базовый шаблон! В нём есть ВСЕ 3 коннектора подряд: (1) цикл проверки комнаты на <b>XOR</b>, (2) «снэки, стулья или оба» на <b>OR</b> (обязательно через функцию 'Determine setup needs' перед OR!), (3) параллельная подготовка кода и списка участников на <b>AND</b>."
    },
    {
      id: "e1",
      label: "E1 · Movie Night (OR + Neither)",
      img: "E1 organizing_movie_night.png",
      text_en: "A student association wants to organize a movie night on campus. The office checks whether the auditorium is available. <b>[LOOP]</b> If not, propose another date. If available, reserve it. <b>[AND]</b> Two preparations start: select movie, while tech office checks projector and sound system (both must finish). <b>[OR + NEITHER]</b> May need screening license, subtitles, or both — or neither. Once ready, publish announcement; ends when registration opens.",
      breakdown_en: "Shows 3-branch AND ('Select movie' || 'Check projector' || 'Check sound system') and models 'license, subtitles, both, or neither' via 'Determine license and subtitle needs' → OR-split with a middle direct event 'No license or subtitles needed' → OR-join → 'Publish event announcement'.",
      breakdown_ru: "Показывает 2 важных приёма: (1) тройной <b>AND</b> (фильм + проектор + звук), (2) как смоделировать «или ничего не нужно» через третью прямую ветку 'No license or subtitles needed' внутри <b>OR</b>."
    },
    {
      id: "e2",
      label: "E2 · Treasure Hunt (2 Loops + Parallel Loops)",
      img: "E2 campus_mystery_treasure_hunt.png",
      text_en: "Student union submits treasure hunt idea. <b>[LOOP 1]</b> Check completeness (route, teams, duration, checkpoints); if missing, complete & recheck. <b>[LOOP 2]</b> Check date conflicts; if conflict, propose new date & recheck. <b>[AND + 2 INDEPENDENT LOOPS]</b> Security checks route safety while Facilities checks checkpoints — if either fails, revise and repeat ONLY the relevant review! <b>[OR]</b> May need maps, QR codes, marshals, prizes, or basic instructions. Open registration → <b>[XOR]</b> if too many teams, create time slots; else start together → send final instructions.",
      breakdown_en: "Key exam pattern! Look at the middle: 'Begin reviews' → AND-split → TWO parallel branches, EACH with its own XOR-join + check + XOR-split retry loop! Only the passing events ('Checkpoints are suitable' AND 'Route is safe') enter the closing AND-join → 'Approve treasure hunt'.",
      breakdown_ru: "Классическая экзаменационная схема! Последовательные циклы (проверка полноты → проверка даты) + <b>параллельные проверки внутри AND, где у каждой ветки свой независимый XOR-цикл доработки</b>!"
    },
    {
      id: "e3",
      label: "E3 · Food Festival (XOR → OR Clean Pattern)",
      img: "E3 campus_food_festival.png",
      text_en: "Submit food festival request → <b>[LOOP]</b> check courtyard availability. Open file → provide food stand list & participant estimate (<b>AND</b>). <b>[AND + 2 LOOPS]</b> Safety checks crowd + Finance checks budget (if budget insufficient: <b>XOR</b> reduce stands OR find sponsor → resubmit!). <b>[XOR + OR]</b> May need electricity, food safety cert, waste collection, or none if packaged food only → confirm → publish → festival scheduled.",
      breakdown_en: "Notice the super-clean 'none needed' pattern: 'Determine arrangement needs' → XOR-split ('No extra arrangements needed' vs 'Extra arrangements required' → 'Identify required arrangements' → OR-split across 3 items → OR-join) → XOR-join → 'Confirm event'!",
      breakdown_ru: "Обрати внимание на <b>самый чистый паттерн для «или ничего не нужно»</b>: сначала XOR ('No extra arrangements needed' vs 'Extra arrangements required'), и только внутри ветки «нужны» стоит OR! Плюс вложенный XOR (сократить стенды ИЛИ найти спонсора) внутри цикла бюджета."
    },
    {
      id: "e4",
      label: "E4 · Escape Room Night",
      img: "E4 student_escape_room_night.png",
      text_en: "Receive proposal → record group name, evening, participants (<b>AND</b>) → <b>[LOOP]</b> check room availability (if unavailable, choose another date or room). Open file → submit game plan → <b>[AND + 2 LOOPS]</b> building manager checks safety || officer checks content. <b>[OR]</b> Materials: padlocks, clues, projector, sound, or paper-only → confirm → open registration → <b>[XOR]</b> full (waiting list) vs spaces left (keep open) → finalize participant list.",
      breakdown_en: "Combines initial 3-way AND recording, room loop, parallel review loops, multi-item OR with 'No technical equipment needed', and a final XOR before finalizing the participant list.",
      breakdown_ru: "Отрабатывает комбинацию: стартовый AND (запись 3 данных) + цикл комнаты + 2 параллельных цикла проверки + OR с опциями + финальный XOR (лист ожидания vs открытая регистрация)."
    },
    {
      id: "e5",
      label: "E5 · Campus E-Sports Tournament",
      img: "E5 campus_esports_tournament.png",
      text_en: "Submit request → <b>[LOOP 1]</b> completeness check → <b>[LOOP 2]</b> gaming room availability → reserve → <b>[AND + 2 LOOPS]</b> IT tests network (if fail: <b>XOR</b> technical fix OR reduce teams) || Office verifies game rules (if fail: choose another game) → confirm → <b>[XOR + OR]</b> optional resources (stream, projector, mics, controllers, or none) → approve → open registration → create & send final bracket.",
      breakdown_en: "Reinforces the exact E3 structure: two sequential validation loops, parallel AND with nested XOR remedy inside the IT loop, and clean XOR→OR optional extras before approval.",
      breakdown_ru: "Почти близнец E3: два последовательных цикла, параллельный AND с вложенным XOR-выбором ремонта сети, и чистый XOR→OR для доп. оборудования."
    },
    {
      id: "e6",
      label: "E6 · Student Podcast Episode (End Quality Loop)",
      img: "E6 student_podcast_episode.png",
      text_en: "Send proposal → <b>[LOOP 1]</b> completeness → <b>[LOOP 2]</b> studio availability → <b>[AND + 2 LOOPS]</b> tech check (fix OR move room) || confirm guests (replacement OR revise format) → <b>[XOR + OR]</b> optional extras (music, clips, teasers, subtitles, or none) → <b>[END LOOP]</b> record episode → review file → if quality poor, record again! If acceptable, publish → episode online.",
      breakdown_en: "Adds a FINAL quality-check loop at the very end! Notice how 'Extra materials skipped', 'Extra materials prepared', AND 'Recording quality poor' all enter the same XOR-join before 'Record episode'!",
      breakdown_ru: "Самая полная задача — добавляет <b>финальный цикл качества записи</b> в самом конце: в XOR-join перед 'Record episode' сходятся сразу 3 события (допы пропущены, допы готовы ИЛИ плохое качество записи!)."
    },
    {
      id: "car",
      label: "Process #4 · Car Rental (Classic Exam Text)",
      img: "car_rental_process.png",
      text_en: "Customer wants to rent a car → verify existing vs. new (<b>XOR</b>: if new, <b>AND</b> insert personal data & driver's license) → specify rental period → choose class & features (<b>AND</b>) → <b>[LOOP + EARLY EXIT]</b> check suitable car availability → if none, ask for another class → <b>XOR</b> customer opts for another class (loops back!) vs. declines (leaves shop!) → choose insurance → <b>[AND with nested XOR]</b> print & sign invoice || pay deposit (<b>XOR</b> cash vs. credit card) → when BOTH done (<b>AND-join</b>) → give keys, docs & car info (<b>AND</b>) → pick up car → close process.",
      breakdown_en: "THE classic textbook exam problem! Watch 3 tricky spots: (1) Early exit branch ('Leave shop' → merges at the bottom XOR-join into 'Close process'); (2) Parallel AND where one branch has 'Print invoice → Sign invoice' while the other has an XOR choice 'Cash vs Credit card' before meeting at AND-join ('Invoice signed' + 'Deposit paid'); (3) Explicit Function 'Decide whether to choose another class' BEFORE the XOR split!",
      breakdown_ru: "Классическая экзаменационная задача! 3 главные фишки: (1) <b>ранний выход</b> (клиент ушёл без машины → в самом низу сливается через XOR в конец); (2) <b>AND с вложенным XOR</b> (пока печатают и подписывают счёт, клиент выбирает оплату наличкой ИЛИ картой, потом оба сходятся в AND-join); (3) перед каждым XOR стоит явная Функция!"
    }
  ]
};
