const sajuForm = document.getElementById("saju-form");
const sajuOutput = document.getElementById("saju-output");

const yearFortunes = [
  "올해는 큰 변화를 억지로 서두르기보다, 차분히 방향을 정리하면 좋은 흐름이 이어져요.",
  "올해는 주변 사람과의 연결이 힘이 됩니다. 믿을 만한 사람과 함께 계획하면 성과가 커져요.",
  "올해는 새로운 경험을 받아들이기 좋은 시기예요. 작은 도전을 하나씩 시작해 보세요.",
  "올해는 꾸준함이 가장 큰 힘이 됩니다. 오늘의 작은 습관을 계속 이어가면 결과가 쌓여요.",
  "올해는 표현력과 아이디어가 빛나는 흐름이에요. 생각을 말과 행동으로 옮겨 보세요.",
];

const monthFortunes = [
  "이번 달은 생활 리듬을 정리하고 한 가지에 집중하면 마음이 편안해져요.",
  "이번 달은 사람과의 대화를 통해 뜻밖의 답을 찾을 수 있어요. 의견을 부드럽게 나눠 보세요.",
  "이번 달은 계획을 작게 나누면 실행력이 높아져요. 쉬운 일부터 차근차근 시작해 보세요.",
  "이번 달은 여유를 가진 시간에 새로운 아이디어가 떠오를 수 있어요. 메모해 두면 도움이 돼요.",
];

const dayFortunes = [
  "오늘은 무리한 결정을 미루고, 필요한 정보만 차분히 확인하면 좋습니다.",
  "오늘은 가까운 사람에게 먼저 따뜻한 말을 건네면 관계가 한결 부드러워져요.",
  "오늘은 한 가지 일을 끝내는 데 집중하면 답답함이 줄고 자신감이 올라가요.",
  "오늘은 예상보다 느긋하게 움직여도 괜찮아요. 몸과 마음의 리듬을 살피는 시간이 됩니다.",
];

function hashInput(value) {
  let hash = 0;
  for (const character of value) {
    hash = (hash * 31 + character.codePointAt(0)) >>> 0;
  }
  return hash;
}

function createResult(dateValue, timeValue, genderValue) {
  const date = new Date(`${dateValue}T00:00:00Z`);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const baseSeed = hashInput(`${dateValue}-${timeValue}-${genderValue}`);

  return {
    year: {
      label: `${year}년생 연운`,
      text: yearFortunes[baseSeed % yearFortunes.length],
    },
    month: {
      label: `${month}월생 월운`,
      text: monthFortunes[(baseSeed >>> 3) % monthFortunes.length],
    },
    day: {
      label: `${day}일생 일운`,
      text: dayFortunes[(baseSeed >>> 6) % dayFortunes.length],
    },
  };
}

function appendFortune(container, fortune) {
  const card = document.createElement("article");
  card.className = "saju-fortune";
  const label = document.createElement("h4");
  label.textContent = fortune.label;
  const text = document.createElement("p");
  text.textContent = fortune.text;
  card.append(label, text);
  container.append(card);
}

if (sajuForm) {
  sajuForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const dateValue = document.getElementById("birth-date").value;
    const timeValue = document.getElementById("birth-time").value;
    const genderValue = document.getElementById("birth-gender").value;
    const result = createResult(dateValue, timeValue, genderValue);

    sajuOutput.replaceChildren();

    const intro = document.createElement("p");
    intro.className = "saju-intro";
    intro.textContent =
      "입력하신 생년월일을 기준으로 연운, 월운, 일운을 가볍게 살펴보았어요.";

    const grid = document.createElement("div");
    grid.className = "saju-fortune-grid";
    appendFortune(grid, result.year);
    appendFortune(grid, result.month);
    appendFortune(grid, result.day);

    const note = document.createElement("p");
    note.className = "saju-note";
    note.textContent =
      "이 결과는 참고용이며, 중요한 결정은 현재 상황과 주변의 조언을 함께 살펴보세요.";

    sajuOutput.append(intro, grid, note);
  });
}
