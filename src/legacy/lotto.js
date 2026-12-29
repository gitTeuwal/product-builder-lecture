const result = document.getElementById("result");
export {};
const historyList = document.getElementById("history-list");
const clearButton = document.getElementById("clear-button");
const drawButton = document.getElementById("draw-button");
const themeToggle = document.getElementById("theme-toggle");
const resultHeading = document.getElementById("result-heading");
const hint = document.getElementById("draw-hint");
const tabs = [...document.querySelectorAll('[role="tab"]')];
const history = [];
let selectedType = "general";

const lotteryTypes = {
  general: {
    label: "일반 로또",
    heading: "행운의 로또 번호",
    hint: "1부터 45까지 중복 없는 6개를 뽑아 크기 순서대로 보여드려요",
  },
  pension: {
    label: "연금복권 720+",
    heading: "행운의 연금복권 번호",
    hint: "1부터 5까지의 조와 0부터 9까지의 숫자 5개를 뽑아요",
  },
};

function setTheme(theme) {
  const isDark = theme === "dark";
  const label = isDark ? "화이트 모드로 전환" : "다크 모드로 전환";

  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
}

const savedTheme =
  localStorage.getItem("chlab-theme") ||
  localStorage.getItem("lotto-theme");
if (themeToggle) {
  setTheme(savedTheme === "dark" ? "dark" : "light");
  themeToggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("chlab-theme", nextTheme);
  });
}

function colorFor(number) {
  if (number <= 10) return "yellow";
  if (number <= 20) return "blue";
  if (number <= 30) return "red";
  if (number <= 40) return "gray";
  return "green";
}

function drawGeneralNumbers() {
  const numbers = Array.from({ length: 45 }, (_, index) => index + 1);

  for (let index = numbers.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [numbers[index], numbers[randomIndex]] = [
      numbers[randomIndex],
      numbers[index],
    ];
  }

  return numbers.slice(0, 6).sort((a, b) => a - b);
}

function drawPensionNumbers() {
  const group = Math.floor(Math.random() * 5) + 1;
  const digits = Array.from(
    { length: 5 },
    () => Math.floor(Math.random() * 10),
  );
  return [group, ...digits];
}

function drawNumbers(type) {
  return type === "pension" ? drawPensionNumbers() : drawGeneralNumbers();
}

function makeBall(number, small) {
  const ball = document.createElement("span");
  ball.className = `${small ? "mini-ball" : "ball"} ball-${colorFor(number)}`;
  ball.textContent = number;
  return ball;
}

function renderNumbers(numbers) {
  result.replaceChildren(
    ...numbers.map((number) => makeBall(number, false)),
  );
  result.setAttribute(
    "aria-label",
    `${lotteryTypes[selectedType].label} 추첨된 번호: ${numbers.join(", ")}`,
  );
}

function renderPlaceholder() {
  result.replaceChildren(
    ...Array.from({ length: 6 }, () => {
      const placeholder = document.createElement("span");
      placeholder.className = "ball ball-yellow";
      placeholder.textContent = "?";
      return placeholder;
    }),
  );
  result.setAttribute(
    "aria-label",
    `${lotteryTypes[selectedType].label} 아직 추첨 전입니다`,
  );
}

function selectType(type, focusTab = false) {
  if (!lotteryTypes[type]) return;

  selectedType = type;
  tabs.forEach((tab) => {
    const isSelected = tab.dataset.lotteryType === type;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    if (isSelected && focusTab) tab.focus();
  });

  resultHeading.textContent = lotteryTypes[type].heading;
  hint.textContent = lotteryTypes[type].hint;
  result.parentElement.setAttribute("aria-labelledby", `tab-${type}`);
  renderPlaceholder();
}

function renderHistory() {
  historyList.replaceChildren();
  clearButton.hidden = history.length === 0;

  if (history.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-history";
    empty.textContent = "아직 추첨 기록이 없어요. 첫 번호를 뽑아보세요!";
    historyList.append(empty);
    return;
  }

  history.forEach((entry, index) => {
    const item = document.createElement("div");
    item.className = "history-item";
    const label = document.createElement("span");
    label.className = "history-label";
    label.textContent = `${history.length - index}번째 · ${lotteryTypes[entry.type].label}`;
    const balls = document.createElement("div");
    balls.className = "mini-balls";
    balls.setAttribute("aria-label", entry.numbers.join(", "));
    entry.numbers.forEach((number) =>
      balls.append(makeBall(number, true)),
    );
    item.append(label, balls);
    historyList.append(item);
  });
}

if (
  result &&
  historyList &&
  clearButton &&
  drawButton &&
  resultHeading &&
  hint
) {
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      selectType(tab.dataset.lotteryType);
    });

    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      selectType(tabs[nextIndex].dataset.lotteryType, true);
    });
  });

  drawButton.addEventListener("click", () => {
    const numbers = drawNumbers(selectedType);
    renderNumbers(numbers);
    history.unshift({ type: selectedType, numbers });
    renderHistory();
  });

  clearButton.addEventListener("click", () => {
    history.length = 0;
    renderHistory();
  });
}
