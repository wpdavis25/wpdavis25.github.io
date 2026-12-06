
const links = [
  ["index.html", "Home"],
  ["behavior-plan.html", "Behavior Plan"],
  ["class-syllabus.html", "Class Syllabus"],
  ["classroom-layout.html", "Classroom Layout"],
  ["management-philosophy.html", "Management Philosophy"],
  ["procedures.html", "Classroom Procedures"],
  ["positive-relationships.html", "Positive Relationships"],
  ["checklist.html", "First Day Organization Checklist"],
  ["classroom-climate-survey.html", "Classroom Climate Survey"],
];

const nav = document.getElementById("site-nav");
nav.className = "topnav";

nav.innerHTML = `
  <div class="nav-header">
    <button class="menu-button" onclick="
      document.getElementById('menu-links').classList.toggle('show')
    ">
      ☰
    </button>
  
    <span class="site-title">
        Classroom Management Plan by William Davis
    </span>
  </div>

  <div id="menu-links" class="menu-links">
    ${links.map(([href, label]) =>
      `<a href="${href}">${label}</a>`
    ).join("")}
  </div>
`;
