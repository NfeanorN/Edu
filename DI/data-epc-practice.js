// Digital Innovation — 4 New Exam-Style EPC Practice Examples (Graduated Difficulty)
// Each example uses a verified declarative EPC graph (nodes + edges) rendered as crisp ARIS-style SVG.

window.DI_EPC_PRACTICE = [
  {
    id: "ex1",
    level: "Level 1 · Easy",
    badgeColor: "#15803d",
    title_en: "Example 1: Scholarship Application Check (Loop + Parallel AND)",
    title_ru: "Пример 1: Проверка заявки на стипендию (Цикл XOR + Параллельный AND)",
    prompt_raw_en: "A student wants to apply for a university scholarship. The student uploads the application form. The scholarship office checks whether all required documents are attached. If any document is missing, the student must upload the missing files and the office checks the application again. Once all documents are complete, the office approves eligibility. After eligibility is approved, the finance office prepares the payment transfer and the student office issues the official scholarship certificate. When both are ready, the university sends the confirmation email. The process ends when the confirmation email is sent.",
    prompt_hl_en: "A student wants to apply for a university scholarship. The student uploads the application form. The scholarship office checks whether all required documents are attached. <mark class='hl-loop'>[XOR LOOP] If any document is missing, the student must upload the missing files and the office checks the application again.</mark> Once all documents are complete, the office approves eligibility. <mark class='hl-and'>[AND PARALLEL] After eligibility is approved, the finance office prepares the payment transfer and the student office issues the official scholarship certificate. When both are ready,</mark> the university sends the confirmation email. The process ends when the confirmation email is sent.",
    prompt_ru: "Студент хочет подать заявку на университетскую стипендию. Студент загружает форму заявки. Стипендиальный офис проверяет, прикреплены ли все необходимые документы. Если какой-либо документ отсутствует, студент должен загрузить недостающие файлы, и офис снова проверяет заявку. Как только все документы собраны, офис подтверждает право на стипендию (eligibility). После одобрения права на стипендию финансовый отдел готовит платёжный перевод, а студенческий офис оформляет официальный сертификат стипендиата. Когда оба готовы, университет отправляет письмо-подтверждение. Процесс заканчивается, когда письмо-подтверждение отправлено.",
    steps: [
      {
        en: "<b>Start Event (⬡):</b> 'Scholarship application needed' → <b>Function (▭):</b> 'Upload application form' → <b>Event (⬡):</b> 'Application uploaded'.",
        ru: "<b>Начальное событие (⬡):</b> «Нужна заявка на стипендию» → <b>Функция (▭):</b> «Загрузить форму заявки» → <b>Событие (⬡):</b> «Заявка загружена»."
      },
      {
        en: "<b>Retry Loop (×):</b> Place an <b>XOR-join</b> before 'Check required documents' (it merges 'Application uploaded' + loopback 'Missing files uploaded'). After 'Check required documents', place an <b>XOR-split</b>: 'Documents complete' (continue) vs. 'Documents missing' → 'Upload missing files' → 'Missing files uploaded' (back to XOR-join).",
        ru: "<b>Цикл повтора (×):</b> поставь <b>XOR-join</b> перед «Проверить документы» (он объединяет «Заявка загружена» + возврат «Недостающие файлы загружены»). После «Проверить документы» поставь <b>XOR-split</b>: «Документы полные» (идём дальше) vs «Документов не хватает» → «Загрузить недостающие файлы» → «Недостающие файлы загружены» (назад в XOR-join)."
      },
      {
        en: "<b>Approve:</b> 'Documents complete' (⬡) → 'Approve eligibility' (▭) → 'Eligibility approved' (⬡).",
        ru: "<b>Одобрение:</b> «Документы полные» (⬡) → «Одобрить право на стипендию» (▭) → «Право одобрено» (⬡)."
      },
      {
        en: "<b>Parallel Prep (∧):</b> Because it is an AND split (no decision!), it can legally follow the Event 'Eligibility approved' → 'Prepare payment transfer' (▭) || 'Issue scholarship certificate' (▭) → closing <b>AND-join</b> → 'Transfer &amp; cert. ready' (⬡).",
        ru: "<b>Параллельная подготовка (∧):</b> поскольку это AND-разветвление (без выбора!), его можно законно ставить сразу после События «Право одобрено» → «Подготовить платёжный перевод» (▭) || «Выписать сертификат» (▭) → закрывающий <b>AND-join</b> → «Перевод и сертификат готовы» (⬡)."
      },
      {
        en: "<b>Finish:</b> 'Send confirmation email' (▭) → <b>End Event (⬡):</b> 'Confirmation email sent'.",
        ru: "<b>Завершение:</b> «Отправить письмо-подтверждение» (▭) → <b>Конечное событие (⬡):</b> «Письмо-подтверждение отправлено»."
      }
    ],
    checklist_en: "✓ Starts & ends with Event · ✓ Strict E→F→E alternation · ✓ XOR-split follows Function ('Check required documents') · ✓ AND-split follows Event ('Eligibility approved') · ✓ Every connector matched (XOR/XOR, AND/AND).",
    checklist_ru: "✓ Начинается и заканчивается Событием · ✓ Строгое чередование Событие→Функция→Событие · ✓ XOR-split идёт после Функции («Check required documents») · ✓ AND-split идёт после События («Eligibility approved») · ✓ Все коннекторы парные (XOR/XOR, AND/AND)."
  },
  {
    id: "ex2",
    level: "Level 2 · Medium",
    badgeColor: "#2563eb",
    title_en: "Example 2: University Media Kit Booking (Early Exit + Clean XOR→OR Extras)",
    title_ru: "Пример 2: Бронь медиа-оборудования (Ранний выход + «или ничего не нужно» через XOR→OR)",
    prompt_raw_en: "A student wants to borrow a camera kit from the media lab. The student submits a booking request. The lab assistant checks camera availability. If no camera is available, the lab assistant notifies the student and the process ends. If a camera is available, the assistant reserves it. Next, the assistant checks whether the student needs extra accessories. Depending on the project, the student may need a tripod, an external microphone, a lighting kit, or a combination of these. If the student only shoots outdoor photos, no extra accessories are needed. Once all required items are ready, the assistant hands over the kit. The process ends when the kit is handed over.",
    prompt_hl_en: "A student wants to borrow a camera kit from the media lab. The student submits a booking request. The lab assistant checks camera availability. <mark class='hl-xor'>[XOR EARLY EXIT] If no camera is available, the lab assistant notifies the student and the process ends.</mark> If a camera is available, the assistant reserves it. <mark class='hl-or'>[XOR → OR OPTIONAL + NONE] Next, the assistant checks whether the student needs extra accessories. Depending on the project, the student may need a tripod, an external microphone, a lighting kit, or a combination of these. If the student only shoots outdoor photos, no extra accessories are needed.</mark> Once all required items are ready, the assistant hands over the kit. The process ends when the kit is handed over.",
    prompt_ru: "Студент хочет взять напрокат комплект камеры в медиа-лаборатории. Студент подаёт заявку на бронирование. Ассистент лаборатории проверяет наличие камеры. Если свободной камеры нет, ассистент уведомляет студента, и процесс заканчивается. Если камера доступна, ассистент её бронирует. Далее ассистент проверяет, нужны ли студенту дополнительные аксессуары. В зависимости от проекта студенту могут понадобиться штатив, внешний микрофон, комплект освещения или их комбинация. Если студент снимает только на улице, дополнительные аксессуары не нужны. Как только все необходимые предметы готовы, ассистент выдаёт комплект. Процесс заканчивается, когда комплект выдан.",
    steps: [
      {
        en: "<b>Availability Check + Early Exit (×):</b> 'Check camera availability' (▭) → <b>XOR-split</b> → Right branch: 'Camera unavailable' (⬡) → 'Notify student of unavailability' (▭) → <b>End Event (⬡): 'Request rejected (Process ends)'</b> (clean separate early exit!).",
        ru: "<b>Проверка наличия + ранний выход (×):</b> «Проверить наличие камеры» (▭) → <b>XOR-split</b> → правая ветка: «Камера недоступна» (⬡) → «Уведомить студента» (▭) → <b>Конечное событие (⬡): «Заявка отклонена (конец процесса)»</b> (чистый отдельный ранний выход!)."
      },
      {
        en: "<b>Reserve:</b> Left branch: 'Camera available' (⬡) → 'Reserve camera' (▭) → 'Camera reserved' (⬡).",
        ru: "<b>Бронирование:</b> левая ветка: «Камера доступна» (⬡) → «Забронировать камеру» (▭) → «Камера забронирована» (⬡)."
      },
      {
        en: "<b>Optional Extras + 'None Needed' (XOR → OR):</b> Put a Function 'Check accessory needs' (▭) → <b>XOR-split</b>: Left = 'No extras needed' (⬡) → straight to closing <b>XOR-join</b>; Right = 'Extras needed' (⬡) → 'Identify required accessories' (▭) → <b>OR-split (∨)</b> → 3 branches (Tripod / External mic / Lighting kit: each Event → Function) → <b>OR-join (∨)</b> → 'Accessories prepared' (⬡) → merges into closing <b>XOR-join</b>!",
        ru: "<b>Опциональные допы + «ничего не нужно» (XOR → OR):</b> ставим Функцию «Проверить потребность в аксессуарах» (▭) → <b>XOR-split</b>: слева «Допы не нужны» (⬡) → прямо в закрывающий <b>XOR-join</b>; справа «Допы нужны» (⬡) → «Определить нужные аксессуары» (▭) → <b>OR-split (∨)</b> → 3 ветки (штатив / микрофон / свет: везде Событие → Функция) → <b>OR-join (∨)</b> → «Аксессуары подготовлены» (⬡) → входит в закрывающий <b>XOR-join</b>!"
      },
      {
        en: "<b>Finish:</b> Closing <b>XOR-join</b> (merges two Events!) → 'Hand over camera kit' (▭) → <b>End Event (⬡): 'Camera kit handed over'</b>.",
        ru: "<b>Завершение:</b> закрывающий <b>XOR-join</b> (объединяет два События!) → «Выдать комплект камеры» (▭) → <b>Конечное событие (⬡): «Комплект камеры выдан»</b>."
      }
    ],
    checklist_en: "✓ Two valid End Events (early exit + normal completion) · ✓ NO Event→XOR/OR split (Function precedes every decision!) · ✓ Clean XOR→OR handles 'none needed' unambiguously · ✓ All joins match splits.",
    checklist_ru: "✓ Два корректных конечных События (ранний выход + обычное завершение) · ✓ Нет запрещённых Event→XOR/OR split (перед каждым решением стоит Функция!) · ✓ Чистый паттерн XOR→OR однозначно решает «ничего не нужно» · ✓ Все join совпадают со split."
  },
  {
    id: "ex3",
    level: "Level 3 · Exam Classic",
    badgeColor: "#d97706",
    title_en: "Example 3: University Startup Pitch Night (Parallel AND with 2 Independent Loops + Nested XOR)",
    title_ru: "Пример 3: Startup Pitch Night (Параллельные проверки AND с 2 независимыми циклами + вложенный XOR)",
    prompt_raw_en: "An entrepreneurship club wants to host a Startup Pitch Night. The organizer submits the event plan and the campus office reserves the hall. After the hall is reserved, two checks start in parallel: the IT unit tests the AV system, while the faculty coordinator confirms the jury panel. Both checks must succeed before the event can be approved. If the AV test fails, IT fixes the equipment and repeats the AV test. If a judge declines, the coordinator either invites a replacement judge or shortens the jury panel, and then confirms the jury panel again. Once both checks succeed, the office approves the Pitch Night and publishes the schedule. The process ends when the schedule is published.",
    prompt_hl_en: "An entrepreneurship club wants to host a Startup Pitch Night. The organizer submits the event plan and the campus office reserves the hall. <mark class='hl-and'>[AND PARALLEL] After the hall is reserved, two checks start in parallel: the IT unit tests the AV system, while the faculty coordinator confirms the jury panel. Both checks must succeed before the event can be approved.</mark> <mark class='hl-loop'>[LEFT LOOP] If the AV test fails, IT fixes the equipment and repeats the AV test.</mark> <mark class='hl-loop'>[RIGHT LOOP + NESTED XOR] If a judge declines, the coordinator either invites a replacement judge or shortens the jury panel, and then confirms the jury panel again.</mark> Once both checks succeed, the office approves the Pitch Night and publishes the schedule. The process ends when the schedule is published.",
    prompt_ru: "Клуб предпринимательства хочет провести вечер стартап-питчей (Startup Pitch Night). Организатор подаёт план мероприятия, и офис кампуса бронирует зал. После бронирования зала параллельно запускаются две проверки: IT-отдел тестирует аудио/видеосистему (AV), а координатор факультета подтверждает состав жюри. Обе проверки должны пройти успешно, прежде чем мероприятие будет одобрено. Если тест AV провален, IT чинит оборудование и повторяет тест AV. Если судья отказывается, координатор либо приглашает судью на замену, либо сокращает состав жюри, а затем снова подтверждает состав жюри. Как только обе проверки успешны, офис одобряет Pitch Night и публикует расписание. Процесс заканчивается, когда расписание опубликовано.",
    steps: [
      {
        en: "<b>Open Parallel Checks (∧):</b> 'Reserve hall &amp; start parallel checks' (▭) → <b>AND-split</b> → Left Event 'AV check started' (⬡) &amp; Right Event 'Jury check started' (⬡).",
        ru: "<b>Запуск параллельных проверок (∧):</b> «Забронировать зал и запустить параллельные проверки» (▭) → <b>AND-split</b> → левое Событие «Проверка AV начата» (⬡) и правое Событие «Проверка жюри начата» (⬡)."
      },
      {
        en: "<b>Left Branch Loop (IT):</b> <b>XOR-join</b> (merges 'AV check started' + 'AV equipment fixed') → 'Test AV system' (▭) → <b>XOR-split</b>: 'AV test passed' (⬡ → goes to closing AND-join!) vs. 'AV test failed' (⬡) → 'Fix AV equipment' (▭) → 'AV equipment fixed' (⬡ → loops back to Left XOR-join!).",
        ru: "<b>Цикл в левой ветке (IT):</b> <b>XOR-join</b> (объединяет «Проверка AV начата» + «Оборудование AV починено») → «Тестировать систему AV» (▭) → <b>XOR-split</b>: «Тест AV пройден» (⬡ → идёт в закрывающий AND-join!) vs «Тест AV провален» (⬡) → «Починить оборудование AV» (▭) → «Оборудование AV починено» (⬡ → возвращается в левый XOR-join!)."
      },
      {
        en: "<b>Right Branch Loop + Nested XOR (Jury):</b> <b>XOR-join</b> (merges 'Jury check started' + 'Jury panel updated') → 'Confirm jury panel' (▭) → <b>XOR-split</b>: 'Jury confirmed' (⬡ → goes to closing AND-join!) vs. 'Judge declined' (⬡) → 'Choose jury remedy' (▭) → <b>nested XOR-split</b> ('Replacement selected' → 'Invite replacement' || 'Shorter panel selected' → 'Shorten jury panel') → <b>nested XOR-join</b> → 'Jury panel updated' (⬡ → loops back to Right XOR-join!).",
        ru: "<b>Цикл в правой ветке + вложенный XOR (жюри):</b> <b>XOR-join</b> (объединяет «Проверка жюри начата» + «Состав жюри обновлён») → «Подтвердить жюри» (▭) → <b>XOR-split</b>: «Жюри подтверждено» (⬡ → идёт в закрывающий AND-join!) vs «Судья отказался» (⬡) → «Выбрать способ решения по жюри» (▭) → <b>вложенный XOR-split</b> («Выбрана замена» → «Пригласить замену» || «Выбрано сокращение» → «Сократить жюри») → <b>вложенный XOR-join</b> → «Состав жюри обновлён» (⬡ → возвращается в правый XOR-join!)."
      },
      {
        en: "<b>Synchronize &amp; Finish:</b> Closing <b>AND-join (∧)</b> merges ONLY the two passing Events ('AV test passed' + 'Jury confirmed') → 'Approve Pitch Night' (▭) → 'Pitch Night approved' (⬡) → 'Publish schedule' (▭) → <b>End Event: 'Schedule published'</b>.",
        ru: "<b>Синхронизация и завершение:</b> закрывающий <b>AND-join (∧)</b> объединяет ТОЛЬКО два успешных События («Тест AV пройден» + «Жюри подтверждено») → «Одобрить Pitch Night» (▭) → «Pitch Night одобрен» (⬡) → «Опубликовать расписание» (▭) → <b>Конечное событие: «Расписание опубликовано»</b>."
      }
    ],
    checklist_en: "✓ Each parallel branch has its own independent retry loop · ✓ Nested XOR remedy inside Right loop is preceded by a Function · ✓ Only passing Events enter closing AND-join · ✓ Zero syntax errors.",
    checklist_ru: "✓ У каждой параллельной ветки свой независимый цикл доработки · ✓ Перед вложенным XOR в правой ветке стоит Функция · ✓ В закрывающий AND-join входят только успешные События · ✓ Ноль синтаксических ошибок."
  },
  {
    id: "ex4",
    level: "Level 4 · Boss Exam",
    badgeColor: "#9333ea",
    title_en: "Example 4: Custom Laptop Order (Stock Branch + Quality Loop + AND with Nested XOR Payment)",
    title_ru: "Пример 4: Заказ кастомного ноутбука (Склад + Цикл качества + AND с вложенным XOR оплаты)",
    prompt_raw_en: "A company receives a custom laptop order. A clerk checks whether all components are in stock. If some components are missing, the purchasing team orders them and waits until they arrive. Once all components are ready, technicians assemble and test the laptop. If the quality test fails, technicians repair the defect and test the laptop again. Once the laptop passes the quality test, two activities happen at the same time: the warehouse packs the laptop and prints the shipping label, while the customer pays the invoice either by credit card or by bank transfer. When both the package is ready and payment is confirmed, the company dispatches the laptop. The process ends when the laptop is dispatched.",
    prompt_hl_en: "A company receives a custom laptop order. A clerk checks whether all components are in stock. <mark class='hl-xor'>[XOR SKIP/BUY] If some components are missing, the purchasing team orders them and waits until they arrive.</mark> Once all components are ready, technicians assemble and test the laptop. <mark class='hl-loop'>[XOR QUALITY LOOP] If the quality test fails, technicians repair the defect and test the laptop again.</mark> <mark class='hl-and'>[AND WITH NESTED XOR] Once the laptop passes the quality test, two activities happen at the same time: the warehouse packs the laptop and prints the shipping label, while the customer pays the invoice <mark class='hl-xor'>either by credit card or by bank transfer</mark>. When both the package is ready and payment is confirmed,</mark> the company dispatches the laptop. The process ends when the laptop is dispatched.",
    prompt_ru: "Компания получает заказ на кастомный ноутбук. Сотрудник проверяет, есть ли все комплектующие на складе. Если каких-то деталей не хватает, отдел закупок заказывает их и ждёт прибытия. Как только все комплектующие готовы, техники собирают и тестируют ноутбук. Если тест качества провален, техники устраняют дефект и снова тестируют ноутбук. Как только ноутбук проходит тест качества, одновременно происходят два действия: склад упаковывает ноутбук и печатает транспортную этикетку, а клиент оплачивает счёт либо банковской картой, либо банковским переводом. Когда и посылка готова, и оплата подтверждена, компания отправляет ноутбук. Процесс заканчивается, когда ноутбук отправлен.",
    steps: [
      {
        en: "<b>Stock Check (×):</b> 'Check component stock' (▭) → <b>XOR-split</b>: 'All parts in stock' (⬡) vs. 'Parts missing' (⬡) → 'Order missing components' (▭) → 'Missing parts arrived' (⬡).",
        ru: "<b>Проверка склада (×):</b> «Проверить наличие комплектующих» (▭) → <b>XOR-split</b>: «Все детали в наличии» (⬡) vs «Деталей не хватает» (⬡) → «Заказать недостающие детали» (▭) → «Недостающие детали прибыли» (⬡)."
      },
      {
        en: "<b>3-Input XOR-Join for Assembly + Quality Loop:</b> Merge 'All parts in stock', 'Missing parts arrived', AND loopback 'Defect repaired' into ONE <b>XOR-join</b> → 'Assemble &amp; test laptop' (▭) → <b>XOR-split</b>: 'Quality test failed' (⬡) → 'Repair defect' (▭) → 'Defect repaired' (⬡ → back to XOR-join!) vs. 'Quality test passed' (⬡).",
        ru: "<b>3-входовый XOR-join для сборки + цикла качества:</b> объединяем «Все детали в наличии», «Недостающие детали прибыли» И возврат «Дефект исправлен» в ОДИН <b>XOR-join</b> → «Собрать и протестировать ноутбук» (▭) → <b>XOR-split</b>: «Тест качества провален» (⬡) → «Устранить дефект» (▭) → «Дефект исправлен» (⬡ → назад в XOR-join!) vs «Тест качества пройден» (⬡)."
      },
      {
        en: "<b>Parallel AND with Nested XOR Payment:</b> 'Quality test passed' (⬡) → <b>AND-split (∧)</b>: Left = 'Pack laptop &amp; print label' (▭) → 'Package ready' (⬡); Right = 'Select payment method' (▭) → <b>XOR-split</b> ('Card selected' → 'Pay by credit card' || 'Bank transfer selected' → 'Pay by bank transfer') → <b>XOR-join</b> → 'Payment confirmed' (⬡).",
        ru: "<b>Параллельный AND с вложенным XOR оплаты:</b> «Тест качества пройден» (⬡) → <b>AND-split (∧)</b>: слева «Упаковать ноутбук и напечатать этикетку» (▭) → «Посылка готова» (⬡); справа «Выбрать способ оплаты» (▭) → <b>XOR-split</b> («Выбрана карта» → «Оплатить картой» || «Выбран перевод» → «Оплатить переводом») → <b>XOR-join</b> → «Оплата подтверждена» (⬡)."
      },
      {
        en: "<b>Synchronize &amp; Dispatch:</b> Closing <b>AND-join (∧)</b> merges 'Package ready' (⬡) + 'Payment confirmed' (⬡) → 'Dispatch laptop' (▭) → <b>End Event: 'Laptop dispatched'</b>.",
        ru: "<b>Синхронизация и отправка:</b> закрывающий <b>AND-join (∧)</b> объединяет «Посылка готова» (⬡) + «Оплата подтверждена» (⬡) → «Отправить ноутбук» (▭) → <b>Конечное событие: «Ноутбук отправлен»</b>."
      }
    ],
    checklist_en: "✓ 3-input XOR-join cleanly handles both stock branches AND quality loop · ✓ Nested XOR payment inside right AND branch has Function before split · ✓ Closing AND-join waits for BOTH package & payment.",
    checklist_ru: "✓ 3-входовый XOR-join чисто объединяет обе ветки склада И цикл качества · ✓ Вложенный XOR оплаты в правой ветке AND имеет Функцию перед разветвлением · ✓ Закрывающий AND-join ждёт И посылку, И оплату."
  }
];

// Clean, verified top-to-bottom SVG graph specifications for all 4 practice examples
window.DI_EPC_GRAPHS = {
  ex1: {
    w: 560, h: 910,
    nodes: [
      { id: "e1", type: "E", x: 195, y: 34, lines: ["Scholarship", "application needed"] },
      { id: "f1", type: "F", x: 195, y: 108, lines: ["Upload application", "form"] },
      { id: "e2", type: "E", x: 195, y: 182, lines: ["Application", "uploaded"] },
      { id: "x1", type: "XOR", x: 195, y: 244 },
      { id: "f2", type: "F", x: 195, y: 312, lines: ["Check required", "documents"] },
      { id: "x2", type: "XOR", x: 195, y: 374 },
      { id: "e3", type: "E", x: 195, y: 442, lines: ["Documents", "complete"] },
      { id: "e4", type: "E", x: 430, y: 374, lines: ["Documents", "missing"] },
      { id: "f3", type: "F", x: 430, y: 306, lines: ["Upload missing", "files"] },
      { id: "e5", type: "E", x: 430, y: 244, lines: ["Missing files", "uploaded"] },
      { id: "f4", type: "F", x: 195, y: 514, lines: ["Approve", "eligibility"] },
      { id: "e6", type: "E", x: 195, y: 584, lines: ["Eligibility", "approved"] },
      { id: "a1", type: "AND", x: 350, y: 584 },
      { id: "f5", type: "F", x: 255, y: 654, lines: ["Prepare payment", "transfer"] },
      { id: "f6", type: "F", x: 445, y: 654, lines: ["Issue scholarship", "certificate"] },
      { id: "a2", type: "AND", x: 350, y: 722 },
      { id: "e7", type: "E", x: 140, y: 722, lines: ["Transfer & cert.", "ready"] },
      { id: "f7", type: "F", x: 140, y: 794, lines: ["Send confirmation", "email"] },
      { id: "e8", type: "E", x: 140, y: 866, lines: ["Confirmation", "email sent"] }
    ],
    edges: [
      ["e1", "f1"], ["f1", "e2"], ["e2", "x1"], ["x1", "f2"], ["f2", "x2"],
      ["x2", "e3"], ["x2", "e4"], ["e4", "f3"], ["f3", "e5"],
      { from: "e5", to: "x1", dashed: true },
      ["e3", "f4"], ["f4", "e6"], ["e6", "a1"],
      ["a1", "f5"], ["a1", "f6"], ["f5", "a2"], ["f6", "a2"],
      ["a2", "e7"], ["e7", "f7"], ["f7", "e8"]
    ]
  },

  ex2: {
    w: 760, h: 1060,
    nodes: [
      { id: "e1", type: "E", x: 310, y: 34, lines: ["Camera kit", "needed"] },
      { id: "f1", type: "F", x: 310, y: 102, lines: ["Submit booking", "request"] },
      { id: "e2", type: "E", x: 310, y: 170, lines: ["Booking request", "submitted"] },
      { id: "f2", type: "F", x: 310, y: 238, lines: ["Check camera", "availability"] },
      { id: "x1", type: "XOR", x: 310, y: 298 },
      { id: "e3", type: "E", x: 200, y: 362, lines: ["Camera", "available"] },
      { id: "e4", type: "E", x: 590, y: 362, lines: ["Camera", "unavailable"] },
      { id: "f3", type: "F", x: 590, y: 432, lines: ["Notify student", "of unavailability"] },
      { id: "e5", type: "E", x: 590, y: 502, lines: ["Request rejected", "(Process ends)"] },
      { id: "f4", type: "F", x: 200, y: 432, lines: ["Reserve", "camera"] },
      { id: "e6", type: "E", x: 200, y: 502, lines: ["Camera", "reserved"] },
      { id: "f5", type: "F", x: 200, y: 570, lines: ["Check accessory", "needs"] },
      { id: "x2", type: "XOR", x: 200, y: 630 },
      { id: "e7", type: "E", x: 92, y: 718, lines: ["No extras", "needed"] },
      { id: "e8", type: "E", x: 380, y: 630, lines: ["Extras", "needed"] },
      { id: "f6", type: "F", x: 560, y: 630, lines: ["Identify required", "accessories"] },
      { id: "o1", type: "OR", x: 560, y: 690 },
      { id: "e9", type: "E", x: 345, y: 748, lines: ["Tripod", "needed"] },
      { id: "e10", type: "E", x: 515, y: 748, lines: ["External mic", "needed"] },
      { id: "e11", type: "E", x: 680, y: 748, lines: ["Lighting kit", "needed"] },
      { id: "f7", type: "F", x: 345, y: 814, lines: ["Pack tripod"] },
      { id: "f8", type: "F", x: 515, y: 814, lines: ["Pack mic"] },
      { id: "f9", type: "F", x: 680, y: 814, lines: ["Pack lights"] },
      { id: "o2", type: "OR", x: 515, y: 874 },
      { id: "e12", type: "E", x: 335, y: 874, lines: ["Accessories", "prepared"] },
      { id: "x3", type: "XOR", x: 160, y: 874 },
      { id: "f10", type: "F", x: 160, y: 944, lines: ["Hand over", "camera kit"] },
      { id: "e13", type: "E", x: 160, y: 1014, lines: ["Camera kit", "handed over"] }
    ],
    edges: [
      ["e1", "f1"], ["f1", "e2"], ["e2", "f2"], ["f2", "x1"],
      ["x1", "e3"], ["x1", "e4"], ["e4", "f3"], ["f3", "e5"],
      ["e3", "f4"], ["f4", "e6"], ["e6", "f5"], ["f5", "x2"],
      ["x2", "e7"], ["x2", "e8"], ["e8", "f6"], ["f6", "o1"],
      ["o1", "e9"], ["o1", "e10"], ["o1", "e11"],
      ["e9", "f7"], ["e10", "f8"], ["e11", "f9"],
      ["f7", "o2"], ["f8", "o2"], ["f9", "o2"],
      ["o2", "e12"], ["e12", "x3"], ["e7", "x3"],
      ["x3", "f10"], ["f10", "e13"]
    ]
  },

  ex3: {
    w: 855, h: 915,
    nodes: [
      { id: "e1", type: "E", x: 400, y: 34, lines: ["Pitch Night", "planned"] },
      { id: "f1", type: "F", x: 400, y: 100, lines: ["Reserve hall &", "start parallel checks"] },
      { id: "a1", type: "AND", x: 400, y: 160 },
      // Left branch: IT AV check + loop
      { id: "e2", type: "E", x: 225, y: 222, lines: ["AV check", "started"] },
      { id: "x1", type: "XOR", x: 225, y: 282 },
      { id: "f2", type: "F", x: 225, y: 348, lines: ["Test AV", "system"] },
      { id: "x2", type: "XOR", x: 225, y: 408 },
      { id: "e3", type: "E", x: 255, y: 484, lines: ["AV test", "passed"] },
      { id: "e4", type: "E", x: 85, y: 484, lines: ["AV test", "failed"] },
      { id: "f3", type: "F", x: 85, y: 382, lines: ["Fix AV", "equipment"] },
      { id: "e5", type: "E", x: 85, y: 282, lines: ["AV equipment", "fixed"] },
      // Right branch: Jury check + loop + nested XOR
      { id: "e6", type: "E", x: 560, y: 222, lines: ["Jury check", "started"] },
      { id: "x3", type: "XOR", x: 560, y: 282 },
      { id: "f4", type: "F", x: 560, y: 348, lines: ["Confirm jury", "panel"] },
      { id: "x4", type: "XOR", x: 560, y: 408 },
      { id: "e7", type: "E", x: 460, y: 484, lines: ["Jury", "confirmed"] },
      { id: "e8", type: "E", x: 675, y: 484, lines: ["Judge", "declined"] },
      { id: "f5", type: "F", x: 675, y: 554, lines: ["Choose jury", "remedy"] },
      { id: "x5", type: "XOR", x: 675, y: 612 },
      { id: "e9", type: "E", x: 575, y: 672, lines: ["Replacement", "selected"] },
      { id: "e10", type: "E", x: 755, y: 672, lines: ["Shorter panel", "selected"] },
      { id: "f6", type: "F", x: 575, y: 740, lines: ["Invite", "replacement"] },
      { id: "f7", type: "F", x: 755, y: 740, lines: ["Shorten jury", "panel"] },
      { id: "x6", type: "XOR", x: 665, y: 800 },
      { id: "e11", type: "E", x: 755, y: 282, lines: ["Jury panel", "updated"] },
      // Join & finish
      { id: "a2", type: "AND", x: 355, y: 578 },
      { id: "f8", type: "F", x: 355, y: 650, lines: ["Approve", "Pitch Night"] },
      { id: "e12", type: "E", x: 355, y: 722, lines: ["Pitch Night", "approved"] },
      { id: "f9", type: "F", x: 355, y: 794, lines: ["Publish", "schedule"] },
      { id: "e13", type: "E", x: 355, y: 866, lines: ["Schedule", "published"] }
    ],
    edges: [
      ["e1", "f1"], ["f1", "a1"],
      ["a1", "e2"], ["a1", "e6"],
      ["e2", "x1"], ["x1", "f2"], ["f2", "x2"],
      ["x2", "e3"], ["x2", "e4"], ["e4", "f3"], ["f3", "e5"],
      { from: "e5", to: "x1", dashed: true },
      ["e6", "x3"], ["x3", "f4"], ["f4", "x4"],
      ["x4", "e7"], ["x4", "e8"], ["e8", "f5"], ["f5", "x5"],
      ["x5", "e9"], ["x5", "e10"], ["e9", "f6"], ["e10", "f7"],
      ["f6", "x6"], ["f7", "x6"],
      { from: "x6", to: "e11", routed: "right", routeX: 828 },
      { from: "e11", to: "x3", dashed: true },
      ["e3", "a2"], ["e7", "a2"], ["a2", "f8"], ["f8", "e12"], ["e12", "f9"], ["f9", "e13"]
    ]
  },

  ex4: {
    w: 760, h: 1170,
    nodes: [
      { id: "e1", type: "E", x: 300, y: 34, lines: ["Custom laptop", "order received"] },
      { id: "f1", type: "F", x: 300, y: 100, lines: ["Check component", "stock"] },
      { id: "x1", type: "XOR", x: 300, y: 160 },
      { id: "e2", type: "E", x: 185, y: 224, lines: ["All parts", "in stock"] },
      { id: "e3", type: "E", x: 465, y: 224, lines: ["Parts", "missing"] },
      { id: "f2", type: "F", x: 465, y: 294, lines: ["Order missing", "components"] },
      { id: "e4", type: "E", x: 465, y: 362, lines: ["Missing parts", "arrived"] },
      { id: "x2", type: "XOR", x: 300, y: 362 },
      { id: "f3", type: "F", x: 300, y: 432, lines: ["Assemble & test", "laptop"] },
      { id: "x3", type: "XOR", x: 300, y: 494 },
      { id: "e5", type: "E", x: 92, y: 494, lines: ["Quality test", "failed"] },
      { id: "f4", type: "F", x: 92, y: 424, lines: ["Repair", "defect"] },
      { id: "e6", type: "E", x: 92, y: 362, lines: ["Defect", "repaired"] },
      { id: "e7", type: "E", x: 300, y: 562, lines: ["Quality test", "passed"] },
      { id: "a1", type: "AND", x: 300, y: 622 },
      // Left branch: Pack
      { id: "f5", type: "F", x: 145, y: 716, lines: ["Pack laptop &", "print label"] },
      { id: "e8", type: "E", x: 145, y: 842, lines: ["Package", "ready"] },
      // Right branch: Nested XOR Payment
      { id: "f6", type: "F", x: 515, y: 676, lines: ["Select payment", "method"] },
      { id: "x4", type: "XOR", x: 515, y: 734 },
      { id: "e9", type: "E", x: 390, y: 794, lines: ["Card", "selected"] },
      { id: "e10", type: "E", x: 640, y: 794, lines: ["Bank transfer", "selected"] },
      { id: "f7", type: "F", x: 390, y: 860, lines: ["Pay by", "credit card"] },
      { id: "f8", type: "F", x: 640, y: 860, lines: ["Pay by bank", "transfer"] },
      { id: "x5", type: "XOR", x: 515, y: 920 },
      { id: "e11", type: "E", x: 515, y: 984, lines: ["Payment", "confirmed"] },
      // Final Join & Dispatch
      { id: "a2", type: "AND", x: 300, y: 984 },
      { id: "f9", type: "F", x: 300, y: 1054, lines: ["Dispatch", "laptop"] },
      { id: "e12", type: "E", x: 300, y: 1124, lines: ["Laptop", "dispatched"] }
    ],
    edges: [
      ["e1", "f1"], ["f1", "x1"], ["x1", "e2"], ["x1", "e3"],
      ["e3", "f2"], ["f2", "e4"], ["e2", "x2"], ["e4", "x2"],
      ["x2", "f3"], ["f3", "x3"], ["x3", "e5"], ["e5", "f4"], ["f4", "e6"],
      { from: "e6", to: "x2", dashed: true },
      ["x3", "e7"], ["e7", "a1"],
      ["a1", "f5"], ["f5", "e8"],
      ["a1", "f6"], ["f6", "x4"], ["x4", "e9"], ["x4", "e10"],
      ["e9", "f7"], ["e10", "f8"], ["f7", "x5"], ["f8", "x5"],
      ["x5", "e11"], ["e8", "a2"], ["e11", "a2"],
      ["a2", "f9"], ["f9", "e12"]
    ]
  }
};
