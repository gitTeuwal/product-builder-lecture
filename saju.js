const sajuForm = document.getElementById("saju-form");
const sajuOutput = document.getElementById("saju-output");

const personalityProfiles = [
  {
    title: "균형을 아는 현실주의자",
    text: "변화를 받아들이되 속도를 조절하며, 주변의 흐름을 차분히 살피는 성향입니다.",
  },
  {
    title: "관계를 살리는 따뜻한 실행가",
    text: "사람의 마음을 읽는 감각이 좋고, 뜻을 모아 일을 완성하는 힘이 있습니다.",
  },
  {
    title: "호기심이 큰 새로운 길의 탐험가",
    text: "새로운 정보를 빠르게 받아들이고, 익숙하지 않은 환경에서도 방향을 찾습니다.",
  },
  {
    title: "꾸준함으로 결과를 만드는 성취가",
    text: "작은 계획을 반복해 큰 결과를 만들며, 신뢰와 책임을 중요하게 생각합니다.",
  },
  {
    title: "직관과 표현력이 밝은 창조가",
    text: "아이디어를 말과 행동으로 옮기는 힘이 있으며, 주변에 활력을 불어넣습니다.",
  },
];

const timeProfiles = [
  "안정적인 하루 리듬을 만들면 집중력이 높아집니다.",
  "아침의 계획을 낮 동안의 행동으로 연결하면 성과가 커집니다.",
  "사람과의 대화를 통해 생각을 정리하면 답이 잘 보입니다.",
  "여유를 가진 시간에 가장 큰 아이디어가 떠오릅니다.",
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
  const seed = hashInput(`${dateValue}-${timeValue}-${genderValue}`);
  const personality = personalityProfiles[seed % personalityProfiles.length];
  const timeAdvice = timeProfiles[(seed >>> 3) % timeProfiles.length];
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const season =
    month >= 3 && month <= 5
      ? "봄처럼 새로운 시작을 만드는 흐름"
      : month >= 6 && month <= 8
        ? "여름처럼 적극적으로 표현하는 흐름"
        : month >= 9 && month <= 11
          ? "가을처럼 정리와 선택을 하는 흐름"
          : "겨울처럼 깊이 준비하는 흐름";
  const relationship =
    day % 2 === 0
      ? "오해가 생기기 쉬울 때는 결론보다 먼저 상대의 뜻을 확인하는 것이 좋습니다."
      : "솔직한 대화가 관계를 단단하게 만들며, 작은 감사 표현이 큰 힘이 됩니다.";

  return {
    personality,
    season,
    timeAdvice,
    relationship,
  };
}

if (sajuForm) {
  sajuForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const dateValue = document.getElementById("birth-date").value;
    const timeValue = document.getElementById("birth-time").value;
    const genderValue = document.getElementById("birth-gender").value;
    const result = createResult(dateValue, timeValue, genderValue);

    sajuOutput.replaceChildren();

    const title = document.createElement("h3");
    title.textContent = result.personality.title;
    const personality = document.createElement("p");
    personality.textContent = result.personality.text;

    const season = document.createElement("p");
    season.innerHTML = `<strong>현재의 흐름</strong><br>${result.season}`;
    const timing = document.createElement("p");
    timing.innerHTML = `<strong>생활 조언</strong><br>${result.timeAdvice}`;
    const relationship = document.createElement("p");
    relationship.innerHTML = `<strong>관계의 포인트</strong><br>${result.relationship}`;

    sajuOutput.append(title, personality, season, timing, relationship);
  });
}
