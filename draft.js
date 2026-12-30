"use strict";

// This optional drafting tool is only loaded with ?draft. It never sends entries to a server.
const storageKey = "portfolio-draft-v1";
const notes = { achievements: [], experience: [] };
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  for (const key of Object.keys(notes)) {
    if (Array.isArray(stored?.[key])) notes[key] = stored[key];
  }
} catch {}

const names = { achievements: "achievement", experience: "experience" };
const exportButton = element("button", "export", "Download all notes");
exportButton.onclick = () => {
  const data = Object.keys(notes).map(key => {
    const rows = notes[key].map(item => [item.title, item.date, item.details].join("\n"));
    return [key.toUpperCase(), ...rows].join("\n\n");
  }).join("\n\n");
  const url = URL.createObjectURL(new Blob([data], {type:"text/plain;charset=utf-8"}));
  const a = element("a");
  a.href = url;
  a.download = "portfolio-notes.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
};

function saveNotes() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(notes));
  } catch {
    document.querySelectorAll(".draft-help").forEach(el => {
      el.textContent = "Browser storage is unavailable. Download your notes before you close or reload this page.";
    });
  }
}

function edit(key, index) {
  const item = notes[key][index];
  const form = element("form");
  const title = element("h3", "", (item ? "Edit " : "Add ") + (key === "achievements" && !item ? "an " : "") + names[key]);
  title.id = "detail-title";
  const help = element("p", "", "Saved only in this browser. Download your notes to share them.");
  form.append(title, help);
  for (const [name, label] of [
    ["title", key === "achievements" ? "Award or milestone" : "Role and organization"],
    ["date", "Year or date range"],
    ["details", "What did you do? What changed as a result?"]
  ]) {
    const field = element("label", "", label);
    const input = element(name === "details" ? "textarea" : "input");
    input.name = name;
    input.maxLength = name === "details" ? 3000 : name === "date" ? 45 : 130;
    input.required = true;
    input.value = item?.[name] || "";
    input.oninput = () => input.setCustomValidity(input.value.trim() ? "" : "Please enter some text.");
    field.append(input);
    form.append(field);
  }
  const actions = element("div","actions");
  const save = element("button","btn primary","Save draft");
  actions.append(save);
  if (item) {
    const remove = element("button","btn","Delete");
    remove.type = "button";
    remove.onclick = () => {
      if (!confirm("Delete this entry from your local draft?")) return;
      notes[key].splice(index,1);
      finish();
    };
    actions.append(remove);
  }
  form.append(actions);
  form.onsubmit = event => {
    event.preventDefault();
    const updated = Object.fromEntries(new FormData(form));
    if (item) notes[key][index] = updated;
    else notes[key].push(updated);
    finish();
  };
  function finish() {
    saveNotes();
    dialog.close();
    renderNotes();
    $("#" + key + " .add").focus();
  }
  body.replaceChildren(form);
  dialog.showModal();
}

for (const key of Object.keys(notes)) {
  const section = $("#" + key);
  const actions = element("div", "actions draft-actions");
  const add = element("button", "btn add", "Add " + names[key]);
  add.append(icon("plus"));
  add.onclick = () => edit(key);
  actions.append(add);
  const note = element("p", "draft-help", "Draft only. Entries are saved in this browser only. Download a copy to share them.");
  section.append(element("div","local-entries"), actions, note);
}
function renderNotes() {
  for (const key of Object.keys(notes)) {
    const list = $("#" + key + " .local-entries");
    list.replaceChildren();
    notes[key].forEach((item,index) => {
      const row = entry(item);
      const button = element("button", "export", "Edit draft");
      button.onclick = () => edit(key,index);
      row.append(button);
      list.append(row);
    });
    const actions = $("#" + key + " .draft-actions");
    actions.querySelector(".export")?.remove();
    if (notes.achievements.length || notes.experience.length) {
      const download = exportButton.cloneNode(true);
      download.onclick = exportButton.onclick;
      actions.append(download);
    }
  }
  indicateSection();
}
renderNotes();
