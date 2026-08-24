const state = {
  activeTab: "site-login",
  openFaqIndex: 0,
  lang: "ru",
};

const content = {
  ru: {
    pageTitle: "Вход в Minecraft · Инструкция",
    heroTitle: "Пошаговая инструкция",
    heroText:
      "Быстрый гид по входу на сайте, входу в Launcher и установке никнейма. Все нужные шаги собраны в одном аккуратном месте.",
    funpayLabel: "FunPay",
    funpayName: "DIZAZIK",
    funpayNote: "Автор инструкции",
    languageLabel: "Язык сайта",
    languageText: "Переключайте язык интерфейса между русским и английским.",
    tabs: [
      { id: "site-login", label: "Вход на сайте" },
      { id: "launcher", label: "Вход в Launcher" },
      { id: "nick", label: "Смена ника" },
      { id: "faq", label: "FAQ" },
    ],
    footerMeta: "© 2026 · Инструкция по входу Minecraft",
    modalClose: "Закрыть",
    openImage: "Открыть",
    sections: {
      "site-login": {
        kicker: "Авторизация на сайте",
        title: "Вход на сайте",
        intro:
          "Следуйте шагам по порядку. Эта последовательность поможет быстро войти в аккаунт Minecraft через Microsoft и не запутаться в промежуточных окнах.",
        steps: [
          {
            title: "Нажмите вход через Microsoft",
            desc: "На сайте Minecraft откройте меню учётной записи и выберите вход через Microsoft.",
            image: "assets/images/site-login/step-1.webp",
            alt: "Вход на сайте Minecraft через Microsoft",
          },
          {
            title: "Введите почту от аккаунта",
            desc: "Укажите адрес электронной почты, который вы получили после покупки, и перейдите далее.",
            image: "assets/images/site-login/step-2.webp",
            alt: "Окно ввода почты Microsoft",
          },
          {
            title: "Отмените запрос ключа безопасности",
            desc: "Если появилось окно подтверждения личности, нажмите «Отмена».",
            image: "assets/images/site-login/step-3.jpg",
            alt: "Окно отмены подтверждения личности",
          },
          {
            title: "Выберите другой способ входа",
            desc: "В следующем окне нажмите «Войдите другим способом».",
            image: "assets/images/site-login/step-4.jpg",
            alt: "Окно выбора другого способа входа",
          },
          {
            title: "Переключитесь на вход по паролю",
            desc: "Выберите вариант «Используйте свой пароль».",
            image: "assets/images/site-login/step-5.jpg",
            alt: "Выбор входа по паролю",
          },
          {
            title: "Введите пароль и продолжите вход",
            desc: "Введите пароль от аккаунта Microsoft и нажмите кнопку продолжения.",
            image: "assets/images/site-login/step-6.jpg",
            alt: "Окно ввода пароля Microsoft",
          },
        ],
      },
      launcher: {
        kicker: "Minecraft Launcher",
        title: "Вход в Launcher",
        intro:
          "Ниже собраны экраны, которые могут появиться в официальном Launcher. Используйте те же данные Microsoft, что и при входе на сайте.",
        steps: [
          {
            title: "Откройте вход через Microsoft",
            desc: "На стартовом экране лаунчера нажмите кнопку Sign in with Microsoft.",
            image: "assets/images/launcher/step-1.jpg",
            alt: "Кнопка входа через Microsoft в Minecraft Launcher",
          },
          {
            title: "Выберите учётную запись Microsoft",
            desc: "Если лаунчер показывает список аккаунтов, выберите нужную учётную запись Microsoft и продолжите вход.",
            image: "assets/images/launcher/step-2.jpg",
            alt: "Выбор учётной записи Microsoft в лаунчере",
          },
          {
            title: "Введите почту или логин",
            desc: "Укажите почту или логин аккаунта Microsoft, который привязан к Minecraft.",
            image: "assets/images/launcher/step-3.jpg",
            alt: "Ввод почты Microsoft в Minecraft Launcher",
          },
          {
            title: "Отмените запрос ключа безопасности",
            desc: "Если появляется окно с USB-ключом безопасности, нажмите «Отмена».",
            image: "assets/images/launcher/step-4.jpg",
            alt: "Отмена запроса ключа безопасности в Launcher",
          },
          {
            title: "Выберите другой способ входа",
            desc: "После неудачной попытки входа нажмите «Войдите другим способом».",
            image: "assets/images/launcher/step-5.jpg",
            alt: "Выбор другого способа входа в лаунчере",
          },
          {
            title: "Переключитесь на пароль",
            desc: "В списке вариантов выберите вход через пароль.",
            image: "assets/images/launcher/step-6.jpg",
            alt: "Выбор входа через пароль в лаунчере",
          },
          {
            title: "Введите пароль от аккаунта",
            desc: "Укажите пароль от Microsoft-аккаунта и подтвердите вход.",
            image: "assets/images/launcher/step-7.jpg",
            alt: "Ввод пароля Microsoft в Launcher",
          },
          {
            title: "Подтвердите сведения для защиты",
            desc: "Если открылась страница со сведениями для защиты, просто нажмите «Далее».",
            image: "assets/images/launcher/step-8.jpg",
            alt: "Подтверждение сведений для защиты в Launcher",
          },
          {
            title: "Разрешите вход только для приложений Microsoft",
            desc: "В окне использования учётной записи на устройстве выберите вариант «Только приложения Microsoft».",
            image: "assets/images/launcher/step-9.jpg",
            alt: "Настройка использования учётной записи Microsoft на устройстве",
          },
          {
            title: "Продолжите после проверки данных",
            desc: "Если лаунчер снова показывает окно проверки защитных данных, нажмите «Далее».",
            image: "assets/images/launcher/step-10.jpg",
            alt: "Продолжение проверки защитных данных в Launcher",
          },
          {
            title: "Завершите авторизацию",
            desc: "На финальном экране нажмите «Начнём», чтобы войти в Minecraft Launcher.",
            image: "assets/images/launcher/step-11.jpg",
            alt: "Завершение входа в Minecraft Launcher",
          },
        ],
      },
      nick: {
        kicker: "Профиль Minecraft",
        title: "Установите никнейм",
        intro:
          "Откройте раздел профиля Minecraft и выберите пункт создания имени профиля.",
        extra:
          "Введите желаемый никнейм и нажмите «Задать имя профиля». Если имя занято, придумайте другое.",
        steps: [
          {
            title: "Откройте создание имени профиля",
            desc: "Перейдите в профиль Minecraft и откройте форму для установки имени профиля.",
            image: "assets/images/nick/step-1.webp",
            alt: "Открытие раздела создания имени профиля в Minecraft",
          },
          {
            title: "Задайте имя профиля",
            desc: "Введите желаемый никнейм и нажмите кнопку «Задать имя профиля».",
            image: "assets/images/nick/step-2.webp",
            alt: "Установка нового имени профиля в Minecraft",
          },
        ],
      },
      faq: {
        kicker: "FAQ",
        title: "Часто задаваемые вопросы",
        items: [
          {
            q: "Полный доступ к аккаунту?",
            a: "Нет, вы получаете только логин и пароль для входа.",
          },
          {
            q: "Доступ к аккаунту только у меня?",
            a: "Да, доступ к аккаунту имеете только вы.",
          },
          {
            q: "Почему так дешево?",
            a: "Боремся с конкурентами. Помимо цену снижает доступ.",
          },
          {
            q: "Почему пишет \"Вы слишком много раз пытались войти\" - что это?",
            a: "Иногда могут случатся баги в системе, из-за этого бот может ошибочно входить в аккаунт несколько раз для проверки на валидность учетной записи. Это называется \"Кулдаун\", обычно он спадает в течении 6-ти часов - вам всего лишь стоит подождать.",
          },
          {
            q: "Почему не дает сменить никнейм?",
            a: "Иногда аккаунт может быть без смены никнейма - это написано в описании лота.",
          },
        ],
      },
    },
  },
  en: {
    pageTitle: "Minecraft Login · Guide",
    heroTitle: "Step-by-step guide",
    heroText:
      "A quick guide for website login, Launcher login, and nickname setup. All important steps are gathered in one clean place.",
    funpayLabel: "FunPay",
    funpayName: "DIZAZIK",
    funpayNote: "Guide author",
    languageLabel: "Site language",
    languageText: "Switch the interface language between Russian and English.",
    tabs: [
      { id: "site-login", label: "Website login" },
      { id: "launcher", label: "Launcher login" },
      { id: "nick", label: "Nickname setup" },
      { id: "faq", label: "FAQ" },
    ],
    footerMeta: "© 2026 · Minecraft login guide",
    modalClose: "Close",
    openImage: "Open",
    sections: {
      "site-login": {
        kicker: "Website authorization",
        title: "Website login",
        intro:
          "Follow the steps in order. This flow helps you sign in to Minecraft through Microsoft without getting stuck in intermediate prompts.",
        steps: [
          {
            title: "Choose Microsoft sign-in",
            desc: "On the Minecraft website, open the account menu and choose Microsoft sign-in.",
            image: "assets/images/site-login/step-1.webp",
            alt: "Minecraft website sign-in through Microsoft",
          },
          {
            title: "Enter the account email",
            desc: "Type the email address you received after purchase and continue.",
            image: "assets/images/site-login/step-2.webp",
            alt: "Microsoft email entry window",
          },
          {
            title: "Cancel the security key request",
            desc: "If the identity confirmation window appears, click Cancel.",
            image: "assets/images/site-login/step-3.jpg",
            alt: "Security key confirmation cancel window",
          },
          {
            title: "Choose another sign-in method",
            desc: "In the next window, click Sign in another way.",
            image: "assets/images/site-login/step-4.jpg",
            alt: "Another sign-in method window",
          },
          {
            title: "Switch to password login",
            desc: "Select the Use your password option.",
            image: "assets/images/site-login/step-5.jpg",
            alt: "Password sign-in option",
          },
          {
            title: "Enter the password and continue",
            desc: "Enter the Microsoft account password and continue.",
            image: "assets/images/site-login/step-6.jpg",
            alt: "Microsoft password entry window",
          },
        ],
      },
      launcher: {
        kicker: "Minecraft Launcher",
        title: "Launcher login",
        intro:
          "Below are the screens that can appear in the official Launcher. Use the same Microsoft account details that you used on the website.",
        steps: [
          {
            title: "Open Microsoft sign-in",
            desc: "On the Launcher start screen, click Sign in with Microsoft.",
            image: "assets/images/launcher/step-1.jpg",
            alt: "Microsoft sign-in button in Minecraft Launcher",
          },
          {
            title: "Choose the Microsoft account",
            desc: "If the Launcher shows a list of accounts, pick the correct Microsoft account and continue.",
            image: "assets/images/launcher/step-2.jpg",
            alt: "Choosing Microsoft account in Launcher",
          },
          {
            title: "Enter email or login",
            desc: "Enter the Microsoft email or login linked to Minecraft.",
            image: "assets/images/launcher/step-3.jpg",
            alt: "Microsoft email input in Launcher",
          },
          {
            title: "Cancel the security key prompt",
            desc: "If a USB security key window appears, click Cancel.",
            image: "assets/images/launcher/step-4.jpg",
            alt: "Cancel security key prompt in Launcher",
          },
          {
            title: "Choose another sign-in method",
            desc: "After the failed attempt, click Sign in another way.",
            image: "assets/images/launcher/step-5.jpg",
            alt: "Another sign-in method in Launcher",
          },
          {
            title: "Switch to password login",
            desc: "From the list of options, choose password sign-in.",
            image: "assets/images/launcher/step-6.jpg",
            alt: "Password sign-in selection in Launcher",
          },
          {
            title: "Enter the account password",
            desc: "Enter the Microsoft account password and confirm sign-in.",
            image: "assets/images/launcher/step-7.jpg",
            alt: "Microsoft password input in Launcher",
          },
          {
            title: "Confirm protection details",
            desc: "If the protection details page opens, simply click Next.",
            image: "assets/images/launcher/step-8.jpg",
            alt: "Protection details confirmation in Launcher",
          },
          {
            title: "Allow Microsoft apps only",
            desc: "In the device account usage window, choose Microsoft apps only.",
            image: "assets/images/launcher/step-9.jpg",
            alt: "Microsoft account usage setting on device",
          },
          {
            title: "Continue after verification",
            desc: "If the Launcher shows the protection details screen again, click Next.",
            image: "assets/images/launcher/step-10.jpg",
            alt: "Protection verification continuation in Launcher",
          },
          {
            title: "Finish authorization",
            desc: "On the final screen, click Let's go to finish the Launcher sign-in.",
            image: "assets/images/launcher/step-11.jpg",
            alt: "Finishing Minecraft Launcher sign-in",
          },
        ],
      },
      nick: {
        kicker: "Minecraft profile",
        title: "Set your nickname",
        intro:
          "Open the Minecraft profile section and choose the profile name creation option.",
        extra:
          "Enter the nickname you want and click Set profile name. If the name is already taken, choose another one.",
        steps: [
          {
            title: "Open profile name creation",
            desc: "Go to the Minecraft profile page and open the form for setting the profile name.",
            image: "assets/images/nick/step-1.webp",
            alt: "Opening the profile name creation section in Minecraft",
          },
          {
            title: "Set the profile name",
            desc: "Enter the nickname you want and click Set profile name.",
            image: "assets/images/nick/step-2.webp",
            alt: "Setting a new Minecraft profile name",
          },
        ],
      },
      faq: {
        kicker: "FAQ",
        title: "Frequently asked questions",
        items: [
          {
            q: "Do I get full account access?",
            a: "No, you only get the login and password for sign in.",
          },
          {
            q: "Is the account access only mine?",
            a: "Yes, only you have access to the account.",
          },
          {
            q: "Why is it so cheap?",
            a: "We are competing with rivals. Access also lowers the price.",
          },
          {
            q: "Why does it say \"You tried to sign in too many times\"?",
            a: "Sometimes there are bugs in the system, so the bot can mistakenly enter the account several times to verify the account is valid. This is called a cooldown, and it usually expires within 6 hours, so you just need to wait.",
          },
          {
            q: "Why can't I change the nickname?",
            a: "Sometimes the account may not include nickname changes, and this is written in the lot description.",
          },
        ],
      },
    },
  },
};

const heroTitle = document.getElementById("hero-title");
const heroText = document.getElementById("hero-text");
const funpayLabel = document.getElementById("funpay-label");
const funpayName = document.getElementById("funpay-name");
const funpayNote = document.getElementById("funpay-note");
const languageLabel = document.getElementById("language-label");
const languageText = document.getElementById("language-text");
const tabsRoot = document.getElementById("tabs");
const contentRoot = document.getElementById("content");
const footerMeta = document.getElementById("footer-meta");
const modal = document.getElementById("lightbox");
const modalImage = document.getElementById("lightbox-image");
const modalClose = document.getElementById("lightbox-close");
const modalCaption = document.getElementById("lightbox-caption");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getCopy() {
  return content[state.lang];
}

function formatStepNumber(value) {
  return String(value).padStart(2, "0");
}

function renderChrome() {
  const copy = getCopy();
  document.title = copy.pageTitle;
  heroTitle.textContent = copy.heroTitle;
  heroText.textContent = copy.heroText;
  funpayLabel.textContent = copy.funpayLabel;
  funpayName.textContent = copy.funpayName;
  funpayNote.textContent = copy.funpayNote;
  languageLabel.textContent = copy.languageLabel;
  languageText.textContent = copy.languageText;
  footerMeta.textContent = copy.footerMeta;
  modalClose.setAttribute("aria-label", copy.modalClose);
}

function renderTabs() {
  const copy = getCopy();
  tabsRoot.innerHTML = copy.tabs
    .map(
      (tab) => `
        <button
          type="button"
          class="tab-button${tab.id === state.activeTab ? " is-active" : ""}"
          data-tab="${tab.id}"
          aria-current="${tab.id === state.activeTab ? "page" : "false"}"
        >
          <span>${tab.label}</span>
        </button>
      `,
    )
    .join("");

  tabsRoot.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeTab = button.getAttribute("data-tab");
      render();
    });
  });
}

function renderLanguageSwitcher() {
  const switcher = document.getElementById("language-switcher");
  switcher.innerHTML = ["ru", "en"]
    .map(
      (lang) => `
        <button
          type="button"
          class="lang-button${state.lang === lang ? " is-active" : ""}"
          data-lang="${lang}"
        >
          ${lang.toUpperCase()}
        </button>
      `,
    )
    .join("");

  switcher.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lang = button.getAttribute("data-lang");
      render();
    });
  });
}

function createImageMarkup(step, index) {
  const copy = getCopy();
  return `
    <button
      type="button"
      class="media-button"
      data-lightbox-src="${step.image}"
      data-lightbox-alt="${escapeHtml(step.alt)}"
      data-lightbox-caption="${escapeHtml(step.title)}"
    >
      <img src="${step.image}" alt="${escapeHtml(step.alt)}" loading="lazy" />
      <span class="media-open">${copy.openImage}</span>
      <span class="step-badge">${formatStepNumber(index + 1)}</span>
    </button>
  `;
}

function renderGuideSection(section) {
  const cards = section.steps
    .map(
      (step, index) => `
        <article class="guide-card">
          <div class="guide-image-frame">
            ${createImageMarkup(step, index)}
          </div>
          <div class="guide-body">
            <h3 class="guide-title">${step.title}</h3>
            <p class="guide-desc">${step.desc}</p>
          </div>
        </article>
      `,
    )
    .join("");

  return `
    <section class="panel">
      <div class="section-intro">
        <span class="section-kicker">${section.kicker}</span>
        <h2 class="section-title">${section.title}</h2>
        <p class="section-text">${section.intro}</p>
      </div>
      <div class="guide-grid">${cards}</div>
    </section>
  `;
}

function renderNickSection(section) {
  const cards = section.steps
    .map(
      (step, index) => `
        <article class="guide-card">
          <div class="guide-image-frame">
            ${createImageMarkup(step, index)}
          </div>
          <div class="guide-body">
            <h3 class="guide-title">${step.title}</h3>
            <p class="guide-desc">${step.desc}</p>
          </div>
        </article>
      `,
    )
    .join("");

  return `
    <section class="panel">
      <div class="section-intro">
        <span class="section-kicker">${section.kicker}</span>
        <h2 class="section-title">${section.title}</h2>
        <p class="section-text">${section.intro}</p>
        <p class="section-text section-text-compact">${section.extra}</p>
      </div>
      <div class="guide-grid">${cards}</div>
    </section>
  `;
}

function renderFaq(section) {
  const items = section.items
    .map((faq, index) => {
      const isOpen = state.openFaqIndex === index;
      return `
        <div class="faq-item${isOpen ? " is-open" : ""}">
          <button
            type="button"
            class="faq-question"
            data-faq-index="${index}"
            aria-expanded="${isOpen ? "true" : "false"}"
          >
            <span class="faq-question-text">${faq.q}</span>
            <span class="faq-chevron" aria-hidden="true"></span>
          </button>
          <div class="faq-answer-wrap">
            <div class="faq-answer-inner">
              <p class="faq-answer">${faq.a}</p>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <section class="panel faq-block">
      <span class="section-kicker">${section.kicker}</span>
      <h2 class="faq-title">${section.title}</h2>
      <div class="faq-list">${items}</div>
    </section>
  `;
}

function bindFaq() {
  contentRoot.querySelectorAll("[data-faq-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.getAttribute("data-faq-index"));
      state.openFaqIndex = state.openFaqIndex === index ? -1 : index;
      renderContent();
    });
  });
}

function openLightbox(src, alt, caption) {
  modalImage.src = src;
  modalImage.alt = alt;
  modalCaption.textContent = caption;
  modal.hidden = false;
  document.body.classList.add("has-modal");
}

function closeLightbox() {
  modal.hidden = true;
  modalImage.removeAttribute("src");
  modalImage.alt = "";
  modalCaption.textContent = "";
  document.body.classList.remove("has-modal");
}

function bindLightbox() {
  contentRoot.querySelectorAll("[data-lightbox-src]").forEach((button) => {
    button.addEventListener("click", () => {
      openLightbox(
        button.getAttribute("data-lightbox-src"),
        button.getAttribute("data-lightbox-alt"),
        button.getAttribute("data-lightbox-caption"),
      );
    });
  });
}

function renderContent() {
  const copy = getCopy();
  if (state.activeTab === "site-login") {
    contentRoot.innerHTML = renderGuideSection(copy.sections["site-login"]);
  } else if (state.activeTab === "launcher") {
    contentRoot.innerHTML = renderGuideSection(copy.sections.launcher);
  } else if (state.activeTab === "nick") {
    contentRoot.innerHTML = renderNickSection(copy.sections.nick);
  } else {
    contentRoot.innerHTML = renderFaq(copy.sections.faq);
    bindFaq();
  }

  bindLightbox();
}

function render() {
  renderChrome();
  renderLanguageSwitcher();
  renderTabs();
  renderContent();
}

modalClose.addEventListener("click", closeLightbox);
modal.addEventListener("click", (event) => {
  if (
    event.target === modal ||
    event.target.classList.contains("lightbox-backdrop")
  ) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeLightbox();
  }
});

render();
