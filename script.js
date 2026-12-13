// FlowFix Plumbing — practice website interactions (sample data only)

const services = [
  { name: "Tap & Faucet Repair", category: "repair", desc: "Fix dripping taps, loose handles and worn washers.", price: "From PKR 3,500 (sample)" },
  { name: "Pipe Leak Repair", category: "repair", desc: "Find and repair leaks in kitchen and bathroom pipes.", price: "From PKR 6,000 (sample)" },
  { name: "Drain Unblocking", category: "repair", desc: "Clear blocked sinks, showers and floor drains.", price: "From PKR 4,500 (sample)" },
  { name: "Water Heater Service", category: "install", desc: "Install, service and safety-check electric and gas geysers.", price: "From PKR 9,000 (sample)" },
  { name: "Bathroom Fitting Installation", category: "install", desc: "Install showers, mixers, commodes and wash basins.", price: "From PKR 14,000 (sample)" },
  { name: "Kitchen Sink Installation", category: "install", desc: "Fit new sinks with proper drainage and sealing.", price: "From PKR 8,000 (sample)" },
  { name: "Emergency Burst Pipe", category: "emergency", desc: "Fast response for burst pipes and flooding.", price: "From PKR 12,000 (sample)" },
  { name: "Emergency Blocked Sewer", category: "emergency", desc: "Urgent main-line blockage clearing.", price: "From PKR 15,000 (sample)" }
];

const grid = document.getElementById("serviceGrid");
const searchInput = document.getElementById("serviceSearch");
const categoryFilter = document.getElementById("categoryFilter");
const noServices = document.getElementById("noServices");

function renderServices() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const matches = services.filter(function (s) {
    const inCategory = category === "all" || s.category === category;
    const inSearch = (s.name + " " + s.desc).toLowerCase().includes(query);
    return inCategory && inSearch;
  });
  grid.innerHTML = matches.map(function (s) {
    return '<article class="card"><span class="tag">' + s.category + "</span><h3>" +
      s.name + "</h3><p>" + s.desc + '</p><p class="price">' + s.price + "</p></article>";
  }).join("");
  noServices.hidden = matches.length > 0;
}
searchInput.addEventListener("input", renderServices);
categoryFilter.addEventListener("change", renderServices);
renderServices();

// Price estimator
document.getElementById("estimatorForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const base = Number(document.getElementById("jobType").value);
  const points = Math.max(1, Number(document.getElementById("points").value) || 1);
  let total = base + (points - 1) * Math.round(base * 0.4);
  if (document.getElementById("urgent").checked) total = Math.round(total * 1.3);
  if (document.getElementById("parts").checked) total += 2500;
  document.getElementById("estimateResult").textContent =
    "Sample estimate: PKR " + total.toLocaleString() + " (practice figure, final price confirmed after inspection).";
});

// FAQ accordion
document.querySelectorAll(".faq-q").forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.nextElementSibling.classList.toggle("open");
  });
});

// Mobile menu
document.getElementById("menuBtn").addEventListener("click", function () {
  document.getElementById("mainNav").classList.toggle("open");
});

// Booking form validation (demo only)
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("bkName").value.trim();
  const phone = document.getElementById("bkPhone").value.trim();
  const service = document.getElementById("bkService").value;
  const date = document.getElementById("bkDate").value;
  const result = document.getElementById("bookingResult");
  const phoneOk = /^0?3\d{2}-?\d{7}$/.test(phone.replace(/\s/g, ""));
  if (name.length < 3) { result.textContent = "Please enter your full name."; result.className = "result error"; return; }
  if (!phoneOk) { result.textContent = "Please enter a valid mobile number, e.g. 0300-1234567."; result.className = "result error"; return; }
  if (!service) { result.textContent = "Please select a service."; result.className = "result error"; return; }
  if (!date) { result.textContent = "Please choose a preferred date."; result.className = "result error"; return; }
  result.className = "result";
  result.textContent = "Thanks " + name + "! Your sample booking for \"" + service + "\" on " + date +
    " is recorded in this demo. (Practice form — nothing was sent.)";
});
