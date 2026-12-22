const projects = {
  vasunetra: {
    label: "01 / SOFTWARE PROTOTYPE",
    title: "Vasunetra",
    intro: "An intelligent disaster risk decision-support prototype for vulnerable habitations. Its workflow connects evidence, risk, priority and action.",
    sections: [
      ["Field evidence", "Before-and-after images are checked for quality and aligned using ORB feature matching and RANSAC. Change detection combines intensity, colour and local structure, then produces a report, mask, overlay and heatmap."],
      ["Risk and relocation", "The prototype combines slope, rainfall and measured land change for hazard scoring. Relocation priority also considers exposure, access, vulnerability and estimated shelter capacity. Weights are explicit in the backend."],
      ["Dashboards and API", "The official dashboard includes a ranked village worklist, alerts and score breakdowns. The citizen dashboard shows area risk, safe-zone information and issue reporting. A Python backend serves the data and analysis endpoints."],
      ["Prototype limitations", "Some village and shelter data is illustrative. The scores use prototype weights and require validation with authoritative data. Visible image change alone does not establish that a landslide occurred."]
    ]
  },
  car: {
    label: "02 / HARDWARE PROJECT",
    title: "ESP32 RC Car",
    intro: "A remote-controlled car prototype built around an ESP32, with a physical chassis, wheels and connected electronics.",
    sections: [
      ["What I explored", "This hands-on build brought together microcontroller programming, motor control and basic electronics integration as part of my beginner robotics learning."],
      ["Project video", "Watch the recorded prototype below."]
    ],
    video: "assets/rc-car.mp4"
  }
};

const dialog = document.querySelector("#project-dialog");
const content = document.querySelector("#dialog-content");
let lastTrigger;

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    lastTrigger = button;
    content.innerHTML = `<p class="kicker"><span>${project.label}</span></p>
      <h2 id="project-title">${project.title}<span class="period">.</span></h2>
      <p>${project.intro}</p>
      ${project.sections.map(([title, body]) => `<h3>${title}</h3><p>${body}</p>`).join("")}
      ${project.video ? `<video controls playsinline preload="metadata" poster="assets/rc-car.jpeg"><source src="${project.video}" type="video/mp4">Your browser does not support video playback.</video>` : ""}`;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  });
});
document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => {
  content.querySelector("video")?.pause();
  content.replaceChildren();
  document.body.style.overflow = "";
  lastTrigger?.focus();
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.querySelector("#year").textContent = new Date().getFullYear();
