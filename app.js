const stagesData = [
  { id: 1, title: "क़दम 1 · बुनियाद", status: "done", summary: "हर्फ़ों की पहचान और शुरुआती मश्क़।" },
  { id: 2, title: "क़दम 2 · मख़ारिज", status: "active", summary: "अदाएगी के मुक़ामात: हलक़, ज़बान और होंठ।" },
  { id: 3, title: "क़दम 3 · हरकात", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 4, title: "क़दम 4 · सुकून व तश्दीद", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 5, title: "क़दम 5 · मद्द", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 6, title: "क़दम 6 · ग़ुन्ना", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 7, title: "क़दम 7 · इज़हार व इख़फ़ा", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 8, title: "क़दम 8 · इदग़ाम", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 9, title: "क़दम 9 · इक़्लाब", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 10, title: "क़दम 10 · वक़्फ़ व इब्तिदा", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 11, title: "क़दम 11 · रवाँ तिलावत", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 12, title: "क़दम 12 · लहजा व तरतीब", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 13, title: "क़दम 13 · मश्क़-ए-क़ुरआन", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 14, title: "क़दम 14 · समाअत व तसहीह", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" },
  { id: 15, title: "क़दम 15 · इजाज़त-ए-क़ारी", status: "locked", summary: "यह क़दम अभी क़ुफ़्ल है।" }
];

const pathContainer = document.getElementById("path-container");
const progressBadge = document.getElementById("progress-badge");
const stagePanel = document.getElementById("stage-panel");
const panelTitle = document.getElementById("panel-title");
const panelBody = document.getElementById("panel-body");
const closePanelBtn = document.getElementById("close-panel");
const splashScreen = document.getElementById("splash-screen");

function renderProgress() {
  const doneCount = stagesData.filter((s) => s.status === "done").length;
  progressBadge.textContent = `${doneCount} / ${stagesData.length}`;
}

function openStage(stage) {
  panelTitle.textContent = stage.title;
  panelBody.textContent = stage.summary;
  stagePanel.hidden = false;
}

function renderPath() {
  pathContainer.innerHTML = "";
  stagesData.forEach((stage) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "stage-card";
    btn.dataset.status = stage.status;
    btn.textContent = stage.title;
    btn.addEventListener("click", () => openStage(stage));
    pathContainer.appendChild(btn);
  });
}

closePanelBtn.addEventListener("click", () => {
  stagePanel.hidden = true;
});

window.addEventListener("DOMContentLoaded", () => {
  renderProgress();
  renderPath();
  setTimeout(() => {
    splashScreen?.classList.add("is-hidden");
  }, 1100);
});

/* Append: Legend bar & circle icons (done ✓, active ★, locked 🔒) */
(() => {
  if (!pathContainer || typeof stagesData === "undefined") return;

  const legend = document.createElement("div");
  legend.className = "path-legend";
  legend.innerHTML =
    "<span>✓ पूरी हो चुकी</span><span>★ अभी चल रही</span><span>🔒 लॉक</span>";
  pathContainer.parentElement?.insertBefore(legend, pathContainer);

  const iconFor = (status) =>
    status === "done" ? "✓" : status === "active" ? "★" : "🔒";

  const cards = pathContainer.querySelectorAll(".stage-card");
  cards.forEach((btn, idx) => {
    const stage = stagesData[idx];
    if (!stage) return;
    const shortLabel = stage.title.replace(/^क़दम\s*\d+\s*·\s*/, "");
    btn.innerHTML = `<span class="step-badge">${stage.id} ${iconFor(stage.status)}</span><span>${shortLabel}</span>`;
  });
})();
