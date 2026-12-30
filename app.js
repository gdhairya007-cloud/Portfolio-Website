"use strict";

const $ = selector => document.querySelector(selector);
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
function icon(id, className) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
}
function link(label, url, className) {
  const a = element("a", className, label);
  a.href = url;
  if (url.startsWith("https:")) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  a.append(icon("arrow", "out"));
  return a;
}

function setTheme(light) {
  document.documentElement.dataset.theme = light ? "light" : "dark";
  $("#theme use").setAttribute("href", light ? "#moon" : "#sun");
  $("#theme").setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  $("meta[name=theme-color]").content = light ? "#f4f8ff" : "#070b14";
}
setTheme(document.documentElement.dataset.theme === "light");
$("#theme").onclick = () => {
  setTheme(document.documentElement.dataset.theme !== "light");
  try { localStorage.setItem("portfolio-theme", document.documentElement.dataset.theme); } catch {}
};

// Keep the pattern stable when returning to the page.
for (let i = 1; i <= 96; i++) {
  const dot = element("i");
  const size = i % 4 === 0 ? 2 : 1;
  Object.assign(dot.style, {
    left: ((Math.sin(i * 6) * 501) % 49 + 50) + "%",
    top: ((Math.cos(i * 19) * 317) % 43 + 48) + "%",
    opacity: i % 3 ? .29 : .55, width: size + "px", height: size + "px"
  });
  $(".sky").append(dot);
}

$("#github").href = profile.github;
for (const paragraph of profile.intro) $("#bio").append(element("p", "", paragraph));
const [firstName, ...surname] = profile.name.split(" ");
$("#first").textContent = firstName;
$("#name").textContent = surname.join(" ");
document.title = profile.name + " — Personal portfolio";
$("#credit").textContent = "© " + new Date().getFullYear() + " " + profile.name;
$("#linkedin").href = profile.linkedin;

// Move only the decorative orbit. Keep the portrait steady.
const portrait = $(".portrait");
const orbit = $(".orbit");
const motion = matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)");
portrait.addEventListener("pointermove", event => {
  if (!motion.matches) return;
  const rect = portrait.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  orbit.style.transform = "translate(" + x*20 + "px," + y*20 + "px) rotate(" + x*18 + "deg)";
});
portrait.addEventListener("pointerleave", () => orbit.style.transform = "");

const dialog = $("#detail");
const body = $(".detail-body");
dialog.querySelector(".close").onclick = () => dialog.close();
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

function renderTags(list, tags) {
  for (const tag of tags) list.append(element("li", "", tag));
}

function preferenceTest() {
  const box = element("div", "test");
  const question = element("strong", "", "How would you edit an expense?");
  const choices = element("div", "actions");
  const result = element("div", "result");
  result.setAttribute("aria-live", "polite");
  const outcome = element("p", "", "33 of 40 students preferred tapping. Even among those who tested swiping, 14 of 20 chose tap. Students found it familiar, so I recommended it as the default.");
  for (const gesture of ["Tap", "Swipe"]) {
    const button = element("button", "btn", gesture);
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => {
      for (const option of choices.children) option.setAttribute("aria-pressed", String(option === button));
      const count = gesture === "Tap" ? 33 : 7;
      const bar = element("div", "bar");
      bar.setAttribute("aria-hidden", "true");
      result.replaceChildren(element("strong", "", count + " of 40 students agreed with you."),
        bar, element("div", "split", "Tap 82.5%  /  Swipe 17.5%"), outcome,
        element("p", "", "The preference for tapping was similar on Android (about 83%) and iOS (about 82%)."));
    };
    choices.append(button);
  }
  const reveal = element("button", "export", "See the study results");
  reveal.onclick = () => result.replaceChildren(outcome, element("p", "", "82.5% preferred tapping and 17.5% preferred swiping. About 83% of Android users and 82% of iOS users chose tap."));
  result.append(reveal);
  box.append(question, choices, result);
  return box;
}

function showProject(project) {
  const title = element("h3", "", project.title);
  title.id = "detail-title";
  body.replaceChildren(element("div", "category", project.category + " · " + project.date), title);
  if (project.id === "savenow") {
    const overview = element("div", "app-overview");
    const screen = element("img");
    screen.src = "assets/savenow-screen.webp";
    screen.alt = "SaveNow app welcome screen";
    const actions = element("div", "app-actions");
    actions.append(link("Open app", project.url, "btn primary"));
    overview.append(screen, actions);
    body.append(overview, element("h4", "", "Designing for daily spending"),
      element("p", "", project.details[0]), element("p", "", project.details[1]),
      element("h4", "", "Testing the edit gesture"), element("p", "", project.details[2]), preferenceTest());
  } else {
    for (const paragraph of project.details) body.append(element("p", "", paragraph));
  }
  const tags = element("ul", "tags");
  renderTags(tags, project.tags);
  body.append(tags);
  dialog.showModal();
  body.scrollTop = 0;
}

for (const project of profile.projects) {
  const card = element("article");
  const image = element("div", "project-image");
  const picture = element("img");
  picture.src = "assets/" + project.id + ".svg";
  picture.alt = "";
  picture.loading = "lazy";
  image.append(picture);
  const content = element("div", "project-body");
  const button = element("button", "project-link", project.id === "savenow" ? "View design" : "View project");
  button.append(icon("arrow", "out"));
  button.setAttribute("aria-label", button.textContent + " – " + project.title);
  button.setAttribute("aria-haspopup", "dialog");
  button.onclick = () => showProject(project);
  content.append(element("div", "category", project.category), element("h3", "", project.title),
    element("p", "", project.description), button);
  if (project.url) content.append(link("Open app", project.url, "direct-app"));
  card.append(image, content);
  $(".projects").append(card);
}

function entry(item) {
  const row = element("details");
  const summary = element("summary");
  const control = element("span", "round");
  control.append(icon("plus"));
  const heading = element("div");
  heading.append(element("h3", "", item.title));
  if (item.role) heading.append(element("div", "role", item.role));
  summary.append(element("span", "date", item.date), heading, control);
  const content = element("div", "details");
  if (item.details) content.append(element("div", "", item.details));
  if (item.items) {
    const awards = element("dl", "awards");
    for (const [name, result] of item.items) {
      const award = element("div");
      award.append(element("dt", "", name), element("dd", "", result));
      awards.append(award);
    }
    content.append(awards);
  }
  if (item.target) {
    const button = element("button", "project-link", "View project");
    button.append(icon("arrow","out"));
    button.onclick = () => showProject(profile.projects.find(project => project.id === item.target));
    content.append(button);
  }
  if (item.url) content.append(link("Learn more", item.url, "project-link"));
  row.append(summary, content);
  return row;
}

for (const {value, suffix, label} of profile.highlights) {
  const block = element("div");
  const number = element("dd", "", value);
  if (suffix) number.append(element("span", "", suffix));
  block.append(element("dt", "", label), number);
  $(".highlights").append(block);
}
for (const [key, selector] of [
  ["achievements", "#achievements .entries"], ["experience", "#roles"],
  ["education", "#education"], ["cases", ".cases"]
]) {
  for (const item of profile[key]) $(selector).append(entry(item));
}
const switches = document.querySelectorAll(".switcher button");
for (const button of switches) {
  button.onclick = () => {
    for (const option of switches) {
      const selected = option === button;
      option.setAttribute("aria-pressed", String(selected));
      document.getElementById(option.getAttribute("aria-controls")).hidden = !selected;
    }
  };
}
for (const [skill, topics] of profile.skills) {
  const group = element("div");
  const list = element("ul", "tags");
  renderTags(list, topics);
  group.append(element("h3", "", skill), list);
  $(".skill-groups").append(group);
}

if (profile.email) $(".links").append(link(profile.email, "mailto:" + profile.email));
if (profile.phone) $(".links").append(link(profile.phone, "tel:" + profile.phone.replace(/\s/g, "")));
if (profile.linkedin) $(".links").append(link("LinkedIn", profile.linkedin));
$(".links").append(link("GitHub", profile.github));

// Only show sections that have content. The separate draft view can accept local notes.
const draft = new URLSearchParams(location.search).has("draft");
for (const key of ["experience", "achievements", "skills"]) {
  if (profile[key].length || (draft && key !== "skills")) continue;
  $("#" + key).hidden = true;
  $('nav a[href="#' + key + '"]').hidden = true;
}
if (draft) {
  const script = element("script");
  script.src = "draft.js";
  document.head.append(script);
}

const nav = $("#nav");
const toggle = $("#toggle");
const links = [...nav.querySelectorAll("a:not([hidden])")];
const sections = links.map(a => $(a.hash));
$(".scroll").href = links[1].hash;
function menu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  $("#toggle use").setAttribute("href", open ? "#plus" : "#menu");
}
toggle.onclick = () => menu(!nav.classList.contains("open"));
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) menu(false);
});

let active;
function indicateSection() {
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = bottom ? sections.length - 1 :
    Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .36));
  if (index === active) return;
  links.forEach((a, i) => i === index ? a.setAttribute("aria-current","location") : a.removeAttribute("aria-current"));
  active = index;
}
window.addEventListener("scroll", indicateSection, {passive:true});
window.addEventListener("resize", indicateSection);
indicateSection();
