const sajuForm = document.getElementById("saju-form");
const sajuOutput = document.getElementById("saju-output");

const personalityProfiles = [
  {
    title: "균형을 아는 현실주의자",
    text: "새로운 변화가 찾아와도 속도를 조절하며, 주변의 흐름을 차분히 살피는 편이에요.",
  },
  {
    title: "관계를 살리는 따뜻한 실행가",
    text: "사람의 마음을 잘 읽고, 주변과 뜻을 모아 일을 완성해 나가는 따뜻한 실행가예요.",
  },
  {
    title: "호기심이 큰 새로운 길의 탐험가",
    text: "새로운 정보를 빠르게 받아들이고, 익숙하지 않은 환경에서도 방향을 찾아가요.",
  },
  {
    title: "꾸준함으로 결과를 만드는 성취가",
    text: "작은 계획을 꾸준히 이어가며 큰 결과를 만들고, 신뢰와 책임을 소중히 여겨요.",
  },
  {
    title: "직관과 표현력이 밝은 창조가",
    text: "아이디어를 말과 행동으로 옮기는 힘이 있고, 주변에 밝은 활력을 전해요.",
  },
];

const timeProfiles = [
  "안정적인 하루 리듬을 만들면 집중력이 더 잘 올라가요.",
  "아침에 세운 계획을 낮 동안의 행동으로 이어가면 성과가 커질 수 있어요.",
  "사람과의 대화를 통해 생각을 정리하면 답이 더 쉽게 보일 수 있어요.",
  "여유를 가진 시간에 새로운 아이디어가 자연스럽게 떠오르기도 해요.",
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
      ? "봄처럼 새로운 시작을 만들어 가는 흐름이에요."
      : month >= 6 && month <= 8
        ? "여름처럼 마음을 적극적으로 표현해 가는 흐름이에요."
        : month >= 9 && month <= 11
          ? "가을처럼 필요한 것을 정리하고 선택해 가는 흐름이에요."
          : "겨울처럼 차분히 준비하며 내실을 다지는 흐름이에요.";
  const relationship =
    day % 2 === 0
      ? "오해가 생길 수 있을 때는 결론을 서두르기보다 상대의 뜻을 한 번 더 확인해 보세요."
      : "솔직한 대화가 관계를 단단하게 만들고, 작은 감사 표현이 큰 힘이 될 수 있어요.";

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
    const intro = document.createElement("p");
    intro.textContent =
      "입력하신 생년월일을 기준으로 가볍게 살펴보면 이런 성향이 느껴져요.";
    const personality = document.createElement("p");
    personality.textContent = result.personality.text;

    const season = document.createElement("p");
    season.innerHTML = `<strong>현재의 흐름</strong><br>${result.season}`;
    const timing = document.createElement("p");
    timing.innerHTML = `<strong>생활 조언</strong><br>${result.timeAdvice}`;
    const relationship = document.createElement("p");
    relationship.innerHTML = `<strong>관계의 포인트</strong><br>${result.relationship}`;

    sajuOutput.append(
      title,
      intro,
      personality,
      season,
      timing,
      relationship,
    );
  });
}
