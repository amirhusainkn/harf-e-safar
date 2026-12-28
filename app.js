const stagesData = [
  { id: 1, title: "मरहला 1 · बुनियाद", status: "done", summary: "हर्फ़ों की पहचान और शुरुआती मश्क़।" },
  { id: 2, title: "मरहला 2 · मख़ारिज", status: "active", summary: "अदाएगी के मुक़ामात: हलक़, ज़बान और होंठ।" },
  { id: 3, title: "मरहला 3 · हरकात", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 4, title: "मरहला 4 · सुकून व तश्दीद", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 5, title: "मरहला 5 · मद्द", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 6, title: "मरहला 6 · ग़ुन्ना", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 7, title: "मरहला 7 · इज़हार व इख़फ़ा", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 8, title: "मरहला 8 · इदग़ाम", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 9, title: "मरहला 9 · इक़्लाब", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 10, title: "मरहला 10 · वक़्फ़ व इब्तिदा", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 11, title: "मरहला 11 · रवाँ तिलावत", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 12, title: "मरहला 12 · लहजा व तरतीब", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 13, title: "मरहला 13 · मश्क़-ए-क़ुरआन", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 14, title: "मरहला 14 · समाअत व तसहीह", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" },
  { id: 15, title: "मरहला 15 · इजाज़त-ए-क़ारी", status: "locked", summary: "यह मरहला अभी क़ुफ़्ल है।" }
];

const pathContainer = document.getElementById("path-container");
const progressBadge = document.getElementById("progress-badge");
const stagePanel = document.getElementById("stage-panel");
const panelTitle = document.getElementById("panel-title");
const panelBody = document.getElementById("panel-body");
const closePanelBtn = document.getElementById("close-panel");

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

renderProgress();
renderPath();
(() => {
  const renameStepLabel = (text) => text.replace(/मरहला/g, "क़दम");
  stagesData.forEach((stage) => {
    stage.title = renameStepLabel(stage.title);
    stage.summary = renameStepLabel(stage.summary);
  });
  renderPath();
  if (!stagePanel.hidden) {
    panelTitle.textContent = renameStepLabel(panelTitle.textContent);
    panelBody.textContent = renameStepLabel(panelBody.textContent);
  }
})();

