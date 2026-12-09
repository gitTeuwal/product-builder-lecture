const result = document.getElementById("result");
const historyList = document.getElementById("history-list");
const clearButton = document.getElementById("clear-button");
const history = [];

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
