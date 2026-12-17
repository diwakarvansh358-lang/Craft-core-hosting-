const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const planModal = $("#planModal");
const dashboardModal = $("#dashboardModal");
let serverOnline = false;

function showModal(element) {
  element.classList.remove("hidden");
  document.body.classList.add("modal-open");
}
function hideModal(element) {
  element.classList.add("hidden");
  if ($("#planModal").classList.contains("hidden") && $("#dashboardModal").classList.contains("hidden")) {
    document.body.classList.remove("modal-open");
  }
}
function openPlan(name, ram = "5 GB") {
  $("#modalTitle").textContent = name;
  $("#ram").value = ram;
  $("#configureView").classList.remove("hidden");
  $("#createdView").classList.add("hidden");
  showModal(planModal);
}

$$("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => openPlan(button.dataset.plan, button.dataset.ram || "5 GB"));
});
$$("[data-dashboard]").forEach((button) => {
  button.addEventListener("click", () => {
    hideModal(planModal);
    showModal(dashboardModal);
  });
});
$$("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    hideModal(planModal);
    hideModal(dashboardModal);
  });
});
[planModal, dashboardModal].forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) hideModal(modal);
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideModal(planModal);
    hideModal(dashboardModal);
  }
});

$("#createPreview").addEventListener("click", () => {
  const name = $("#serverName").value.trim();
  if (!name) {
    $("#serverName").focus();
    $("#serverName").setCustomValidity("Please enter a project name.");
    $("#serverName").reportValidity();
    return;
  }
  $("#serverName").setCustomValidity("");
  $("#createdSummary").textContent = `${name} · ${$("#edition").value} Edition · ${$("#ram").value} RAM`;
  $("#configureView").classList.add("hidden");
  $("#createdView").classList.remove("hidden");
});

function updateServerState(online) {
  serverOnline = online;
  $("#dashStatus").textContent = online ? "ONLINE" : "OFFLINE";
  $("#dashState").classList.toggle("online", online);
  $("#dashToggle").textContent = online ? "Stop server" : "Start server";
  $("#consoleStatus").textContent = online
    ? "[System] Start action simulated."
    : "[System] Waiting for preview action.";
  $("#miniStatus").textContent = online ? "ONLINE" : "OFFLINE";
  $("#miniState").classList.toggle("online", online);
  $("#miniToggle").textContent = online ? "■ Stop" : "▶ Start";
}
$("#dashToggle").addEventListener("click", () => updateServerState(!serverOnline));
$("#miniToggle").addEventListener("click", () => updateServerState(!serverOnline));
$("#miniRestart").addEventListener("click", () => updateServerState(false));

$$(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const willOpen = !item.classList.contains("active");
    $$(".faq-item").forEach((entry) => {
      entry.classList.remove("active");
      entry.querySelector("button").setAttribute("aria-expanded", "false");
      entry.querySelector("button b").textContent = "+";
    });
    if (willOpen) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("b").textContent = "−";
    }
  });
});

$("#mobileMenu").addEventListener("click", () => {
  $("#mainNav").classList.toggle("nav-open");
});
$$(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => $("#mainNav").classList.remove("nav-open"));
});
