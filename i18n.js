// SAMOT website i18n — full RU/EN dictionary, system autodetect, persistent choice
(function () {
  const DICT = {
  ". Игроки получат игру по кнопке.": ". Players get the game via the button.",
  "1. Соберите игру": "1. Build the game",
  "2. Залейте на GitHub": "2. Upload to GitHub",
  "3. Укажите манифест": "3. Specify the manifest",
  "SAMOT Launcher открывает все ваши проекты из одной библиотеки: переключение в сайдбаре, у каждого свой прогресс и запуск.": "SAMOT Launcher opens all your projects from one library: switch in the sidebar, each with its own progress and launch.",
  "SAMOT для Windows": "SAMOT for Windows",
  "SAMOT — Твой мир. Твоя игра. Твой лаунчер.": "SAMOT — Your world. Your game. Your launcher.",
  "Windows 10 и новее · бесплатно · исходный код открыт": "Windows 10 and newer · free · open source",
  "Автообновление игры и клиента": "Auto-updates for the game and client",
  "Автоопределение точки входа (.exe)": "Auto-detects the entry point (.exe)",
  "Аналитика устройств и выгрузка CSV": "Device analytics and CSV export",
  "В админке → «📦 Релиз и манифест»: владелец, репозиторий, тег, вставьте": "In the admin panel → \"📦 Release & manifest\": owner, repository, tag, paste",
  "Ваша игра внутри SAMOT — за пару вечеров": "Your game inside SAMOT — in a couple of evenings",
  "Возможности": "Features",
  "Всё управление без SQL и кода": "All management without SQL or code",
  "Дельта-обновления": "Delta updates",
  "Для игроков": "For players",
  "Для разработчиков": "For developers",
  "Доведено до ума": "Polished to perfection",
  "Докачка с места обрыва": "Resume from where it stopped",
  "Домашний лаунчер для игроков: несколько игр и программ в одном окне, новости прямо в приложении, карусель баннеров на главной.": "A home launcher for players: multiple games and apps in one window, news right in the app, a banner carousel on the home screen.",
  "Игры": "Games",
  "Исходники на GitHub →": "Source code on GitHub →",
  "Каждый файл сверяется по SHA-256; отсутствующие и битые перекачиваются автоматически, точечно.": "Every file is verified by SHA-256; missing and corrupted files are re-downloaded automatically, file by file.",
  "Клиент, админка и база схемы — в открытых репозиториях. Никакой магии: видно, что и куда отправляется.": "The client, admin panel and database schema are in open repositories. No magic: you can see what is sent and where.",
  "Мы строим SAMOT не только как платформу. Внутри уже готовятся собственные игры — они будут распространяться через SAMOT Launcher, а обновления будут прилетать сами.": "We are building SAMOT not only as a platform. Our own games are in the works — they will be distributed through SAMOT Launcher, and updates will arrive automatically.",
  "Наши собственные игры": "Our own games",
  "Несколько проектов в одном окне": "Multiple projects in one window",
  "Новости внутри": "News inside",
  "Новости и баннеры проекта": "Project news and banners",
  "Оборвалась связь или перезапустился лаунчер — загрузка продолжается с того же байта, а не с нуля.": "Connection lost or launcher restarted — the download continues from the same byte, not from zero.",
  "Одно окно — много игр": "One window — many games",
  "Открытый код": "Open source",
  "Открыть SAMOT Admin →": "Open SAMOT Admin →",
  "Панель администратора и разработчика: проекты и роли, новости, баннеры, баны игроков, аналитика, публикация обновлений клиента.": "Admin and developer panel: projects and roles, news, banners, player bans, analytics, client update publishing.",
  "Панель администратора: проекты, новости, обновления. 87 МБ.": "Admin panel: projects, news, updates. 87 MB.",
  "Патчноты, анонсы и баннеры прямо в лаунчере — игрок узнаёт о событии без внешних соцсетей.": "Patch notes, announcements and banners right in the launcher — players learn about events without external social networks.",
  "Экосистема": "Ecosystem",
  "Экосистема SAMOT": "The SAMOT ecosystem",
  "Экосистема дистрибуции игр и ПО. Один установщик у игрока, один манифест у разработчика, никакой возни с обновлениями — SAMOT делает это сам.": "A game and software distribution ecosystem. One installer for the player, one manifest for the developer, no update hassle — SAMOT handles it all.",
  "Политика конфиденциальности": "Privacy policy",
  "Портативный .exe, 72 МБ": "Portable .exe, 72 MB",
  "Почему SAMOT": "Why SAMOT",
  "Прикрепите содержимое": "Attach the contents of",
  "Проверка целостности": "Integrity verification",
  "Публикация обновления клиента для всех": "Publish client updates for everyone",
  "Разработчикам": "For developers",
  "Релиз игры вместо часа возни": "A game release instead of an hour of hassle",
  "Сборка релиза игры в один клик: паки + SHA-256 + манифест. 72 МБ, portable.": "Build a game release in one click: packs + SHA-256 + manifest. 72 MB, portable.",
  "Связь с разработчиком": "Contact the developer",
  "Скачайте": "Download",
  "Скачать": "Download",
  "Скачать Packager →": "Download Packager →",
  "Скачать SAMOT Launcher": "Download SAMOT Launcher",
  "Скачиваются только изменённые файлы — паки и послойная проверка SHA-256. Новая версия игры без перекачки всей библиотеки.": "Only changed files are downloaded — packs and layered SHA-256 verification. A new game version without re-downloading the whole library.",
  "Скоро в SAMOT": "Coming soon to SAMOT",
  "ТВОЙ МИР · ТВОЯ ИГРА · ТВОЙ ЛАУНЧЕР": "YOUR WORLD · YOUR GAME · YOUR LAUNCHER",
  "Уведомить о релизе": "Notify me about the release",
  "Установщик клиента, 86 МБ.": "Client installer, 86 MB.",
  "Установщики подписаны самоподписанным сертификатом SAMOT — при первом запуске Windows SmartScreen может показать предупреждение. Исходный код открыт:": "Installers are signed with a self-signed SAMOT certificate — Windows SmartScreen may show a warning on first launch. The source code is open:",
  "Утилита": "Utility",
  "Утилита для разработчиков: выбирает папку игры, пакует файлы в паки с SHA-256, собирает манифест и инструкцию для GitHub Release.": "A developer utility: selects the game folder, packs files into SHA-256 packs, builds a manifest and instructions for a GitHub Release.",
  "Что внутри": "What is inside",
  "Я разработчик →": "I am a developer →",
  "к релизу с тегом": "to a release with tag",
  "с паками и манифестом готова.": "with packs and a manifest is ready.",
  "— игра окажется в вашем корпоративном репозитории.": "— the game will appear in your corporate repository.",
  "→ выберите папку игры → «Собрать релиз». Папка": "→ select the game folder → \"Build release\". The folder",
  "SAMOT — экосистема дистрибуции игр и ПО: SAMOT Launcher для игроков, SAMOT Admin для разработчиков, SAMOT Packager для выпуска игр в два клика. Дельта-обновления, докачка с места обрыва, SHA-256-проверка каждого файла.": "SAMOT — a game and software distribution ecosystem: SAMOT Launcher for players, SAMOT Admin for developers, SAMOT Packager for publishing games in two clicks. Delta updates, resume from interruption, SHA-256 verification of every file.",
  "SAMOT Launcher и SAMOT Admin: один установщик, автообновления, новости и баннеры прямо в лаунчере.": "SAMOT Launcher and SAMOT Admin: one installer, auto-updates, news and banners right in the launcher.",
  "SAMOT — эмблема": "SAMOT — emblem",
  "mailto:rushgema@gmail.com?subject=SAMOT%20—%20уведомить%20о%20релизе": "mailto:rushgema@gmail.com?subject=SAMOT%20-%20notify%20about%20release",
  "Служебные документы": "Legal documents",
  "Политика конфиденциальности — SAMOT": "Privacy Policy — SAMOT",
  "Последнее обновление: 12 ноября 2026 г. · SAMOT": "Last updated: November 12, 2026 · SAMOT",
  "← Назад на главную": "← Back to home",
  "Согласия и юридические журналы": "Consents and legal logs",
  "Оглавление": "Table of contents",
  "Оператор данных": "Data controller",
  "Состав обрабатываемых данных": "Data we process",
  "Цели обработки": "Purposes of processing",
  "Правовые основания": "Legal basis",
  "Кому передаются данные": "Who data is shared with",
  "Сроки хранения": "Retention periods",
  "Ваши права": "Your rights",
  "Как удалить свои данные": "How to delete your data",
  "Безопасность": "Security",
  "Изменения политики": "Changes to this policy",
  "Контакты": "Contacts",
  "Главная": "Home",
  "1. Оператор данных": "1. Data controller",
  "2. Состав обрабатываемых данных": "2. Data we process",
  "3. Цели обработки": "3. Purposes of processing",
  "4. Правовые основания": "4. Legal basis",
  "5. Кому передаются данные": "5. Who data is shared with",
  "6. Сроки хранения": "6. Retention periods",
  "7. Ваши права": "7. Your rights",
  "8. Как удалить свои данные": "8. How to delete your data",
  "9. Безопасность": "9. Security",
  "10. Изменения политики": "10. Changes to this policy",
  "11. Контакты": "11. Contacts",
  "Команда разработчиков SAMOT уважает вашу приватность. Ниже перечислено, что мы собираем, зачем, где и сколько хранится, и как вы можете управлять своими данными. Документ распространяется на SAMOT Launcher и SAMOT Admin.": "The SAMOT development team respects your privacy. Below is what we collect, why, where and for how long it is stored, and how you can manage your data. This document applies to SAMOT Launcher and SAMOT Admin.",
  "Оператор": "Controller",
  "— команда разработчиков SAMOT. Контакт для любых обращений по персональным данным:": "— the SAMOT development team. Contact for any personal data inquiries:",
  "(либо «Поддержка» → «Связь с разработчиком» прямо в лаунчере).": "(or \"Support\" → \"Contact the developer\" right in the launcher).",
  "Данные аккаунта.": "Account data.",
  "Email и пароль — только в хэшированном виде (аутентификация через Supabase Auth). При входе через Google — email и имя профиля из Google.": "Email and password — stored only as hashes (authentication via Supabase Auth). When signing in with Google — email and profile name from Google.",
  "Данные об устройстве.": "Device data.",
  "Идентификатор и имя устройства, модель и версия ОС, версия приложения.": "Device identifier and name, OS model and version, app version.",
  "Технические данные сеансов.": "Technical session data.",
  "IP-адрес, метки времени сеансов и запусков.": "IP address, session and launch timestamps.",
  "Данные об использовании.": "Usage data.",
  "Установленные проекты, история загрузок и запусков, уведомления, которые вы читаете в лаунчере.": "Installed projects, download and launch history, notifications you read in the launcher.",
  "Обращения в поддержку.": "Support requests.",
  "Текст и вложения (включая скриншоты, если вы их прикладываете к баг-репорту).": "Text and attachments (including screenshots if you attach them to a bug report).",
  "Создание и ведение вашего аккаунта, аутентификация.": "Creating and maintaining your account, authentication.",
  "Скачивание, установка и обновление игр и ПО в лаунчере.": "Downloading, installing and updating games and software in the launcher.",
  "Доставка новостей и уведомлений разработчиков проектов.": "Delivering news and developer notifications about projects.",
  "Безопасность: защита от злоупотреблений, банов и предотвращение нарушений.": "Security: protection against abuse, bans and violation prevention.",
  "Рассмотрение баг-репортов и обращений в поддержку.": "Handling bug reports and support requests.",
  "Агрегированная аналитика (без идентификации конкретного пользователя).": "Aggregated analytics (without identifying a specific user).",
  "Выполнение требований закона.": "Compliance with legal requirements.",
  "Явное согласие": "Explicit consent",
  "— при регистрации вы принимаете Пользовательское соглашение и даёте согласие на обработку ПД.": "— upon registration you accept the User Agreement and consent to personal data processing.",
  "Исполнение договора": "Contract performance",
  "(предоставление доступа к сервису) — на время использования SAMOT.": "(providing access to the service) — for the duration of your use of SAMOT.",
  "Законный интерес": "Legitimate interests",
  "— безопасность, предотвращение фрода и злоупотреблений.": "— security, fraud and abuse prevention.",
  "Мы не продаём персональные данные и не передаём их рекламодателям.": "We do not sell personal data and do not share it with advertisers.",
  "Передача возможна только двум обработчикам, по договору об обработке данных (DPA):": "Data may be shared only with two processors under data processing agreements (DPA):",
  "(база данных, аутентификация, хостинг — США/ЕС) и": "(database, authentication, hosting — US/EU) and",
  "(если вы входите через «Войти через Google»).": "(if you sign in with \"Sign in with Google\").",
  "Мы также раскроем данные, если этого требует закон или официальный запрос уполномоченного органа.": "We may also disclose data if required by law or an official request from an authorized authority.",
  "Данные аккаунта": "Account data",
  "— пока активен аккаунт, плюс до 90 дней после удаления для восстановления и аудита.": "— while the account is active, plus up to 90 days after deletion for recovery and audit.",
  "Данные сеансов и событий": "Session and event data",
  "— агрегируются и обезличиваются в течение 12 месяцев; углубленные логи — до 24 месяцев в целях безопасности.": "— aggregated and anonymized within 12 months; detailed logs — up to 24 months for security purposes.",
  "Баг-репорты и обращения": "Bug reports and support requests",
  "— до 24 месяцев с момента закрытия обращения.": "— up to 24 months from the time the request is closed.",
  "— в соответствии с требованиями закона о защите ПД.": "— in accordance with personal data protection laws.",
  "Запросить копию своих данных и их исправление.": "Request a copy of your data and its correction.",
  "Отозвать согласие (это равнозначно удалению аккаунта).": "Withdraw consent (equivalent to deleting your account).",
  "Потребовать ограничения или прекращения обработки.": "Request restriction or cessation of processing.",
  "Подать жалобу в надзорный орган по защите ПД вашей страны.": "Lodge a complaint with the data protection authority in your country.",
  "Внутри лаунчера:": "Inside the launcher:",
  "Настройки → «Удалить мой аккаунт и все данные» → введите email для подтверждения. Аккаунт и связанные данные будут удалены в течение 30 дней.": "Settings → \"Delete my account and all data\" → enter your email to confirm. The account and related data will be deleted within 30 days.",
  "Письмом:": "By email:",
  "напишите на": "write to",
  "— удаление выполняется вручную в тот же срок.": "— deletion will be performed manually within the same period.",
  "TLS при передаче, шифрование «в покое», разделение доступа (RLS на уровне базы), хранение паролей только в хэшированном виде, контроль доступа по принципу «нужно знать». Ни один сервис не гарантирует 100% защиты — пожалуйста, используйте уникальный пароль и, по возможности, двухфакторную аутентификацию Google.": "TLS in transit, encryption at rest, access separation (RLS at database level), passwords stored only as hashes, least-privilege access control. No service can guarantee 100% protection — please use a unique password and, where possible, Google two-factor authentication.",
  "При существенных изменениях мы опубликуем новую версию на этой странице и предупредим в лаунчере. Продолжая пользоваться SAMOT после публикации, вы принимаете обновлённую политику.": "For significant changes we will publish a new version on this page and notify you in the launcher. By continuing to use SAMOT after publication, you accept the updated policy.",
  "Вопросы и запросы по данным:": "Data questions and requests:",
  "Политика конфиденциальности проекта SAMOT: какие данные собирает лаунчер, зачем, где хранятся, сроки хранения и как удалить свои данные.": "SAMOT Privacy Policy: what data the launcher collects, why, where it is stored, retention periods and how to delete your data."
};
  const TRANSLATED_ATTRS = ['title', 'alt', 'placeholder', 'aria-label', 'content', 'data-tooltip', 'value', 'href'];
  const STORAGE_KEY = 'samot_site_lang';

  function detect() {
    const l = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'ru'];
    return l.some(function (x) { return String(x).toLowerCase().startsWith('ru'); }) ? 'ru' : 'en';
  }
  function getPref() {
    try { return localStorage.getItem(STORAGE_KEY) || 'system'; } catch (e) { return 'system'; }
  }
  function setPref(v) {
    try { localStorage.setItem(STORAGE_KEY, v); } catch (e) {}
    apply();
  }
  function resolve() {
    const p = getPref();
    return (p === 'ru' || p === 'en') ? p : detect();
  }

  function translateText(s, L) {
    if (!s) return s;
    const t = s.trim();
    if (!t) return s;
    if (L === 'en') {
      const en = DICT[t];
      if (!en) return s;
      return s.replace(t, en);
    }
    // RU: restore original if we previously translated it
    let back = null;
    for (const k in DICT) {
      if (DICT[k] === t) { back = k; break; }
    }
    if (!back) return s;
    return s.replace(t, back);
  }

  let applying = false;
  function apply() {
    if (applying) return;
    applying = true;
    try {
      const L = resolve();
      document.documentElement.lang = L;

      // Visible language buttons — strong, obvious active state
      document.querySelectorAll('.lang-flag').forEach(function (b) {
        const on = b.dataset.lang === L;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.style.background = on ? '#d8b25c' : 'transparent';
        b.style.color = on ? '#0c0e14' : '#a89f8a';
        b.style.border = on ? '1px solid #d8b25c' : '1px solid transparent';
        b.style.borderRadius = '3px';
        b.style.padding = '4px 8px';
        b.style.opacity = on ? '1' : '0.65';
        b.style.fontWeight = '800';
        b.style.textDecoration = 'none';
        b.style.cursor = 'pointer';
      });

      // Text nodes
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        if (n.parentElement && n.parentElement.closest('[data-no-i18n]')) return;
        if (!n.nodeValue || !n.nodeValue.trim()) return;
        if (n._samotOrig === undefined) n._samotOrig = n.nodeValue;
        const orig = n._samotOrig;
        if (L === 'en') {
          const en = DICT[orig.trim()];
          n.nodeValue = en ? orig.replace(orig.trim(), en) : orig;
        } else {
          n.nodeValue = orig;
        }
      });

      // Attributes
      const all = document.querySelectorAll('*');
      all.forEach(function (el) {
        if (el.closest && el.closest('[data-no-i18n]')) return;
        if (el._samotAttrs === undefined) el._samotAttrs = {};
        TRANSLATED_ATTRS.forEach(function (a) {
          const val = el.getAttribute(a);
          if (!val) return;
          if (el._samotAttrs[a] === undefined) el._samotAttrs[a] = val;
          const orig = el._samotAttrs[a];
          if (L === 'en') {
            const en = DICT[orig.trim()];
            el.setAttribute(a, en ? orig.replace(orig.trim(), en) : orig);
          } else {
            el.setAttribute(a, orig);
          }
        });
      });

      // Document title
      if (document._samotTitle === undefined) document._samotTitle = document.title;
      const tOrig = document._samotTitle;
      document.title = (L === 'en' && DICT[tOrig.trim()]) ? DICT[tOrig.trim()] : tOrig;

      const y = document.getElementById('y');
      if (y) y.textContent = String(new Date().getFullYear());
    } finally {
      applying = false;
    }
  }

  window.__samotLang = { apply: apply, set: setPref, setPref: setPref, getPref: getPref, dict: DICT };
  function init() {
    apply();
    document.querySelectorAll('.lang-flag').forEach(function (b) {
      b.addEventListener('click', function () { setPref(b.dataset.lang); });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) apply();
  });
})();
