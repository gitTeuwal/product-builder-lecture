const themeToggle = document.getElementById("theme-toggle");
export {};
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", isDark ? "화이트 모드로 전환" : "다크 모드로 전환");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
}

const savedTheme = localStorage.getItem("chlab-theme");
setTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("chlab-theme", nextTheme);
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 열기" : "메뉴 닫기");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
    primaryNav.classList.remove("is-open");
  }
});

const promptPurpose = {
  blog: "블로그 글",
  social: "SNS 게시물",
  study: "학습 계획",
  ad: "홍보 문구",
  resume: "이력서 문장",
};

const promptForm = document.getElementById("prompt-form");
if (promptForm) {
  promptForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const purposeSelect = document.getElementById("prompt-purpose");
    const purposeCustom = document.getElementById("prompt-purpose-custom");
    const topic = document.getElementById("prompt-topic").value.trim();
    const audience = document.getElementById("prompt-audience").value.trim();
    const toneSelect = document.getElementById("prompt-tone");
    const toneCustom = document.getElementById("prompt-tone-custom");
    const purpose =
      purposeCustom.value.trim() ||
      promptPurpose[purposeSelect.value] ||
      purposeSelect.value;
    const tone =
      toneCustom.value.trim() || toneSelect.value;
    const audienceText = audience || "일반 독자";
    const output = document.getElementById("prompt-output");

    output.value =
      `${purpose}을 작성해 주세요.\n` +
      `주제: ${topic}\n` +
      `대상 독자: ${audienceText}\n` +
      `말투: ${tone}\n` +
      "핵심 정보를 정확하게 정리하고, 독자가 바로 행동할 수 있도록 단계별로 구성해 주세요.\n" +
      "근거가 불확실한 내용은 추측하지 말고, 중요한 내용은 다시 확인하도록 안내해 주세요.";
  });
}

const textCountInput = document.getElementById("text-count-input");
if (textCountInput) {
  textCountInput.addEventListener("input", () => {
    const text = textCountInput.value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
    document.getElementById("character-count").textContent = String(text.length);
    document.getElementById("word-count").textContent = String(words);
    document.getElementById("line-count").textContent = String(lines);
  });
}

const percentForm = document.getElementById("percent-form");
if (percentForm) {
  percentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const base = Number(document.getElementById("percent-base").value);
    const percent = Number(document.getElementById("percent-value").value);
    const amount = base * (percent / 100);
    const result = base + amount;
    document.getElementById("percent-output").textContent =
      `${base.toLocaleString("ko-KR")}의 ${percent.toLocaleString("ko-KR")}%는 ` +
      `${amount.toLocaleString("ko-KR")}이며, 합계는 ${result.toLocaleString("ko-KR")}입니다.`;
  });
}

const percentRatioForm = document.getElementById("percent-ratio-form");
if (percentRatioForm) {
  percentRatioForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const part = Number(document.getElementById("percent-part").value);
    const total = Number(document.getElementById("percent-total").value);
    const output = document.getElementById("percent-ratio-output");

    if (total <= 0) {
      output.textContent = "기준 숫자(B)는 0보다 커야 합니다.";
      return;
    }

    const percent = (part / total) * 100;
    output.textContent =
      `${part.toLocaleString("ko-KR")}은(는) ${total.toLocaleString("ko-KR")}의 ` +
      `${percent.toLocaleString("ko-KR", { maximumFractionDigits: 2 })}%입니다.`;
  });
}

const dateForm = document.getElementById("date-form");
if (dateForm) {
  dateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const start = document.getElementById("date-start").value;
    const end = document.getElementById("date-end").value;
    const startTime = Date.parse(`${start}T00:00:00Z`);
    const endTime = Date.parse(`${end}T00:00:00Z`);
    const dayDifference = Math.round((endTime - startTime) / 86400000);
    const includeStartDate =
      document.getElementById("include-start-date").checked;
    const startDate = new Date(startTime);
    const endDate = new Date(endTime);
    const formatDate = (date) =>
      `${date.getUTCFullYear()}년 ${date.getUTCMonth() + 1}월 ${date.getUTCDate()}일`;
    const startText = formatDate(startDate);
    const endText = formatDate(endDate);
    const durationDays =
      Math.abs(dayDifference) + (includeStartDate ? 1 : 0);
    const weeks = Math.floor(durationDays / 7);
    const remainingDays = durationDays % 7;
    const months = (durationDays / 30.4375).toLocaleString("ko-KR", {
      maximumFractionDigits: 1,
    });
    const years = (durationDays / 365.25).toLocaleString("ko-KR", {
      maximumFractionDigits: 1,
    });
    const output = document.getElementById("date-output");
    output.replaceChildren();

    const range = document.createElement("span");
    range.className = "date-result-range";
    range.textContent = `${startText} — ${endText}`;

    const days = document.createElement("strong");
    days.className = "date-result-days";
    days.textContent =
      dayDifference === 0 && !includeStartDate
        ? "같은 날 · 0일"
        : `${durationDays.toLocaleString("ko-KR")}일`;

    const units = document.createElement("span");
    units.className = "date-result-unit";
    units.textContent =
      `${weeks.toLocaleString("ko-KR")}주 ${remainingDays.toLocaleString("ko-KR")}일 · ` +
      `약 ${months}개월 · 약 ${years}년`;

    const mode = document.createElement("span");
    mode.className = "date-result-mode";
    mode.textContent = includeStartDate ? "시작일 포함" : "시작일 제외";

    output.append(range, days, units, mode);
  });
}

function randomIndex(length) {
  const limit = 4294967296 - (4294967296 % length);
  const values = new Uint32Array(1);
  do {
    crypto.getRandomValues(values);
  } while (values[0] >= limit);
  return values[0] % length;
}

function shuffleCharacters(characters) {
  const result = [...characters];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result.join("");
}

const passwordForm = document.getElementById("password-form");
if (passwordForm) {
  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const length = Number(document.getElementById("password-length").value);
    const includeNumbers = document.getElementById("include-numbers").checked;
    const includeSymbols = document.getElementById("include-symbols").checked;
    const lower = "abcdefghijkmnopqrstuvwxyz";
    const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const numbers = "23456789";
    const symbols = "!@#$%&*?-_";
    let characterSet = lower + upper;
    let requiredCharacters = [
      lower[randomIndex(lower.length)],
      upper[randomIndex(upper.length)],
    ];

    if (includeNumbers) {
      characterSet += numbers;
      requiredCharacters.push(numbers[randomIndex(numbers.length)]);
    }
    if (includeSymbols) {
      characterSet += symbols;
      requiredCharacters.push(symbols[randomIndex(symbols.length)]);
    }

    while (requiredCharacters.length < length) {
      requiredCharacters.push(characterSet[randomIndex(characterSet.length)]);
    }

    document.getElementById("password-output").value =
      shuffleCharacters(requiredCharacters.slice(0, length));
  });
}

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  button.addEventListener("click", async () => {
    const targetId = button.dataset.copyTarget;
    const target = document.getElementById(targetId);
    const status = document.querySelector(`[data-status-for="${targetId}"]`);
    try {
      await navigator.clipboard.writeText(target.value);
      status.textContent = "복사했습니다.";
    } catch (error) {
      status.textContent = "복사에 실패했습니다. 내용을 직접 선택해 복사해 주세요.";
    }
  });
});
