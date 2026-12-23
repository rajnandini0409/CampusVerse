const events = [
  {day:"day1",time:"02:00 PM",name:"Groove & Move",detail:"Dance showcase and crew battles",venue:"Open-air stage"},
  {day:"day1",time:"05:00 PM",name:"Battle of Bands",detail:"Live music competition",venue:"Main auditorium"},
  {day:"day1",time:"07:30 PM",name:"Opening Night",detail:"Welcome performance and festival kickoff",venue:"Central lawn"},
  {day:"day2",time:"09:00 AM",name:"CodeStorm Hackathon",detail:"Build, pitch and win",venue:"Innovation lab"},
  {day:"day2",time:"11:00 AM",name:"Campus E-Sports",detail:"Gaming tournament",venue:"Seminar hall"},
  {day:"day2",time:"04:00 PM",name:"Open Mic",detail:"Poetry, comedy and acoustic sets",venue:"Student plaza"},
  {day:"day3",time:"10:00 AM",name:"Shutter Stories",detail:"Photography walk and showcase",venue:"Meet at library"},
  {day:"day3",time:"01:00 PM",name:"Brainwave Quiz",detail:"General knowledge team quiz",venue:"Room A-204"},
  {day:"day3",time:"05:00 PM",name:"Awards & Closing",detail:"Winners, highlights and final celebration",venue:"Main auditorium"}
];

const scheduleList = document.querySelector("#scheduleList");
const dayTabs = document.querySelectorAll(".day-tab");
function renderSchedule(day) {
  scheduleList.innerHTML = events.filter(item => item.day === day).map(item => `
    <article class="schedule-item">
      <span class="schedule-time">${item.time}</span>
      <div><h3>${item.name}</h3><p>${item.detail}</p></div>
      <span class="schedule-venue">⌖ ${item.venue}</span>
    </article>`).join("");
}
renderSchedule("day1");
dayTabs.forEach(tab => tab.addEventListener("click", () => {
  dayTabs.forEach(button => button.classList.remove("active"));
  tab.classList.add("active");
  renderSchedule(tab.dataset.day);
}));

// Event category filtering
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".event-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Mobile navigation
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Prefill the registration event when a card's register link is selected
document.querySelectorAll(".register-event").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#eventChoice").value = button.dataset.event;
    document.querySelector("#register").scrollIntoView({behavior:"smooth"});
  });
});

// Registration validation and browser-only demo storage
const registrationForm = document.querySelector("#registrationForm");
const formMessage = document.querySelector("#formMessage");
registrationForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(registrationForm);
  const name = formData.get("fullName").trim();
  const studentId = formData.get("studentId").trim();
  const email = formData.get("email").trim();
  const department = formData.get("department");
  const eventChoice = formData.get("eventChoice");
  const consent = document.querySelector("#consent").checked;

  if (!name || !studentId || !email || !department || !eventChoice || !consent) {
    showMessage("Please complete every required field and confirm the checkbox.", "error");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  const registration = {name, studentId, email, department, event:eventChoice, submittedAt:new Date().toISOString()};
  const saved = JSON.parse(localStorage.getItem("campusVerseRegistrations") || "[]");
  saved.push(registration);
  localStorage.setItem("campusVerseRegistrations", JSON.stringify(saved));
  showMessage(`Thanks, ${name}! Your interest in ${eventChoice} has been recorded in this browser.`, "success");
  registrationForm.reset();
});
function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}
