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

/* Append-safe: All locked at start, popup -> Khushamdeed -> open + unique colors */
(() => {
  if (typeof pathContainer === "undefined" || typeof stagesData === "undefined") return;
  if (window.__hsFlowReady) return;
  window.__hsFlowReady = true;

  const parent = pathContainer.parentElement;
  if (parent && !parent.querySelector(".path-legend")) {
    const legend = document.createElement("div");
    legend.className = "path-legend";
    legend.innerHTML =
      "<span>✓ पूरी हो चुकी</span><span>★ अभी चल रही</span><span>🔒 लॉक</span>";
    parent.insertBefore(legend, pathContainer);
  }

  let pendingStage = null;
  let pendingCard = null;

  const modal = document.createElement("div");
  modal.className = "hs-modal-backdrop";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="hs-modal-card" role="dialog" aria-modal="true">
      <div class="hs-modal-emoji">📚✨</div>
      <h3 class="hs-modal-title">क्या आप पढ़ने के लिए तैयार हैं?</h3>
      <p class="hs-modal-text" id="hs-modal-sub"></p>
      <div class="hs-modal-actions">
        <button type="button" class="hs-btn-yes" id="hs-confirm-open">हाँ, शुरू करें 🎉</button>
        <button type="button" class="hs-btn-no" id="hs-cancel-open">बाद में</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const toast = document.createElement("div");
  toast.className = "hs-welcome-toast";
  toast.textContent = "🤗 ख़ुशआमदीद! सफ़र शुरू";
  document.body.appendChild(toast);

  const subEl = modal.querySelector("#hs-modal-sub");
  const yesBtn = modal.querySelector("#hs-confirm-open");
  const noBtn = modal.querySelector("#hs-cancel-open");

  const syncBadge = () => {
    if (typeof progressBadge === "undefined" || !progressBadge) return;
    const doneCount = stagesData.filter((s) => s.status === "done").length;
    progressBadge.textContent = `${doneCount} / ${stagesData.length}`;
  };

  stagesData.forEach((s) => { s.status = "locked"; });
  syncBadge();

  const iconFor = (status) =>
    status === "done" ? "✓" : status === "active" ? "★" : "🔒";

  const decorateCards = () => {
    const cards = pathContainer.querySelectorAll(".stage-card");
    cards.forEach((btn, i) => {
      const stage = stagesData[i];
      if (!stage) return;
      btn.dataset.stage = String(stage.id);
      btn.dataset.status = stage.status;
      const shortLabel = stage.title.replace(/^क़दम\s*\d+\s*·\s*/, "");
      btn.innerHTML = `<span class="step-badge">${stage.id} ${iconFor(stage.status)}</span><span>${shortLabel}</span>`;
    });
  };

  decorateCards();

  pathContainer.addEventListener("click", (e) => {
    const card = e.target.closest(".stage-card");
    if (!card) return;
    const idx = Array.from(pathContainer.querySelectorAll(".stage-card")).indexOf(card);
    const stage = stagesData[idx];
    if (!stage) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    pendingStage = stage;
    pendingCard = card;
    subEl.textContent = `${stage.title} — ${stage.summary === "यह क़दम अभी क़ुफ़्ल है।" ? "मख़ारिज व तिलावत की मश्क़" : stage.summary}`;
    modal.hidden = false;
  }, true);

  noBtn.addEventListener("click", () => {
    modal.hidden = true;
    pendingStage = null;
    pendingCard = null;
  });

  yesBtn.addEventListener("click", () => {
    if (!pendingStage || !pendingCard) return;
    modal.hidden = true;

    toast.classList.add("is-show");
    const stage = pendingStage;
    const card = pendingCard;

    setTimeout(() => {
      toast.classList.remove("is-show");

      stage.status = "done";
      card.classList.add("is-unlocked");
      const nextStage = stagesData[stage.id];
      if (nextStage && nextStage.status === "locked") {
        nextStage.status = "active";
      }

      syncBadge();
      decorateCards();

      if (typeof openStage === "function") {
        openStage({
          ...stage,
          summary: `${stage.title} खुल गया है — ख़ुशआमदीद! यहाँ इस क़दम की मश्क़ शुरू करें।`
        });
      }
    }, 950);
  });
})();

