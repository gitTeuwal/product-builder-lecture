const result = document.getElementById("result");
const historyList = document.getElementById("history-list");
const clearButton = document.getElementById("clear-button");
const themeToggle = document.getElementById("theme-toggle");
const history = [];

function setTheme(theme) {
  const isDark = theme === "dark";
  const label = isDark ? "화이트 모드로 전환" : "다크 모드로 전환";

  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
}

const savedTheme = localStorage.getItem("lotto-theme");
setTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("lotto-theme", nextTheme);
});

function colorFor(number) {
  if (number <= 10) return "yellow";
  if (number <= 20) return "blue";
  if (number <= 30) return "red";
  if (number <= 40) return "gray";
  return "green";
}

function drawNumbers() {
  const numbers = new Set();
  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * 45) + 1);
  }
  return [...numbers].sort((a, b) => a - b);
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
  result.setAttribute("aria-label", `추첨된 번호: ${numbers.join(", ")}`);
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

  history.forEach((numbers, index) => {
    const item = document.createElement("div");
    item.className = "history-item";
    const label = document.createElement("span");
    label.className = "history-label";
    label.textContent = `${history.length - index}번째`;
    const balls = document.createElement("div");
    balls.className = "mini-balls";
    balls.setAttribute("aria-label", numbers.join(", "));
    numbers.forEach((number) => balls.append(makeBall(number, true)));
    item.append(label, balls);
    historyList.append(item);
  });
}

document.getElementById("draw-button").addEventListener("click", () => {
  const numbers = drawNumbers();
  renderNumbers(numbers);
  history.unshift(numbers);
  renderHistory();
});

clearButton.addEventListener("click", () => {
  history.length = 0;
  renderHistory();
});

window.disqus_config = function () {
  this.page.url = "https://gitteuwal.github.io/product-builder-lecture/";
  this.page.identifier = "product-builder-lecture-home";
};

(function () {
  const script = document.createElement("script");
  script.src = "https://productbuilder-o6ksqhanaw.disqus.com/embed.js";
  script.setAttribute("data-timestamp", String(Date.now()));
  (document.head || document.body).appendChild(script);
})();
