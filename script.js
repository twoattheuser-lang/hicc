const article = document.querySelector("section");
const notice = document.querySelector("output");
let timer;

function notify(message) {
  notice.textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => notice.textContent = "", 2500);
}

let size = parseFloat(getComputedStyle(article).fontSize);
function resize(step) {
  size = Math.max(14, Math.min(26, size + step));
  article.style.fontSize = size + "px";
  notify("본문 글자 크기 " + size + "px");
}
document.querySelector("#minus").onclick = () => resize(-2);
document.querySelector("#plus").onclick = () => resize(2);

const save = document.querySelector("#save");
save.onclick = () => {
  const selected = save.getAttribute("aria-pressed") !== "true";
  save.setAttribute("aria-pressed", selected);
  notify(selected ? "스크랩했습니다." : "스크랩을 해제했습니다.");
};

document.querySelector("#share").onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    notify("페이지 주소를 복사했습니다.");
  } catch {
    window.prompt("페이지 주소를 복사하세요.", location.href);
  }
};

const search = document.querySelector("#search");
const form = document.querySelector("form");
const input = form.querySelector("input");
search.onclick = () => {
  form.hidden = !form.hidden;
  search.setAttribute("aria-expanded", !form.hidden);
  if (!form.hidden) input.focus();
};
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !form.hidden) search.click();
});
form.onsubmit = event => {
  event.preventDefault();
  const query = input.value.trim().toLowerCase();
  const blocks = document.querySelectorAll("h1, .subtitle, section > *");
  const match = Array.from(blocks).find(el => el.innerText.toLowerCase().includes(query));
  if (!query || !match) return notify("검색 결과가 없습니다.");
  search.click();
  match.scrollIntoView({block: "center"});
  match.animate([{backgroundColor: "#fff1a5"}, {backgroundColor: "transparent"}], 2000);
};

document.querySelector("#letter button").onclick = () => {
  notify("실습용 페이지로 실제 구독은 제공하지 않습니다.");
};
