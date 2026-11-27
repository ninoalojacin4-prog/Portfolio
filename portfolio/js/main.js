// ===== Greeting based on the time of day =====
const hour = new Date().getHours();
let greet;
if (hour < 12) {
  greet = "Good morning";
} else if (hour < 18) {
  greet = "Good afternoon";
} else {
  greet = "Good evening";
}
document.getElementById("greeting").textContent = greet + "! Welcome to my portfolio.";
 
// ===== Typing effect with setInterval =====
const text = "I build simple and useful websites.";
const typing = document.getElementById("typing");
let i = 0;
const timer = setInterval(() => {
  typing.textContent += text[i];
  i++;
  if (i === text.length) {
    clearInterval(timer);            // stop when all letters are shown
  }
}, 80);
 
// ===== Current year in the footer =====
document.getElementById("year").textContent = new Date().getFullYear();
class Skill {
  constructor(name, category, level) {
    this.name = name;
    this.category = category;
    this.level = level;              // 0 to 100
  }
  get label() {                      // a getter: read it like a property
    if (this.level >= 80) return "Advanced";
    if (this.level >= 60) return "Intermediate";
    return "Beginner";
  }
}
 
const skills = [
  new Skill("HTML", "frontend", 90),
  new Skill("CSS", "frontend", 80),
  new Skill("JavaScript", "frontend", 70),
  new Skill("PHP", "backend", 60),
  new Skill("MySQL", "backend", 50),
  new Skill("VS Code", "tools", 85),
  new Skill("Git", "tools", 40),
];
 
function showSkills(category) {
  const list = document.getElementById("skillList");
  list.innerHTML = "";                                   // remove old cards
  skills
    .filter(s => category === "all" || s.category === category)
    .sort((a, b) => b.level - a.level)                   // highest first
    .forEach(s => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = "<h3>" + s.name + "</h3>" +
        "<div class='bar'><span style='width:" + s.level + "%'></span></div>" +
        "<small>" + s.level + "% - " + s.label + "</small>";
      list.appendChild(card);
    });
}
 
document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");
    showSkills(btn.dataset.cat);                         // data-cat="..."
  });
});
 
showSkills("all");
// ===== Dark mode that is remembered with localStorage =====
const themeBtn = document.getElementById("themeBtn");
 
if (localStorage.getItem("theme") === "dark") {          // saved last time?
  document.body.classList.add("dark");
  themeBtn.textContent = "Light";
}
 
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "Light" : "Dark";
});

// ===== AJAX #1: load projects from a JSON file (no page reload) =====
// ===== AJAX #1: load projects from a JSON file (no page reload) =====
class Project {
  constructor(data) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.tech = data.tech;           // an array, e.g. ["HTML", "CSS"]
  }
  get techList() {
    return this.tech.join(" | ");
  }
}
function loadProjects() {
  const list = document.getElementById("projectList");
  fetch("data/projects.json")                            // ask the server
    .then(response => response.json())                   // read the JSON
    .then(data => {
      list.innerHTML = "";
      data.map(item => new Project(item)).forEach(p => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = "<h3>" + p.title + "</h3>" +
          "<p>" + p.description + "</p>" +
          "<small>" + p.techList + "</small>";
          card.appendChild(makeLikeButton(p.id));
        list.appendChild(card);
      });
    })
    .catch(() => {
      list.innerHTML = "<p class='error'>Could not load the projects. " +
        "Open this page through http://localhost/portfolio/</p>";
    });
}
 
loadProjects();
// ===== AJAX #2: send the contact form and refresh the messages =====
const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("status");
 
function loadMessages() {
  fetch("get_messages.php")                              // AJAX GET
    .then(response => response.json())
    .then(messages => {
      const list = document.getElementById("messageList");
      list.innerHTML = "";
      messages.forEach(m => {
        const li = document.createElement("li");
        li.textContent = m.name + " (" + m.time + "): " + m.message;
        list.appendChild(li);
      });
    });
}
 
form.addEventListener("submit", (event) => {
  event.preventDefault();                                // NO page reload!
  statusMsg.textContent = "Sending...";
  statusMsg.className = "";
  fetch("save_message.php", { method: "POST", body: new FormData(form) })   // AJAX POST
    .then(response => response.json())
    .then(data => {
      statusMsg.textContent = data.reply;
      statusMsg.className = data.ok ? "ok" : "error";
      if (data.ok) {
        form.reset();                                    // clear the form
        loadMessages();                                  // refresh only the list
      }
    })
    .catch(() => {
      statusMsg.textContent = "Network error. Is XAMPP running?";
      statusMsg.className = "error";
    });
});
 
loadMessages();                                          // load once now
setInterval(loadMessages, 5000);                         // then every 5 seconds

// ===== AJAX #3: a Like button for every project =====
function makeLikeButton(id) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "like";
  btn.textContent = "Like (...)";
 
  fetch("like.php?id=" + id)                             // AJAX GET: current count
    .then(response => response.json())
    .then(data => btn.textContent = "Like (" + data.likes + ")");
 
  btn.addEventListener("click", () => {
    const body = new FormData();
    body.append("id", id);
    fetch("like.php", { method: "POST", body: body })    // AJAX POST: add 1
      .then(response => response.json())
      .then(data => btn.textContent = "Like (" + data.likes + ")");
  });
  return btn;
}
