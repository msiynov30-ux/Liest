const storyParagraphs = [
  "Жил старик со своею старухой",
  "У самого синего моря;",
  "Они жили в ветхой землянке",
  "Ровно тридцать лет и три года.",
  "Старик ловил неводом рыбу,",
  "Старуха пряла свою пряжу.",
  "Раз он в море закинул невод, —",
  "Пришел невод с одною тиной.",
  "Он в другой раз закинул невод, —",
  "Пришел невод с травой морскою.",
  "В третий раз закинул он невод, —",
  "Пришел невод с одною рыбкой,",
  "С непростою рыбкой, — золотою.",
  "",
  "Как взмолится золотая рыбка!",
  "Голосом молвит человечьим:",
  "«Отпусти ты, старче, меня в море,",
  "Дорогой за себя дам откуп:",
  "Откуплюсь чем только пожелаешь».",
  "Удивился старик, испугался:",
  "Он рыбачил тридцать лет и три года",
  "И не слыхивал, чтоб рыба говорила.",
  "Отпустил он рыбку золотую",
  "И сказал ей ласковое слово:",
  "«Бог с тобою, золотая рыбка!",
  "Твоего мне откупа не надо;",
  "Ступай себе в синее море,",
  "Гуляй там себе на просторе».",
  "",
  "Воротился старик ко старухе,",
  "Рассказал ей великое чудо.",
  "«Я сегодня поймал было рыбку,",
  "Золотую рыбку, не простую;",
  "По-нашему говорила рыбка,",
  "Домой в море синее просилась,",
  "Дорогою ценою откупалась:",
  "Откупалась чем только пожелаю.",
  "Не посмел я взять с нее выкуп;",
  "Так пустил ее в синее море».",
  "",
  "Старика старуха забранила:",
  "«Дурачина ты, простофиля!",
  "Не умел ты взять выкупа с рыбки!",
  "Хоть бы взял ты с нее корыто,",
  "Наше-то совсем раскололось».",
  "Вот пошел он к синему морю;",
  "Видит, — море слегка разыгралось.",
  "Стал он кликать золотую рыбку.",
  "Приплыла к нему рыбка и спросила:",
  "«Чего тебе надобно, старче?»",
  "Ей с поклоном старик отвечает:",
  "«Смилуйся, государыня рыбка,",
  "Разбранила меня моя старуха,",
  "Не дает старику мне покою:",
  "Надобно ей новое корыто;",
  "Наше-то совсем раскололось».",
  "",
  "Отвечает золотая рыбка:",
  "«Не печалься, ступай себе с богом».",
  "Воротился старик ко старухе,",
  "У старухи новое корыто.",
  "",
  "Еще пуще старуха бранится:",
  "«Дурачина ты, простофиля!",
  "Выпросил, дурачина, корыто!",
  "В корыте много ль корысти?",
  "Воротись, дурачина, ты к рыбке;",
  "Поклонись ей, выпроси уж избу».",
  "Пошел он к синему морю;",
  "Помутилося синее море.",
  "Стал он кликать золотую рыбку.",
  "Приплыла к нему рыбка и спросила:",
  "«Чего тебе надобно, старче?»",
  "Ей с поклоном старик отвечает:",
  "«Смилуйся, государыня рыбка!",
  "Еще пуще старуха бранится,",
  "Не дает старику мне покою:",
  "Ворчала б она, да изба просит».",
  "Отвечает золотая рыбка:",
  "«Не печалься, ступай себе с богом,",
  "Так и быть: уж изба вам будет».",
  "",
  "Воротился старик ко старухе,",
  "А старуха сидит у порога,",
  "Перед нею избенка со светелкой;",
  "На пороге сидит его старуха,",
  "А перед нею разбитое корыто.",
  "",
  "Пуще прежнего старуха вздурилась:",
  "«Дурачина ты, простофиля!",
  "Воротись, поклонися рыбке:",
  "Не хочу быть черной крестьянкой,",
  "Хочу быть столбовою дворянкой».",
  "Пошел он к синему морю;",
  "Не спокойно синее море.",
  "Стал он кликать золотую рыбку.",
  "Приплыла к нему рыбка и спросила:",
  "«Чего тебе надобно, старче?»",
  "Ей с поклоном старик отвечает:",
  "«Смилуйся, государыня рыбка!",
  "Пуще прежнего старуха бранится,",
  "Не дает старику мне покою:",
  "Уж не хочет быть она крестьянкой,",
  "Хочет быть столбовою дворянкой».",
  "Отвечает золотая рыбка:",
  "«Не печалься, ступай себе с богом».",
  "",
  "Воротился старик ко старухе.",
  "Что ж он видит? Высокий терем.",
  "На крыльце стоит его старуха",
  "В дорогой собольей душегрейке,",
  "На маковке кичка золотая,",
  "На шее жемчуги огрузились,",
  "На руках золотые перстни,",
  "На ногах красные сапожки.",
  "Перед нею усердные слуги;",
  "Она бьет их, за чупрун таскает.",
  "Говорит старик своей старухе:",
  "«Здравствуй, барыня сударыня дворянка!",
  "Чай, теперь твоя душенька довольна».",
  "На него старуха не взглянула,",
  "Лишь с очей прогнать его велела.",
  "",
  "Еще пуще старуха вздурилась:",
  "«Дурачина ты, простофиля!",
  "Воротись, поклонися рыбке:",
  "Не хочу быть столбовою дворянкой,",
  "А хочу быть вольною царицей».",
  "Испугался старик, взмолился:",
  "«Что ты, баба, белены объелась?",
  "Ни ступить, ни молвить не умеешь,",
  "Насмешишь ты целое царство».",
  "Осердилася пуще старуха,",
  "По щеке ударила мужа.",
  "«Как ты смеешь, мужик, со мною",
  "Разговаривать, со мною, с вольною царицей? —",
  "Ступай к морю, говорят тебе честью,",
  "Не пойдешь, поведут поневоле».",
  "",
  "Старичок отправился к морю,",
  "Почернело синее море.",
  "Стал он кликать золотую рыбку.",
  "Приплыла к нему рыбка и спросила:",
  "«Чего тебе надобно, старче?»",
  "Ей с поклоном старик отвечает:",
  "«Смилуйся, государыня рыбка!",
  "Еще пуще старуха бранится,",
  "Не дает старику мне покою:",
  "Уж не хочет быть она дворянкой,",
  "Хочет быть вольною царицей».",
  "Отвечает золотая рыбка:",
  "«Не печалься, ступай себе с богом!",
  "Добро! будет старуха царицей!»",
  "",
  "Старичок к старухе воротился.",
  "Что ж? пред ним царские палаты.",
  "В палатах видит свою старуху,",
  "За столом сидит она царицей,",
  "Служат ей бояре да дворяне,",
  "Наливают ей заморские вина;",
  "Заедает она пряником печатным;",
  "Вкруг ее стоит грозная стража,",
  "На плечах топорики держат.",
  "Как увидел старик, — испугался!",
  "В ноги он старухе поклонился,",
  "Молвил: «Здравствуй, грозная царица!",
  "Ну теперь твоя душенька довольна».",
  "На него старуха не взглянула,",
  "Лишь глаза велела прогнать его прочь.",
  "",
  "Вот неделя, другая проходит,",
  "Еще пуще старуха вздурилась:",
  "Царедворцев за мужем посылает,",
  "Отыскали старика, привели к царице.",
  "Говорит ему старуха:",
  "«Воротись, поклонися рыбке.",
  "Не хочу быть вольною царицей,",
  "А хочу быть владычицей морскою,",
  "Чтобы жить мне в Окияне-море,",
  "Чтобы служила мне рыбка золотая",
  "И была бы у меня на посылках».",
  "",
  "Старик не осмелился перечить,",
  "Не дерзнул поперек слова молвить.",
  "Пошел он к синему морю,",
  "Видит, на море черная буря:",
  "Так и ходят сердитые волны,",
  "Так и воют, и воют они.",
  "Стал он кликать золотую рыбку.",
  "Приплыла к нему рыбка и спросила:",
  "«Чего тебе надобно, старче?»",
  "Ей с поклоном старик отвечает:",
  "«Смилуйся, государыня рыбка!",
  "Что мне делать с проклятою бабой?",
  "Уж не хочет быть она царицей,",
  "Хочет быть владычицей морскою;",
  "Чтобы жить ей в Окияне-море,",
  "Чтобы ты сама ей служила",
  "И была бы у нее на посылках».",
  "Ничего не сказала золотая рыбка,",
  "Лишь хвостом по воде плеснула",
  "И ушла в глубокое море.",
  "",
  "Долго у моря ждал он ответа,",
  "Не дождался, к старухе воротился —",
  "Глядь: опять перед ним землянка;",
  "На пороге сидит его старуха,",
  "А перед нею разбитое корыто."
];

const cards = Array.from(document.querySelectorAll(".book-card"));
const searchInput = document.getElementById("bookSearch");
const filterButtons = Array.from(document.querySelectorAll(".filter-chip"));
const savedToggle = document.getElementById("savedToggle");
const savedCount = document.getElementById("savedCount");
const emptyState = document.getElementById("emptyState");
const readerOverlay = document.getElementById("readerOverlay");
const readerContent = document.getElementById("readerContent");
const bookSpread = document.getElementById("bookSpread");
const leftPageText = document.getElementById("leftPageText");
const rightPageText = document.getElementById("rightPageText");
const progressBar = document.getElementById("progressBar");
const favorites = new Set();
let activeFilter = "all";
let favoritesOnly = false;
let textSize = 16;
let lastFocusedElement = null;
let firstPageIndex = 0;
let touchStartX = null;
let isTurning = false;
let activePageTurn = null;

const storyPages = [];
let currentLines = [];
let currentLineCount = 0;

function saveStoryPage() {
  while (currentLines.length && currentLines[currentLines.length - 1] === "") currentLines.pop();
  if (currentLines.some(Boolean)) storyPages.push(currentLines);
  currentLines = [];
  currentLineCount = 0;
}

storyParagraphs.forEach((line) => {
  if (!line) {
    if (currentLines.length && currentLines[currentLines.length - 1] !== "") currentLines.push("");
    return;
  }
  if (currentLineCount === 14) saveStoryPage();
  currentLines.push(line);
  currentLineCount += 1;
});
saveStoryPage();

const bookPages = [
  { type: "title" },
  ...storyPages.map((lines) => ({ type: "story", lines })),
  { type: "end" }
];
if (bookPages.length % 2 !== 0) bookPages.push({ type: "blank" });

function pagesPerSpread() {
  return window.matchMedia("(max-width: 560px)").matches ? 1 : 2;
}

function renderPage(container, pageIndex) {
  container.replaceChildren();
  const page = bookPages[pageIndex];
  if (!page) return;

  if (page.type === "title") {
    const titlePage = document.createElement("div");
    titlePage.className = "title-page";
    const chapter = document.createElement("p");
    chapter.className = "reader-chapter";
    chapter.textContent = "Сказка";
    const title = document.createElement("h2");
    title.textContent = "Сказка о рыбаке и рыбке";
    const author = document.createElement("p");
    author.className = "reader-byline";
    author.textContent = "Александр Сергеевич Пушкин";
    const rule = document.createElement("div");
    rule.className = "reader-rule";
    rule.textContent = "✳";
    titlePage.append(chapter, title, author, rule);
    container.append(titlePage);
    return;
  }

  if (page.type === "end") {
    const endPage = document.createElement("div");
    endPage.className = "end-page";
    endPage.append("Конец сказки");
    const ornament = document.createElement("span");
    ornament.textContent = "✳";
    endPage.append(ornament);
    container.append(endPage);
    return;
  }

  page.lines.forEach((line) => {
    if (!line) {
      const stanzaBreak = document.createElement("div");
      stanzaBreak.className = "stanza-break";
      container.append(stanzaBreak);
      return;
    }
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    container.append(paragraph);
  });
}

function renderSpread() {
  const perSpread = pagesPerSpread();
  const isSinglePage = perSpread === 1;
  bookSpread.classList.toggle("single-page", isSinglePage);
  renderPage(leftPageText, isSinglePage ? -1 : firstPageIndex);
  renderPage(rightPageText, firstPageIndex + (isSinglePage ? 0 : 1));

  const leftPageNumber = document.getElementById("leftPageNumber");
  const rightPageNumber = document.getElementById("rightPageNumber");
  leftPageNumber.textContent = isSinglePage || firstPageIndex >= bookPages.length ? "" : String(firstPageIndex + 1);
  rightPageNumber.textContent = String(Math.min(firstPageIndex + (isSinglePage ? 1 : 2), bookPages.length));
  document.querySelector(".left-leaf").setAttribute("aria-label", `Страница ${firstPageIndex + 1}`);
  document.querySelector(".right-leaf").setAttribute(
    "aria-label",
    `Страница ${firstPageIndex + (isSinglePage ? 1 : 2)}`
  );

  const lastVisiblePage = Math.min(firstPageIndex + perSpread, bookPages.length);
  document.getElementById("pageCounter").textContent = perSpread === 1
    ? `Страница ${firstPageIndex + 1} из ${bookPages.length}`
    : `Страницы ${firstPageIndex + 1}–${lastVisiblePage} из ${bookPages.length}`;
  document.getElementById("previousPage").disabled = firstPageIndex === 0;
  document.getElementById("nextPage").disabled = lastVisiblePage >= bookPages.length;
  progressBar.style.width = `${Math.min((firstPageIndex / Math.max(1, bookPages.length - perSpread)) * 100, 100)}%`;

}

function createTurnFace(pageIndex, sideClass) {
  const face = document.createElement("div");
  face.className = `page-turn-face ${sideClass}`;
  const content = document.createElement("div");
  content.className = "page-text";
  renderPage(content, pageIndex);
  const number = document.createElement("span");
  number.className = "printed-page-number";
  number.textContent = String(pageIndex + 1);
  face.append(content, number);
  return face;
}

function turnPage(direction) {
  if (isTurning) return;
  const perSpread = pagesPerSpread();
  const maxFirstPage = Math.max(0, bookPages.length - perSpread);
  let nextFirstPage = Math.max(0, Math.min(firstPageIndex + direction * perSpread, maxFirstPage));
  if (perSpread === 2) nextFirstPage -= nextFirstPage % 2;
  if (nextFirstPage === firstPageIndex) return;

  const frontPageIndex = direction > 0
    ? firstPageIndex + (perSpread === 2 ? 1 : 0)
    : firstPageIndex;
  const backPageIndex = direction > 0
    ? nextFirstPage
    : nextFirstPage + (perSpread === 2 ? 1 : 0);
  const sheet = document.createElement("div");
  sheet.className = `page-turn-sheet ${direction > 0 ? "turn-forward" : "turn-backward"}`;
  sheet.append(
    createTurnFace(frontPageIndex, "page-turn-front"),
    createTurnFace(backPageIndex, "turn-back")
  );
  bookSpread.append(sheet);
  activePageTurn = sheet;
  isTurning = true;
  document.getElementById("previousPage").disabled = true;
  document.getElementById("nextPage").disabled = true;

  sheet.addEventListener("animationend", () => {
    if (activePageTurn !== sheet) return;
    sheet.remove();
    activePageTurn = null;
    firstPageIndex = nextFirstPage;
    isTurning = false;
    renderSpread();
  }, { once: true });
}

function updateCatalog() {
  const query = searchInput.value.trim().toLocaleLowerCase("ru");
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesText = `${card.dataset.title} ${card.dataset.author}`.toLocaleLowerCase("ru").includes(query);
    const matchesCategory = activeFilter === "all" || card.dataset.category.split(" ").includes(activeFilter);
    const matchesFavorite = !favoritesOnly || favorites.has(card);
    const isVisible = matchesText && matchesCategory && matchesFavorite;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateCatalog();
  });
});

searchInput.addEventListener("input", updateCatalog);

document.querySelectorAll(".favorite-button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".book-card");
    const isFavorite = favorites.has(card);
    if (isFavorite) favorites.delete(card);
    else favorites.add(card);
    button.setAttribute("aria-pressed", String(!isFavorite));
    button.textContent = isFavorite ? "♡" : "♥";
    savedCount.textContent = String(favorites.size);
    updateCatalog();
  });
});

savedToggle.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  savedToggle.setAttribute("aria-pressed", String(favoritesOnly));
  savedToggle.classList.toggle("is-active", favoritesOnly);
  if (favoritesOnly) {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  }
  updateCatalog();
});

function openReader() {
  lastFocusedElement = document.activeElement;
  readerOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  firstPageIndex = 0;
  renderSpread();
  document.getElementById("closeReader").focus();
}

function closeReader() {
  if (activePageTurn) activePageTurn.remove();
  activePageTurn = null;
  isTurning = false;
  readerOverlay.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-read-book='fisherman']").forEach((button) => {
  button.addEventListener("click", openReader);
});

document.getElementById("closeReader").addEventListener("click", closeReader);
readerOverlay.addEventListener("click", (event) => {
  if (event.target === readerOverlay) closeReader();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !readerOverlay.hidden) closeReader();
  if (!readerOverlay.hidden && event.key === "ArrowRight") turnPage(1);
  if (!readerOverlay.hidden && event.key === "ArrowLeft") turnPage(-1);
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

document.getElementById("previousPage").addEventListener("click", () => turnPage(-1));
document.getElementById("nextPage").addEventListener("click", () => turnPage(1));
readerContent.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
readerContent.addEventListener("touchend", (event) => {
  if (touchStartX === null) return;
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 55) turnPage(distance < 0 ? 1 : -1);
  touchStartX = null;
}, { passive: true });
window.addEventListener("resize", () => {
  if (readerOverlay.hidden || isTurning) return;
  if (pagesPerSpread() === 2) firstPageIndex -= firstPageIndex % 2;
  renderSpread();
});

document.getElementById("decreaseText").addEventListener("click", () => {
  textSize = Math.max(16, textSize - 1);
  readerContent.style.setProperty("--book-font-size", `${textSize}px`);
});

document.getElementById("increaseText").addEventListener("click", () => {
  textSize = Math.min(28, textSize + 1);
  readerContent.style.setProperty("--book-font-size", `${textSize}px`);
});