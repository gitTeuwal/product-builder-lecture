const ageForm = document.getElementById("age-form");
export {};
const ageOutput = document.getElementById("age-output");
const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", isDark ? "화이트 모드로 전환" : "다크 모드로 전환");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
}

if (themeToggle) {
  const savedTheme = localStorage.getItem("chlab-theme");
  setTheme(savedTheme === "dark" ? "dark" : "light");
  themeToggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("chlab-theme", nextTheme);
  });
}

const zodiacNames = [
  "쥐",
  "소",
  "호랑이",
  "토끼",
  "용",
  "뱀",
  "말",
  "양",
  "원숭이",
  "닭",
  "개",
  "돼지",
];

const zodiacSigns = [
  { name: "물병자리", start: 120, end: 218 },
  { name: "물고기자리", start: 219, end: 320 },
  { name: "양자리", start: 321, end: 419 },
  { name: "황소자리", start: 420, end: 520 },
  { name: "쌍둥이자리", start: 521, end: 621 },
  { name: "게자리", start: 622, end: 722 },
  { name: "사자자리", start: 723, end: 822 },
  { name: "처녀자리", start: 823, end: 922 },
  { name: "천칭자리", start: 923, end: 1022 },
  { name: "전갈자리", start: 1023, end: 1122 },
  { name: "사수자리", start: 1123, end: 1224 },
  { name: "염소자리", start: 1225, end: 1231 },
  { name: "염소자리", start: 101, end: 119 },
];

function parseUtcDate(value) {
  return new Date(`${value}T00:00:00Z`);
}

function getTodayUtc() {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
}

function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function birthdayInYear(year, month, day) {
  const safeDay =
    month === 2 && day === 29 && !isLeapYear(year) ? 28 : day;
  return new Date(Date.UTC(year, month - 1, safeDay));
}

function getZodiacSign(month, day) {
  const monthDay = month * 100 + day;
  return zodiacSigns.find(
    (sign) => monthDay >= sign.start && monthDay <= sign.end,
  ).name;
}

function getZodiac(year) {
  const index = ((year - 4) % 12 + 12) % 12;
  return zodiacNames[index];
}

function calculateAge(birthDate, referenceDate) {
  const birth = parseUtcDate(birthDate);
  const reference = referenceDate ? parseUtcDate(referenceDate) : getTodayUtc();

  if (Number.isNaN(birth.getTime()) || Number.isNaN(reference.getTime())) {
    throw new Error("유효한 날짜를 입력해 주세요.");
  }
  if (reference < birth) {
    throw new Error("기준일은 생년월일보다 빠를 수 없습니다.");
  }

  const birthYear = birth.getUTCFullYear();
  const birthMonth = birth.getUTCMonth() + 1;
  const birthDay = birth.getUTCDate();
  const referenceYear = reference.getUTCFullYear();
  const referenceMonth = reference.getUTCMonth() + 1;
  const referenceDay = reference.getUTCDate();
  const birthdayPassed =
    referenceMonth > birthMonth ||
    (referenceMonth === birthMonth && referenceDay >= birthDay);
  const internationalAge =
    referenceYear - birthYear - (birthdayPassed ? 0 : 1);
  const yearAge = referenceYear - birthYear;
  const koreanAge = yearAge + 1;
  const livedDays = Math.round((reference - birth) / 86400000);
  let nextBirthday = birthdayInYear(
    referenceYear,
    birthMonth,
    birthDay,
  );
  if (nextBirthday < reference) {
    nextBirthday = birthdayInYear(
      referenceYear + 1,
      birthMonth,
      birthDay,
    );
  }
  const daysToBirthday = Math.round(
    (nextBirthday - reference) / 86400000,
  );

  return {
    internationalAge,
    yearAge,
    koreanAge,
    zodiac: getZodiac(birthYear),
    zodiacSign: getZodiacSign(birthMonth, birthDay),
    livedDays,
    daysToBirthday,
  };
}

function appendResultCard(container, label, value) {
  const card = document.createElement("article");
  card.className = "age-result-card";
  const labelElement = document.createElement("span");
  labelElement.textContent = label;
  const valueElement = document.createElement("strong");
  valueElement.textContent = value;
  card.append(labelElement, valueElement);
  container.append(card);
}

if (ageForm) {
  ageForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const birthDate = document.getElementById("birth-date").value;
    const referenceDate = document.getElementById("reference-date").value;

    try {
      const result = calculateAge(birthDate, referenceDate);
      ageOutput.replaceChildren();

      const grid = document.createElement("div");
      grid.className = "age-result-grid";
      appendResultCard(grid, "만 나이", `${result.internationalAge}세`);
      appendResultCard(grid, "띠", `${result.zodiac}띠`);
      appendResultCard(grid, "별자리", result.zodiacSign);
      appendResultCard(grid, "연 나이", `${result.yearAge}세`);
      appendResultCard(grid, "세는나이", `${result.koreanAge}세`);
      appendResultCard(
        grid,
        "다음 생일까지",
        `${result.daysToBirthday.toLocaleString("ko-KR")}일`,
      );
      appendResultCard(
        grid,
        "태어난 지",
        `${result.livedDays.toLocaleString("ko-KR")}일`,
      );

      ageOutput.append(grid);
    } catch (error) {
      ageOutput.textContent = error.message;
    }
  });
}
