const projects = {
  campus: {
    kicker: "Akal Aspirasi · Dec 2022 – Jun 2023",
    title: "Total Campus Management System",
    body: "Black-box testing on a campus system: smoke and sanity before a build was trusted, regression before a release, and a written record of what was still open.",
    points: [
      "Test cases, scripts, reports and test data prepared from the requirements.",
      "Functional and non-functional defects documented, not just mentioned in chat.",
      "Daily and weekly bug reports so module leads could see progress.",
    ],
  },
  crm: {
    kicker: "Pernec Integrated Network System · 2023 – 2025",
    title: "Customer Relationship Management",
    body: "System testing, SIT and UAT on the CRM, and the technical training manuals written for its users.",
    points: [
      "Defects logged, prioritised and tracked in JIRA.",
      "Took part in data-migration, system-verification, train-the-trainer and UAT meetings.",
      "Prepared the CRM user manuals used in that training.",
    ],
  },
  vetting: {
    kicker: "Project list · employer not stated on the CV",
    title: "e-Vetting 3.0",
    body: "A system I tested. The CV names it and does not name the employer or the modules, so none are added here.",
    points: [
      "Listed with campus management, the CRM and the corporate registry.",
      "Not attributed to MIMOS or Pernec, because the CV does not say which engagement it was.",
    ],
  },
  registry: {
    kicker: "Project list · employer not stated on the CV",
    title: "Corporate Registry System",
    body: "Also on the project list. A screen-by-screen test story would be a guess, so it is not written as one.",
    points: [
      "Named in the CV alongside e-Vetting 3.0.",
      "The employers I can attach are on the campus, CRM and MIMOS entries.",
    ],
  },
  mimos: {
    kicker: "MIMOS Network · Apr 2026 – present",
    title: "Current test bench",
    body: "Functional testing and UAT from system requirements, with system analysts, business analysts and developers.",
    points: [
      "Sanity, system and functional testing.",
      "Defects documented, tracked and monitored in Bugzilla with the development team.",
      "Playwright used for regression after changes.",
    ],
  },
};

const list = document.querySelector("#project-list");
const title = document.querySelector("#preview-title");
const kicker = document.querySelector("#preview-kicker");
const body = document.querySelector("#preview-body");
const points = document.querySelector("#preview-points");
const swatches = document.querySelectorAll("[data-swatch]");
const year = document.querySelector("#year");

if (year) year.textContent = String(new Date().getFullYear());

function show(id) {
  const project = projects[id];
  if (!project) return;

  kicker.textContent = project.kicker;
  title.textContent = project.title;
  body.textContent = project.body;
  points.replaceChildren(
    ...project.points.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    })
  );

  swatches.forEach((swatch) => {
    swatch.hidden = swatch.dataset.swatch !== id;
  });

  list.querySelectorAll(".row").forEach((row) => {
    row.classList.toggle("is-active", row.dataset.project === id);
  });
}

function fromEvent(event) {
  const row = event.target.closest(".row");
  if (!row) return;
  show(row.dataset.project);
}

list.addEventListener("click", (event) => {
  fromEvent(event);
  const preview = document.querySelector("#preview");
  if (!preview || getComputedStyle(preview).position === "sticky") return;
  preview.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
list.addEventListener("pointerover", fromEvent);
